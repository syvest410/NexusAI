import type {
  EnquiryAuditEvent,
  EnquiryListQuery,
  EnquiryRecord,
  EnquiryRepository,
  EnquiryStatus,
  NewEnquiryInput,
} from './types.ts';
import type {
  ActiveTenantMembership,
  TenantMembershipStore,
} from './auth.ts';

export interface PgQueryResult<Row> {
  rows: Row[];
  rowCount?: number | null;
}

export interface PgConnection {
  query<Row = Record<string, unknown>>(
    sql: string,
    values?: readonly unknown[],
  ): Promise<PgQueryResult<Row>>;
  release(): void;
}

export interface PgConnectionPool {
  connect(): Promise<PgConnection>;
}

interface EnquiryDbRow {
  id: string;
  tenant_id: string;
  source: EnquiryRecord['source'];
  status: EnquiryStatus;
  name: string | null;
  email: string | null;
  phone: string | null;
  service_requested: string | null;
  message: string;
  area: string | null;
  created_at: string | Date;
  updated_at: string | Date;
  closed_at: string | Date | null;
}

interface MembershipDbRow {
  tenant_id: string;
  role: ActiveTenantMembership['role'];
  is_default: boolean;
}

const ENQUIRY_COLUMNS = `
  id, tenant_id, source, status, name, email, phone,
  service_requested, message, area, created_at, updated_at, closed_at
`;

function asIso(value: string | Date | null): string | null {
  if (value === null) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) throw new Error('Database returned an invalid timestamp.');
  return date.toISOString();
}

function mapEnquiry(row: EnquiryDbRow): EnquiryRecord {
  const createdAt = asIso(row.created_at);
  const updatedAt = asIso(row.updated_at);
  if (!createdAt || !updatedAt) throw new Error('Database returned a record without timestamps.');
  return {
    id: row.id,
    tenantId: row.tenant_id,
    source: row.source,
    status: row.status,
    name: row.name,
    email: row.email,
    phone: row.phone,
    serviceRequested: row.service_requested,
    message: row.message,
    area: row.area,
    createdAt,
    updatedAt,
    closedAt: asIso(row.closed_at),
  };
}

async function inTenantTransaction<T>(
  pool: PgConnectionPool,
  context: { tenantId: string; userId: string },
  work: (connection: PgConnection) => Promise<T>,
): Promise<T> {
  const connection = await pool.connect();
  let transactionOpen = false;
  try {
    await connection.query('BEGIN');
    transactionOpen = true;
    // `true` makes both settings transaction-local, preventing connection-pool
    // context leakage between tenants or users.
    await connection.query(
      `SELECT set_config('app.user_id', $1, true), set_config('app.tenant_id', $2, true)`,
      [context.userId, context.tenantId],
    );
    const result = await work(connection);
    await connection.query('COMMIT');
    transactionOpen = false;
    return result;
  } catch (error) {
    if (transactionOpen) {
      try {
        await connection.query('ROLLBACK');
      } catch {
        // Preserve the original transaction failure.
      }
    }
    throw error;
  } finally {
    connection.release();
  }
}

async function inUserTransaction<T>(
  pool: PgConnectionPool,
  userId: string,
  work: (connection: PgConnection) => Promise<T>,
): Promise<T> {
  const connection = await pool.connect();
  let transactionOpen = false;
  try {
    await connection.query('BEGIN');
    transactionOpen = true;
    await connection.query(
      `SELECT set_config('app.user_id', $1, true), set_config('app.tenant_id', '', true)`,
      [userId],
    );
    const result = await work(connection);
    await connection.query('COMMIT');
    transactionOpen = false;
    return result;
  } catch (error) {
    if (transactionOpen) {
      try {
        await connection.query('ROLLBACK');
      } catch {
        // Preserve the original transaction failure.
      }
    }
    throw error;
  } finally {
    connection.release();
  }
}

/**
 * PostgreSQL implementation of the provider-neutral repository contract.
 * Inject a trusted pool from the selected driver at composition time; this
 * module intentionally adds no database vendor/package or credentials.
 */
export class PostgresEnquiryRepository implements EnquiryRepository {
  private readonly pool: PgConnectionPool;
  constructor(pool: PgConnectionPool) { this.pool = pool; }

  async listByTenant(input: {
    tenantId: string;
    userId: string;
    query: EnquiryListQuery;
  }): Promise<EnquiryRecord[]> {
    return inTenantTransaction(this.pool, input, async (connection) => {
      const result = await connection.query<EnquiryDbRow>(
        `SELECT ${ENQUIRY_COLUMNS}
         FROM umsetzia.enquiries
         WHERE tenant_id = $1
           AND ($2::text IS NULL OR status = $2)
         ORDER BY created_at DESC, id DESC
         LIMIT $3 OFFSET $4`,
        [input.tenantId, input.query.status ?? null, input.query.limit, input.query.offset],
      );
      return result.rows.map(mapEnquiry);
    });
  }

  async findByTenant(input: {
    tenantId: string;
    userId: string;
    enquiryId: string;
  }): Promise<EnquiryRecord | null> {
    return inTenantTransaction(this.pool, input, async (connection) => {
      const result = await connection.query<EnquiryDbRow>(
        `SELECT ${ENQUIRY_COLUMNS}
         FROM umsetzia.enquiries
         WHERE tenant_id = $1 AND id = $2
         LIMIT 1`,
        [input.tenantId, input.enquiryId],
      );
      return result.rows[0] ? mapEnquiry(result.rows[0]) : null;
    });
  }

  async insertForTenant(input: {
    tenantId: string;
    actorUserId: string;
    enquiry: NewEnquiryInput;
    source: EnquiryRecord['source'];
  }): Promise<EnquiryRecord> {
    return inTenantTransaction(this.pool, {
      tenantId: input.tenantId,
      userId: input.actorUserId,
    }, async (connection) => {
      const result = await connection.query<EnquiryDbRow>(
        `INSERT INTO umsetzia.enquiries (
           tenant_id, source, status, name, email, phone,
           service_requested, message, area
         ) VALUES ($1, $2, 'new', $3, $4, $5, $6, $7, $8)
         RETURNING ${ENQUIRY_COLUMNS}`,
        [
          input.tenantId,
          input.source,
          input.enquiry.name ?? null,
          input.enquiry.email ?? null,
          input.enquiry.phone ?? null,
          input.enquiry.serviceRequested ?? null,
          input.enquiry.message,
          input.enquiry.area ?? null,
        ],
      );
      const row = result.rows[0];
      if (!row) throw new Error('Database did not return the inserted enquiry.');
      await this.insertAudit(connection, {
        tenantId: input.tenantId,
        enquiryId: row.id,
        actorUserId: input.actorUserId,
        eventType: 'created',
        toValue: 'new',
      });
      return mapEnquiry(row);
    });
  }

  async transitionForTenant(input: {
    tenantId: string;
    enquiryId: string;
    actorUserId: string;
    expectedStatus: EnquiryStatus;
    nextStatus: EnquiryStatus;
  }): Promise<EnquiryRecord | null> {
    return inTenantTransaction(this.pool, {
      tenantId: input.tenantId,
      userId: input.actorUserId,
    }, async (connection) => {
      const result = await connection.query<EnquiryDbRow>(
        `UPDATE umsetzia.enquiries
         SET status = $4,
             updated_at = clock_timestamp(),
             closed_at = CASE WHEN $4 = 'closed' THEN clock_timestamp() ELSE NULL END
         WHERE tenant_id = $1 AND id = $2 AND status = $3
         RETURNING ${ENQUIRY_COLUMNS}`,
        [input.tenantId, input.enquiryId, input.expectedStatus, input.nextStatus],
      );
      const row = result.rows[0];
      if (!row) return null;
      await this.insertAudit(connection, {
        tenantId: input.tenantId,
        enquiryId: input.enquiryId,
        actorUserId: input.actorUserId,
        eventType: 'status_changed',
        fromValue: input.expectedStatus,
        toValue: input.nextStatus,
      });
      return mapEnquiry(row);
    });
  }

  async deleteForTenant(input: {
    tenantId: string;
    enquiryId: string;
    actorUserId: string;
  }): Promise<boolean> {
    return inTenantTransaction(this.pool, {
      tenantId: input.tenantId,
      userId: input.actorUserId,
    }, async (connection) => {
      const result = await connection.query<{ status: EnquiryStatus }>(
        `DELETE FROM umsetzia.enquiries
         WHERE tenant_id = $1 AND id = $2
         RETURNING status`,
        [input.tenantId, input.enquiryId],
      );
      const row = result.rows[0];
      if (!row) return false;
      await this.insertAudit(connection, {
        tenantId: input.tenantId,
        enquiryId: input.enquiryId,
        actorUserId: input.actorUserId,
        eventType: 'deleted',
        fromValue: row.status,
      });
      return true;
    });
  }

  private async insertAudit(
    connection: PgConnection,
    event: Omit<EnquiryAuditEvent, 'occurredAt'>,
  ): Promise<void> {
    await connection.query(
      `INSERT INTO umsetzia.enquiry_events (
         tenant_id, enquiry_id, actor_user_id, event_type, from_value, to_value
       ) VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        event.tenantId,
        event.enquiryId,
        event.actorUserId,
        event.eventType,
        event.fromValue ?? null,
        event.toValue ?? null,
      ],
    );
  }
}

/** Resolves active tenant roles from database membership, never from a token claim. */
export class PostgresTenantMembershipStore implements TenantMembershipStore {
  private readonly pool: PgConnectionPool;
  constructor(pool: PgConnectionPool) { this.pool = pool; }

  async findActiveMembership(input: {
    userId: string;
    requestedTenantId?: string;
  }): Promise<ActiveTenantMembership | null> {
    return inUserTransaction(this.pool, input.userId, async (connection) => {
      const result = await connection.query<MembershipDbRow>(
        `SELECT m.tenant_id, m.role, m.is_default
         FROM umsetzia.tenant_memberships AS m
         INNER JOIN umsetzia.tenants AS t ON t.id = m.tenant_id
         WHERE m.user_id = $1
           AND m.is_active = TRUE
           AND t.status = 'active'
           AND ($2::uuid IS NULL OR m.tenant_id = $2::uuid)
         ORDER BY m.is_default DESC, m.created_at ASC
         LIMIT 3`,
        [input.userId, input.requestedTenantId ?? null],
      );
      const rows = result.rows;
      if (input.requestedTenantId) {
        const selected = rows.find((row) => row.tenant_id.toLowerCase() === input.requestedTenantId!.toLowerCase());
        return selected ? { tenantId: selected.tenant_id, role: selected.role } : null;
      }
      if (rows.length === 1) return { tenantId: rows[0].tenant_id, role: rows[0].role };
      const defaults = rows.filter((row) => row.is_default);
      if (defaults.length === 1) return { tenantId: defaults[0].tenant_id, role: defaults[0].role };
      return null;
    });
  }
}
