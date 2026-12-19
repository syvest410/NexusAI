import assert from 'node:assert/strict';
import test from 'node:test';
import { PostgresEnquiryRepository, PostgresTenantMembershipStore } from './postgres.ts';
import type { PgConnection, PgConnectionPool, PgQueryResult } from './postgres.ts';
import type { EnquiryStatus } from './types.ts';

const tenantId = '11111111-1111-4111-8111-111111111111';
const userId = 'verified-subject-1';
const enquiryId = '33333333-3333-4333-8333-333333333333';

const dbRecord = {
  id: enquiryId,
  tenant_id: tenantId,
  source: 'manual' as const,
  status: 'new' as EnquiryStatus,
  name: 'Synthetische Anfrage',
  email: 'demo@example.invalid',
  phone: null,
  service_requested: 'Dacharbeiten',
  message: 'Ausschließlich synthetische Testdaten.',
  area: 'Musterstadt',
  created_at: new Date('2026-12-19T10:00:00.000Z'),
  updated_at: new Date('2026-12-19T10:00:00.000Z'),
  closed_at: null,
};

class FakePgConnection implements PgConnection {
  readonly statements: Array<{ sql: string; values: readonly unknown[] }> = [];
  failAudit = false;
  updateReturnsRow = true;
  deleteReturnsRow = true;
  membershipRows: Array<{ tenant_id: string; role: 'owner' | 'staff' | 'readonly'; is_default: boolean }> = [];
  released = false;

  async query<Row = Record<string, unknown>>(
    sql: string,
    values: readonly unknown[] = [],
  ): Promise<PgQueryResult<Row>> {
    this.statements.push({ sql, values });
    if (sql.includes('INSERT INTO umsetzia.enquiry_events') && this.failAudit) {
      throw new Error('synthetic audit insert failure');
    }
    if (sql.includes('INSERT INTO umsetzia.enquiries')) return { rows: [dbRecord as Row] };
    if (sql.includes('UPDATE umsetzia.enquiries')) return { rows: (this.updateReturnsRow ? [ { ...dbRecord, status: values[3] } as Row ] : []) };
    if (sql.includes('DELETE FROM umsetzia.enquiries')) return { rows: (this.deleteReturnsRow ? [{ status: 'new' } as Row] : []) };
    if (sql.includes('FROM umsetzia.tenant_memberships AS m')) return { rows: this.membershipRows as Row[] };
    if (sql.includes('FROM umsetzia.enquiries')) return { rows: [dbRecord as Row] };
    return { rows: [] };
  }

  release(): void { this.released = true; }
}

class FakePgPool implements PgConnectionPool {
  readonly connection: FakePgConnection;
  constructor(connection: FakePgConnection) { this.connection = connection; }
  async connect(): Promise<PgConnection> { return this.connection; }
}

test('PostgreSQL repository sets transaction-local user and tenant context on every query', async () => {
  const connection = new FakePgConnection();
  const repository = new PostgresEnquiryRepository(new FakePgPool(connection));
  const rows = await repository.listByTenant({ tenantId, userId, query: { limit: 25, offset: 0 } });
  assert.equal(rows.length, 1);
  assert.equal(rows[0].tenantId, tenantId);
  const context = connection.statements.find((entry) => entry.sql.includes("set_config('app.user_id'"));
  assert.deepEqual(context?.values, [userId, tenantId]);
  const select = connection.statements.find((entry) => entry.sql.includes('FROM umsetzia.enquiries'));
  assert.match(select?.sql ?? '', /WHERE tenant_id = \$1/);
  assert.deepEqual(select?.values, [tenantId, null, 25, 0]);
  assert.ok(connection.statements.some((entry) => entry.sql === 'COMMIT'));
  assert.equal(connection.released, true);
});

test('insert and audit event share one tenant-scoped transaction', async () => {
  const connection = new FakePgConnection();
  const repository = new PostgresEnquiryRepository(new FakePgPool(connection));
  const created = await repository.insertForTenant({
    tenantId,
    actorUserId: userId,
    source: 'manual',
    enquiry: { email: 'demo@example.invalid', message: 'Synthetic only' },
  });
  assert.equal(created.id, enquiryId);
  const insertIndex = connection.statements.findIndex((entry) => entry.sql.includes('INSERT INTO umsetzia.enquiries'));
  const auditIndex = connection.statements.findIndex((entry) => entry.sql.includes('INSERT INTO umsetzia.enquiry_events'));
  const commitIndex = connection.statements.findIndex((entry) => entry.sql === 'COMMIT');
  assert.ok(insertIndex > 0 && auditIndex > insertIndex && commitIndex > auditIndex);
  assert.deepEqual(connection.statements[insertIndex].values.slice(0, 2), [tenantId, 'manual']);
  assert.deepEqual(connection.statements[auditIndex].values.slice(0, 4), [tenantId, enquiryId, userId, 'created']);
});

test('audit failure rolls back the enquiry mutation', async () => {
  const connection = new FakePgConnection();
  connection.failAudit = true;
  const repository = new PostgresEnquiryRepository(new FakePgPool(connection));
  await assert.rejects(repository.insertForTenant({
    tenantId,
    actorUserId: userId,
    source: 'manual',
    enquiry: { email: 'demo@example.invalid', message: 'Synthetic only' },
  }), /synthetic audit insert failure/);
  assert.ok(connection.statements.some((entry) => entry.sql === 'ROLLBACK'));
  assert.equal(connection.statements.some((entry) => entry.sql === 'COMMIT'), false);
});

test('optimistic status update writes no audit when expected state no longer matches', async () => {
  const connection = new FakePgConnection();
  connection.updateReturnsRow = false;
  const repository = new PostgresEnquiryRepository(new FakePgPool(connection));
  const result = await repository.transitionForTenant({
    tenantId,
    enquiryId,
    actorUserId: userId,
    expectedStatus: 'new',
    nextStatus: 'in_review',
  });
  assert.equal(result, null);
  assert.equal(connection.statements.some((entry) => entry.sql.includes('INSERT INTO umsetzia.enquiry_events')), false);
  assert.ok(connection.statements.some((entry) => entry.sql === 'COMMIT'));
});

test('membership lookup uses verified user id and chooses only one unambiguous default', async () => {
  const connection = new FakePgConnection();
  connection.membershipRows = [
    { tenant_id: tenantId, role: 'owner', is_default: true },
    { tenant_id: '22222222-2222-4222-8222-222222222222', role: 'staff', is_default: false },
  ];
  const store = new PostgresTenantMembershipStore(new FakePgPool(connection));
  const membership = await store.findActiveMembership({ userId });
  assert.deepEqual(membership, { tenantId, role: 'owner' });
  const context = connection.statements.find((entry) => entry.sql.includes("set_config('app.user_id'"));
  assert.deepEqual(context?.values, [userId]);
  const query = connection.statements.find((entry) => entry.sql.includes('FROM umsetzia.tenant_memberships AS m'));
  assert.match(query?.sql ?? '', /m\.user_id = \$1/);
  assert.match(query?.sql ?? '', /m\.is_active = TRUE/);
  assert.deepEqual(query?.values, [userId, null]);
});

test('membership lookup does not arbitrarily choose between multiple non-default tenants', async () => {
  const connection = new FakePgConnection();
  connection.membershipRows = [
    { tenant_id: tenantId, role: 'owner', is_default: false },
    { tenant_id: '22222222-2222-4222-8222-222222222222', role: 'staff', is_default: false },
  ];
  const store = new PostgresTenantMembershipStore(new FakePgPool(connection));
  assert.equal(await store.findActiveMembership({ userId }), null);
});


test('pooled connection context is reset transaction-locally for the next tenant', async () => {
  const connection = new FakePgConnection();
  const repository = new PostgresEnquiryRepository(new FakePgPool(connection));
  await repository.listByTenant({ tenantId, userId, query: { limit: 10, offset: 0 } });
  await repository.listByTenant({
    tenantId: '22222222-2222-4222-8222-222222222222',
    userId: 'verified-subject-2',
    query: { limit: 10, offset: 0 },
  });
  const contexts = connection.statements.filter((entry) => entry.sql.includes("set_config('app.user_id'"));
  assert.deepEqual(contexts.map((entry) => entry.values), [
    [userId, tenantId],
    ['verified-subject-2', '22222222-2222-4222-8222-222222222222'],
  ]);
  assert.equal(connection.statements.filter((entry) => entry.sql === 'BEGIN').length, 2);
  assert.equal(connection.statements.filter((entry) => entry.sql === 'COMMIT').length, 2);
});
