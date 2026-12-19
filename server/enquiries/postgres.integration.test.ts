import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { createMembershipAuthenticator } from './auth.ts';
import {
  PostgresEnquiryRepository,
  PostgresTenantMembershipStore,
} from './postgres.ts';
import type { PgConnection, PgConnectionPool } from './postgres.ts';

// PGlite runs the PostgreSQL engine compiled to WASM: this exercises real SQL,
// transactions, database grants and RLS policies without a cloud project.
// It is single-connection, so connection-pool concurrency remains untested.

const tenantA = '11111111-1111-4111-8111-111111111111';
const tenantB = '22222222-2222-4222-8222-222222222222';
const enquiryA = '33333333-3333-4333-8333-333333333333';
const enquiryB = '44444444-4444-4444-8444-444444444444';
const issuer = 'https://identity.synthetic.example';
const ownerA = JSON.stringify([issuer, 'owner-a']);
const ownerB = JSON.stringify([issuer, 'owner-b']);
const staffA = JSON.stringify([issuer, 'staff-a']);
const readonlyA = JSON.stringify([issuer, 'readonly-a']);

let database: PGlite;

class SingleConnectionPool implements PgConnectionPool {
  private roleActive = false;
  private readonly db: PGlite;

  constructor(db: PGlite) { this.db = db; }

  async connect(): Promise<PgConnection> {
    return {
      query: async <Row = Record<string, unknown>>(
        sql: string,
        values: readonly unknown[] = [],
      ) => {
        if (sql === 'BEGIN') {
          if (this.roleActive) throw new Error('Nested app-role transaction in single-connection test pool.');
          await this.db.query('SET ROLE umsetzia_app');
          this.roleActive = true;
          return this.db.query<Row>(sql, [...values]);
        }
        if (sql === 'COMMIT' || sql === 'ROLLBACK') {
          try {
            return await this.db.query<Row>(sql, [...values]);
          } finally {
            if (this.roleActive) {
              await this.db.query('RESET ROLE');
              this.roleActive = false;
            }
          }
        }
        return this.db.query<Row>(sql, [...values]);
      },
      release: () => undefined,
    };
  }
}

const pool = () => new SingleConnectionPool(database);
const repository = () => new PostgresEnquiryRepository(pool());

async function asAppRole<T>(work: () => Promise<T>): Promise<T> {
  await database.query('SET ROLE umsetzia_app');
  try {
    return await work();
  } finally {
    await database.query('RESET ROLE');
  }
}

async function withContext<T>(input: {
  userId: string;
  tenantId: string;
  work: () => Promise<T>;
}): Promise<T> {
  return asAppRole(async () => {
    await database.query('BEGIN');
    try {
      await database.query(
        `SELECT set_config('app.user_id', $1, true), set_config('app.tenant_id', $2, true)`,
        [input.userId, input.tenantId],
      );
      const result = await input.work();
      await database.query('COMMIT');
      return result;
    } catch (error) {
      await database.query('ROLLBACK');
      throw error;
    }
  });
}

before(async () => {
  database = await PGlite.create();
  await database.query(
    'CREATE ROLE umsetzia_app LOGIN NOINHERIT NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE NOREPLICATION',
  );
  const migration = await readFile(
    new URL('./migrations/001_initial_enquiry_schema.sql', import.meta.url),
    'utf8',
  );
  await database.exec(migration);

  // Fixture setup runs as the migration/database owner. These are all synthetic.
  await database.query(
    `INSERT INTO umsetzia.tenants (id, display_name) VALUES
      ($1, 'Synthetic Tenant A'), ($2, 'Synthetic Tenant B')`,
    [tenantA, tenantB],
  );
  await database.query(
    `INSERT INTO umsetzia.tenant_memberships
      (tenant_id, user_id, role, is_active, is_default) VALUES
      ($1, $2, 'owner', true, true),
      ($1, $3, 'staff', true, false),
      ($1, $4, 'readonly', true, false),
      ($5, $6, 'owner', true, true)`,
    [tenantA, ownerA, staffA, readonlyA, tenantB, ownerB],
  );
  await database.query(
    `INSERT INTO umsetzia.enquiries
      (id, tenant_id, source, name, email, message) VALUES
      ($1, $2, 'manual', 'Tenant A sample', 'a@example.invalid', 'Synthetic A'),
      ($3, $4, 'manual', 'Tenant B sample', 'b@example.invalid', 'Synthetic B')`,
    [enquiryA, tenantA, enquiryB, tenantB],
  );
});

after(async () => {
  if (database) await database.close();
});

test('migration applies to PostgreSQL and forces RLS with a restricted runtime role', async () => {
  const metadata = await database.query<{
    server_version: string;
    relname: string;
    relrowsecurity: boolean;
    relforcerowsecurity: boolean;
    owner: string;
  }>(
    `SELECT current_setting('server_version') AS server_version,
            c.relname, c.relrowsecurity, c.relforcerowsecurity,
            pg_get_userbyid(c.relowner) AS owner
       FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'umsetzia'
        AND c.relname IN ('tenants', 'tenant_memberships', 'enquiries', 'enquiry_events')
      ORDER BY c.relname`,
  );
  assert.equal(metadata.rows.length, 4);
  assert.match(metadata.rows[0].server_version, /^19\./);
  for (const table of metadata.rows) {
    assert.equal(table.relrowsecurity, true, `${table.relname} RLS enabled`);
    assert.equal(table.relforcerowsecurity, true, `${table.relname} FORCE RLS`);
    assert.notEqual(table.owner, 'umsetzia_app');
  }
  const role = await database.query<{
    rolinherit: boolean;
    rolsuper: boolean;
    rolbypassrls: boolean;
    rolcreatedb: boolean;
    rolcreaterole: boolean;
    rolreplication: boolean;
  }>(
    `SELECT rolinherit, rolsuper, rolbypassrls, rolcreatedb, rolcreaterole, rolreplication
       FROM pg_roles WHERE rolname = 'umsetzia_app'`,
  );
  assert.deepEqual(role.rows[0], {
    rolinherit: false,
    rolsuper: false,
    rolbypassrls: false,
    rolcreatedb: false,
    rolcreaterole: false,
    rolreplication: false,
  });
});

test('RLS denies access without verified user/tenant context', async () => {
  const result = await asAppRole(() => database.query('SELECT id FROM umsetzia.enquiries'));
  assert.deepEqual(result.rows, []);
  await assert.rejects(
    asAppRole(() => database.query(
      `INSERT INTO umsetzia.enquiries (tenant_id, source, email, message)
       VALUES ($1, 'manual', 'none@example.invalid', 'No context')`,
      [tenantA],
    )),
    /row-level security|permission denied/i,
  );
});

test('tenant and membership context prevents cross-tenant reads even if caller selects another tenant', async () => {
  const records = repository();
  const rowsA = await records.listByTenant({
    tenantId: tenantA,
    userId: ownerA,
    query: { limit: 25, offset: 0 },
  });
  assert.deepEqual(rowsA.map((row) => row.id), [enquiryA]);

  const rowsBWithAUser = await records.listByTenant({
    tenantId: tenantB,
    userId: ownerA,
    query: { limit: 25, offset: 0 },
  });
  assert.deepEqual(rowsBWithAUser, []);
  assert.equal(await records.findByTenant({ tenantId: tenantB, userId: ownerA, enquiryId: enquiryB }), null);
});

test('database-backed membership lookup selects only active verified-user membership', async () => {
  const store = new PostgresTenantMembershipStore(pool());
  assert.deepEqual(await store.findActiveMembership({ userId: ownerA }), {
    tenantId: tenantA,
    role: 'owner',
  });
  assert.equal(await store.findActiveMembership({ userId: ownerA, requestedTenantId: tenantB }), null);
  assert.deepEqual(await store.findActiveMembership({ userId: ownerB, requestedTenantId: tenantB }), {
    tenantId: tenantB,
    role: 'owner',
  });

  const authenticator = createMembershipAuthenticator({
    sessions: { verifySession: async () => ({ issuer, subject: 'owner-a' }) },
    memberships: store,
  });
  const principal = await authenticator.authenticate(new Request('https://api.synthetic.test', {
    headers: { 'x-umsetzia-tenant': tenantA },
  }));
  assert.deepEqual(principal, { userId: ownerA, tenantId: tenantA, role: 'owner' });
});

test('Staff can create and transition enquiries but cannot delete', async () => {
  const records = repository();
  const created = await records.insertForTenant({
    tenantId: tenantA,
    actorUserId: staffA,
    source: 'manual',
    enquiry: { email: 'staff@example.invalid', message: 'Synthetic staff enquiry' },
  });
  assert.equal(created.status, 'new');
  const updated = await records.transitionForTenant({
    tenantId: tenantA,
    enquiryId: created.id,
    actorUserId: staffA,
    expectedStatus: 'new',
    nextStatus: 'in_review',
  });
  assert.equal(updated?.status, 'in_review');
  assert.equal(await records.deleteForTenant({ tenantId: tenantA, enquiryId: created.id, actorUserId: staffA }), false);
});

test('Read-only membership may read but cannot create or change enquiries', async () => {
  const records = repository();
  const visible = await records.listByTenant({
    tenantId: tenantA,
    userId: readonlyA,
    query: { limit: 25, offset: 0 },
  });
  assert.equal(visible.length >= 1, true);

  await assert.rejects(
    records.insertForTenant({
      tenantId: tenantA,
      actorUserId: readonlyA,
      source: 'manual',
      enquiry: { email: 'readonly@example.invalid', message: 'Must be denied' },
    }),
    /row-level security|permission denied/i,
  );
});

test('Owner can delete and the deletion audit event remains append-only', async () => {
  const records = repository();
  assert.equal(await records.deleteForTenant({ tenantId: tenantA, enquiryId: enquiryA, actorUserId: ownerA }), true);
  const audit = await database.query<{ event_type: string; actor_user_id: string }>(
    `SELECT event_type, actor_user_id FROM umsetzia.enquiry_events
      WHERE tenant_id = $1 AND enquiry_id = $2`,
    [tenantA, enquiryA],
  );
  assert.deepEqual(audit.rows, [{ event_type: 'deleted', actor_user_id: ownerA }]);

  await assert.rejects(
    withContext({
      userId: ownerA,
      tenantId: tenantA,
      work: () => database.query('DELETE FROM umsetzia.enquiry_events WHERE tenant_id = $1', [tenantA]),
    }),
    /permission denied/i,
  );
});

test('tenant reassignment and forged audit actor are rejected by RLS', async () => {
  const target = await repository().insertForTenant({
    tenantId: tenantA,
    actorUserId: ownerA,
    source: 'manual',
    enquiry: { email: 'tenant-move@example.invalid', message: 'Synthetic tenant reassignment target' },
  });
  await assert.rejects(
    withContext({
      userId: ownerA,
      tenantId: tenantA,
      work: () => database.query(
        'UPDATE umsetzia.enquiries SET tenant_id = $1 WHERE id = $2',
        [tenantB, target.id],
      ),
    }),
    /row-level security/i,
  );
  await assert.rejects(
    withContext({
      userId: ownerA,
      tenantId: tenantA,
      work: () => database.query(
        `INSERT INTO umsetzia.enquiry_events
          (tenant_id, enquiry_id, actor_user_id, event_type, to_value)
         VALUES ($1, $2, $3, 'created', 'new')`,
        [tenantA, enquiryA, ownerB],
      ),
    }),
    /row-level security/i,
  );
});

test('audit failure rolls back the underlying enquiry mutation in the real SQL engine', async () => {
  await database.exec(`
    CREATE OR REPLACE FUNCTION umsetzia.reject_test_audit() RETURNS trigger
    LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'synthetic audit failure'; END; $$;
    CREATE TRIGGER reject_test_audit BEFORE INSERT ON umsetzia.enquiry_events
    FOR EACH ROW EXECUTE FUNCTION umsetzia.reject_test_audit();
  `);
  try {
    await assert.rejects(
      repository().insertForTenant({
        tenantId: tenantA,
        actorUserId: ownerA,
        source: 'manual',
        enquiry: { email: 'rollback@example.invalid', message: 'Rollback this row' },
      }),
      /synthetic audit failure/,
    );
    const result = await database.query<{ count: string }>(
      `SELECT count(*)::text AS count FROM umsetzia.enquiries WHERE email = 'rollback@example.invalid'`,
    );
    assert.equal(result.rows[0].count, '0');
  } finally {
    await database.exec('DROP TRIGGER reject_test_audit ON umsetzia.enquiry_events; DROP FUNCTION umsetzia.reject_test_audit();');
  }
});

test('runtime database role cannot escalate or mutate schema permissions', async () => {
  const membership = await database.query<{ count: string }>(
    `SELECT count(*)::text AS count FROM pg_auth_members
      WHERE pg_get_userbyid(member) = 'umsetzia_app'`,
  );
  assert.equal(membership.rows[0].count, '0', 'runtime role has no SET ROLE memberships');
  await database.query('SET SESSION AUTHORIZATION umsetzia_app');
  try {
    await assert.rejects(
      database.query('SET ROLE postgres'),
      /permission denied to set role/i,
    );
  } finally {
    await database.query('RESET SESSION AUTHORIZATION');
  }
  await assert.rejects(
    asAppRole(() => database.query('CREATE TABLE umsetzia.forbidden_table (id integer)')),
    /permission denied for schema|permission denied/i,
  );
});
