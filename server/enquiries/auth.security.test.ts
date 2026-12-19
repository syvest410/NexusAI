import assert from 'node:assert/strict';
import test from 'node:test';
import { createMembershipAuthenticator } from './auth.ts';
import type { ActiveTenantMembership, TenantMembershipStore } from './auth.ts';

const tenantA = '11111111-1111-4111-8111-111111111111';
const tenantB = '22222222-2222-4222-8222-222222222222';

function request(headers: Record<string, string> = {}): Request {
  return new Request('https://api.umsetzia.test/api/v1/enquiries', { headers });
}

test('authenticator derives user and role from verified identity and database membership', async () => {
  let membershipInput: { userId: string; requestedTenantId?: string } | undefined;
  const memberships: TenantMembershipStore = {
    async findActiveMembership(input) {
      membershipInput = input;
      return { tenantId: tenantA, role: 'owner' };
    },
  };
  const authenticator = createMembershipAuthenticator({
    sessions: { verifySession: async () => ({ issuer: 'https://identity.example.test', subject: 'verified-subject' }) },
    memberships,
  });
  const principal = await authenticator.authenticate(request({
    'x-umsetzia-tenant': tenantA,
    'content-type': 'application/json',
  }));
  assert.deepEqual(principal, {
    userId: '["https://identity.example.test","verified-subject"]',
    tenantId: tenantA,
    role: 'owner',
  });
  assert.deepEqual(membershipInput, { userId: '["https://identity.example.test","verified-subject"]', requestedTenantId: tenantA });
});

test('unverified identity, malformed tenant selector and missing membership fail closed', async () => {
  let lookups = 0;
  const memberships: TenantMembershipStore = {
    async findActiveMembership() {
      lookups += 1;
      return null;
    },
  };
  const noIdentity = createMembershipAuthenticator({
    sessions: { verifySession: async () => null },
    memberships,
  });
  assert.equal(await noIdentity.authenticate(request()), null);
  assert.equal(lookups, 0);

  const verified = createMembershipAuthenticator({
    sessions: { verifySession: async () => ({ issuer: 'https://identity.example.test', subject: 'verified-user' }) },
    memberships,
  });
  assert.equal(await verified.authenticate(request({ 'x-umsetzia-tenant': 'tenant-from-browser' })), null);
  assert.equal(lookups, 0);
  assert.equal(await verified.authenticate(request()), null);
  assert.equal(lookups, 1);
});

test('membership result cannot grant a role outside the supported tenant role model', async () => {
  const memberships = {
    async findActiveMembership() {
      return { tenantId: tenantA, role: 'support' as ActiveTenantMembership['role'] };
    },
  } as TenantMembershipStore;
  const authenticator = createMembershipAuthenticator({
    sessions: { verifySession: async () => ({ issuer: 'https://identity.example.test', subject: 'support-user' }) },
    memberships,
  });
  assert.equal(await authenticator.authenticate(request()), null);
});


test('issuer and subject are encoded as an unambiguous identity tuple', async () => {
  const observed: string[] = [];
  const memberships: TenantMembershipStore = {
    async findActiveMembership(input) {
      observed.push(input.userId);
      return { tenantId: tenantA, role: 'owner' };
    },
  };
  const makeAuth = (issuer: string, subject: string) => createMembershipAuthenticator({
    sessions: { verifySession: async () => ({ issuer, subject }) },
    memberships,
  });
  await makeAuth('https://issuer.example/a|b', 'c').authenticate(request());
  await makeAuth('https://issuer.example/a', 'b|c').authenticate(request());
  assert.notEqual(observed[0], observed[1]);
  assert.deepEqual(JSON.parse(observed[0]), ['https://issuer.example/a|b', 'c']);
  assert.deepEqual(JSON.parse(observed[1]), ['https://issuer.example/a', 'b|c']);
});
