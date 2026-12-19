import assert from 'node:assert/strict';
import test from 'node:test';
import { assertCan, EnquiryAuthorizationError } from './authorization.ts';
import { createEnquiryApi } from './http.ts';
import {
  createEnquiry,
  deleteEnquiry,
  EnquiryConflictError,
  EnquiryNotFoundError,
  getEnquiry,
  listEnquiries,
  updateEnquiryStatus,
} from './service.ts';
import { SyntheticEnquiryRepository } from './test-support.ts';
import type { AuthenticatedPrincipal, EnquiryRecord, EnquiryRateLimiter } from './types.ts';

const fixedNow = new Date('2026-12-19T12:00:00.000Z');
const ownerA: AuthenticatedPrincipal = { userId: 'owner-a', tenantId: 'tenant-a', role: 'owner' };
const staffA: AuthenticatedPrincipal = { userId: 'staff-a', tenantId: 'tenant-a', role: 'staff' };
const readOnlyA: AuthenticatedPrincipal = { userId: 'reader-a', tenantId: 'tenant-a', role: 'readonly' };
const ownerB: AuthenticatedPrincipal = { userId: 'owner-b', tenantId: 'tenant-b', role: 'owner' };
const activeSupport: AuthenticatedPrincipal = {
  userId: 'support-1',
  tenantId: 'tenant-a',
  role: 'support',
  supportGrant: {
    ticketId: 'SUP-42',
    approvedBy: 'owner-a',
    approvedAt: '2026-12-19T11:45:00.000Z',
    expiresAt: '2026-12-19T12:15:00.000Z',
    enquiryId: 'inq-1',
  },
};
const expiredSupport: AuthenticatedPrincipal = {
  ...activeSupport,
  supportGrant: { ...activeSupport.supportGrant!, expiresAt: '2026-12-19T11:59:59.000Z' },
};

function record(overrides: Partial<EnquiryRecord> = {}): EnquiryRecord {
  return {
    id: 'inq-1',
    tenantId: 'tenant-a',
    source: 'manual',
    status: 'new',
    name: 'Fiktive Anfrage',
    email: 'test@example.invalid',
    phone: null,
    serviceRequested: 'Innenausbau',
    message: 'Nur synthetische Testdaten.',
    area: 'Musterstadt',
    createdAt: '2026-12-19T10:00:00.000Z',
    updatedAt: '2026-12-19T10:00:00.000Z',
    closedAt: null,
    ...overrides,
  };
}

function fixture() {
  const repository = new SyntheticEnquiryRepository();
  repository.seed(record());
  repository.seed(record({ id: 'inq-b', tenantId: 'tenant-b', name: 'Andere Testfirma' }));
  return repository;
}

test('role matrix grants only the declared actions', () => {
  for (const action of ['list', 'read', 'create', 'update_status', 'delete'] as const) {
    assert.doesNotThrow(() => assertCan(ownerA, action, fixedNow));
  }
  for (const action of ['list', 'read', 'create', 'update_status'] as const) {
    assert.doesNotThrow(() => assertCan(staffA, action, fixedNow));
  }
  for (const action of ['list', 'read'] as const) {
    assert.doesNotThrow(() => assertCan(readOnlyA, action, fixedNow));
  }
  assert.doesNotThrow(() => assertCan(activeSupport, 'read', fixedNow));
  assert.throws(() => assertCan(activeSupport, 'list', fixedNow), EnquiryAuthorizationError);
  assert.throws(() => assertCan(staffA, 'delete', fixedNow), EnquiryAuthorizationError);
  assert.throws(() => assertCan(readOnlyA, 'update_status', fixedNow), EnquiryAuthorizationError);
  assert.throws(() => assertCan(expiredSupport, 'read', fixedNow), EnquiryAuthorizationError);
  assert.throws(() => assertCan({ ...activeSupport, supportGrant: undefined }, 'read', fixedNow), EnquiryAuthorizationError);
  assert.throws(() => assertCan({ ...activeSupport, supportGrant: { ...activeSupport.supportGrant!, expiresAt: '2026-12-19T13:00:00.000Z' } }, 'read', fixedNow), EnquiryAuthorizationError);
});

test('listing is scoped to the authenticated tenant and clamps page size', async () => {
  const repository = fixture();
  const rows = await listEnquiries(ownerA, repository, { limit: 500, offset: -50 }, fixedNow);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].tenantId, 'tenant-a');
  assert.equal(rows.some((item) => item.tenantId === 'tenant-b'), false);
});

test('a different tenant cannot read a known foreign enquiry id and support access is ticket-bound', async () => {
  const repository = fixture();
  await assert.rejects(getEnquiry(ownerB, repository, 'inq-1', fixedNow), EnquiryNotFoundError);
  assert.equal(await getEnquiry(ownerB, repository, 'inq-b', fixedNow).then((row) => row.tenantId), 'tenant-b');
  assert.equal((await getEnquiry(activeSupport, repository, 'inq-1', fixedNow)).id, 'inq-1');
  await assert.rejects(getEnquiry(activeSupport, repository, 'inq-b', fixedNow), EnquiryAuthorizationError);
});

test('create assigns tenant from verified principal and rejects caller-supplied tenant/source/status', async () => {
  const repository = fixture();
  const created = await createEnquiry(ownerA, repository, {
    name: 'Testperson',
    email: 'HELLO@example.invalid',
    message: 'Synthetische Nachricht',
  }, fixedNow);
  assert.equal(created.tenantId, 'tenant-a');
  assert.equal(created.status, 'new');
  assert.equal(created.source, 'manual');
  assert.equal(created.email, 'hello@example.invalid');
  assert.equal(repository.auditEvents().at(-1)?.eventType, 'created');
  await assert.rejects(
    createEnquiry(ownerA, repository, {
      tenantId: 'tenant-b',
      email: 'hello@example.invalid',
      message: 'Unzulässiges Feld',
    }, fixedNow),
  );
});

test('read-only users cannot create, staff cannot delete, owner can delete only within own tenant', async () => {
  const repository = fixture();
  await assert.rejects(createEnquiry(readOnlyA, repository, { email: 'x@example.invalid', message: 'Test' }, fixedNow), EnquiryAuthorizationError);
  await assert.rejects(deleteEnquiry(staffA, repository, 'inq-1', fixedNow), EnquiryAuthorizationError);
  await assert.rejects(deleteEnquiry(ownerA, repository, 'inq-b', fixedNow), EnquiryNotFoundError);
  await deleteEnquiry(ownerA, repository, 'inq-1', fixedNow);
  assert.equal(repository.auditEvents().at(-1)?.eventType, 'deleted');
  await assert.rejects(getEnquiry(ownerA, repository, 'inq-1', fixedNow), EnquiryNotFoundError);
});

test('status changes follow the workflow and reject invalid transitions', async () => {
  const repository = fixture();
  const updated = await updateEnquiryStatus(staffA, repository, 'inq-1', 'in_review', fixedNow);
  assert.equal(updated.status, 'in_review');
  assert.equal(repository.auditEvents().at(-1)?.eventType, 'status_changed');
  await assert.rejects(updateEnquiryStatus(staffA, repository, 'inq-1', 'new', fixedNow), EnquiryConflictError);
  await assert.rejects(updateEnquiryStatus(staffA, repository, 'inq-1', 'arbitrary', fixedNow));
});


test('concurrent status change is rejected instead of overwriting newer state', async () => {
  class ConcurrentRepository extends SyntheticEnquiryRepository {
    override async transitionForTenant() {
      this.seed(record({ status: 'waiting' }));
      return null;
    }
  }
  const repository = new ConcurrentRepository();
  repository.seed(record({ status: 'new' }));
  await assert.rejects(
    updateEnquiryStatus(staffA, repository, 'inq-1', 'in_review', fixedNow),
    EnquiryConflictError,
  );
  assert.equal((await repository.findByTenant({ tenantId: 'tenant-a', userId: 'staff-a', enquiryId: 'inq-1' }))?.status, 'waiting');
});

test('HTTP API requires authentication, trusted origin and JSON mutation requests', async () => {
  const repository = fixture();
  const principals = new Map([['owner-token', ownerA], ['reader-token', readOnlyA]]);
  const limiter: EnquiryRateLimiter = { allow: async () => true };
  const api = createEnquiryApi({
    authenticator: {
      authenticate: async (request) => {
        const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
        return token ? principals.get(token) ?? null : null;
      },
    },
    repository,
    rateLimiter: limiter,
    allowedOrigins: ['https://synthetic.umsetzia.test'],
    now: () => fixedNow,
  });

  const unauthenticated = await api(new Request('https://api.umsetzia.test/api/v1/enquiries'));
  assert.equal(unauthenticated.status, 401);

  const badOrigin = await api(new Request('https://api.umsetzia.test/api/v1/enquiries', {
    method: 'POST',
    headers: { authorization: 'Bearer owner-token', origin: 'https://attacker.invalid', 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'hello@example.invalid', message: 'Synthetic' }),
  }));
  assert.equal(badOrigin.status, 403);

  const wrongContentType = await api(new Request('https://api.umsetzia.test/api/v1/enquiries', {
    method: 'POST',
    headers: { authorization: 'Bearer owner-token', origin: 'https://synthetic.umsetzia.test', 'content-type': 'text/plain' },
    body: JSON.stringify({ email: 'hello@example.invalid', message: 'Synthetic' }),
  }));
  assert.equal(wrongContentType.status, 415);

  const readonlyCreate = await api(new Request('https://api.umsetzia.test/api/v1/enquiries', {
    method: 'POST',
    headers: { authorization: 'Bearer reader-token', origin: 'https://synthetic.umsetzia.test', 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'hello@example.invalid', message: 'Synthetic' }),
  }));
  assert.equal(readonlyCreate.status, 403);
});


test('HTTP API bounds and validates JSON request bodies', async () => {
  const api = createEnquiryApi({
    authenticator: { authenticate: async () => ownerA },
    repository: fixture(),
    rateLimiter: { allow: async () => true },
    allowedOrigins: ['https://synthetic.umsetzia.test'],
    now: () => fixedNow,
  });
  const oversized = await api(new Request('https://api.umsetzia.test/api/v1/enquiries', {
    method: 'POST',
    headers: {
      authorization: 'Bearer owner-token',
      origin: 'https://synthetic.umsetzia.test',
      'content-type': 'application/json',
      'content-length': '9000',
    },
    body: JSON.stringify({ email: 'hello@example.invalid', message: 'Synthetic' }),
  }));
  assert.equal(oversized.status, 413);

  const malformed = await api(new Request('https://api.umsetzia.test/api/v1/enquiries', {
    method: 'POST',
    headers: { origin: 'https://synthetic.umsetzia.test', 'content-type': 'application/json' },
    body: '{invalid',
  }));
  assert.equal(malformed.status, 400);
});

test('HTTP list ignores a tenant query parameter and uses server-resolved identity', async () => {
  const repository = fixture();
  const api = createEnquiryApi({
    authenticator: { authenticate: async () => ownerA },
    repository,
    rateLimiter: { allow: async () => true },
    allowedOrigins: ['https://synthetic.umsetzia.test'],
    now: () => fixedNow,
  });
  const response = await api(new Request('https://api.umsetzia.test/api/v1/enquiries?tenantId=tenant-b'));
  assert.equal(response.status, 200);
  const payload = await response.json() as { data: EnquiryRecord[] };
  assert.equal(payload.data.length, 1);
  assert.equal(payload.data[0].tenantId, 'tenant-a');
});

test('HTTP API rate limits and prevents cross-tenant record lookup', async () => {
  const repository = fixture();
  let allowed = false;
  const api = createEnquiryApi({
    authenticator: { authenticate: async () => ownerA },
    repository,
    rateLimiter: { allow: async () => allowed },
    allowedOrigins: ['https://synthetic.umsetzia.test'],
    now: () => fixedNow,
  });
  const limited = await api(new Request('https://api.umsetzia.test/api/v1/enquiries'));
  assert.equal(limited.status, 429);
  allowed = true;
  const foreign = await api(new Request('https://api.umsetzia.test/api/v1/enquiries/inq-b'));
  assert.equal(foreign.status, 404);
});
