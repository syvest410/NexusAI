import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import {
  exportJWK,
  generateKeyPair,
  SignJWT,
  createRemoteJWKSet,
} from 'jose';
import type { RemoteJWKSet } from 'jose';
import { NeonManagedAuthSessionVerifier } from './neon-auth.ts';
import { createMembershipAuthenticator } from './auth.ts';
import type { TenantMembershipStore } from './auth.ts';

let baseUrl: string;
let privateKey: CryptoKey;
let remoteJwks: RemoteJWKSet;
let jwksRequests = 0;
let jwksStatus = 200;
let verifier: NeonManagedAuthSessionVerifier;
let server: ReturnType<typeof createServer>;

const issuerSubject = 'synthetic-user-01';

async function signToken(input: {
  issuer?: string;
  audience?: string | string[];
  expiresIn?: string;
  issuedAt?: number;
  subject?: string;
  banned?: boolean;
  key?: CryptoKey;
  algorithm?: string;
} = {}): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const payload: Record<string, unknown> = {};
  if (input.banned !== undefined) payload.banned = input.banned;
  return new SignJWT(payload)
    .setProtectedHeader({ alg: input.algorithm ?? 'EdDSA', kid: 'synthetic-ed25519', typ: 'JWT' })
    .setIssuer(input.issuer ?? baseUrl)
    .setAudience(input.audience ?? baseUrl)
    .setSubject(input.subject ?? issuerSubject)
    .setIssuedAt(input.issuedAt ?? now)
    .setExpirationTime(input.expiresIn ?? '15m')
    .sign(input.key ?? privateKey);
}

function bearer(token: string): Request {
  return new Request('https://api.synthetic.example/api/v1/enquiries', {
    headers: { authorization: `Bearer ${token}` },
  });
}

before(async () => {
  const pair = await generateKeyPair('EdDSA');
  privateKey = pair.privateKey;
  const publicJwk = await exportJWK(pair.publicKey);
  const jwks = {
    keys: [{ ...publicJwk, kid: 'synthetic-ed25519', alg: 'EdDSA', use: 'sig' }],
  };

  server = createServer((request, response) => {
    if (request.url !== '/.well-known/jwks.json') {
      response.writeHead(404).end();
      return;
    }
    jwksRequests += 1;
    response.writeHead(jwksStatus, { 'content-type': 'application/json', 'cache-control': 'public, max-age=60' });
    response.end(jwksStatus === 200 ? JSON.stringify(jwks) : JSON.stringify({ error: 'synthetic JWKS outage' }));
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${address.port}`;
  remoteJwks = createRemoteJWKSet(new URL(`${baseUrl}/.well-known/jwks.json`), {
    timeoutDuration: 1000,
    cooldownDuration: 0,
    cacheMaxAge: 60_000,
  });
  verifier = new NeonManagedAuthSessionVerifier({ authBaseUrl: baseUrl, jwks: remoteJwks });
});

after(async () => {
  if (server) await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test('verifies a valid Neon-style EdDSA token and returns only issuer plus subject', async () => {
  const token = await signToken();
  const principal = await verifier.verifySession(bearer(token));
  assert.deepEqual(principal, { issuer: baseUrl, subject: issuerSubject });
  assert.equal(jwksRequests, 1);
});

test('uses the cached JWKS for subsequent tokens', async () => {
  const token = await signToken({ subject: 'synthetic-user-02' });
  const principal = await verifier.verifySession(bearer(token));
  assert.deepEqual(principal, { issuer: baseUrl, subject: 'synthetic-user-02' });
  assert.equal(jwksRequests, 1);
});

test('rejects missing, malformed, oversized and non-Bearer credentials', async () => {
  assert.equal(await verifier.verifySession(new Request('https://api.synthetic.example')), null);
  assert.equal(await verifier.verifySession(bearer('not-a-jwt')), null);
  assert.equal(await verifier.verifySession(new Request('https://api.synthetic.example', {
    headers: { authorization: `Basic ${await signToken()}` },
  })), null);
  assert.equal(await verifier.verifySession(new Request('https://api.synthetic.example', {
    headers: { authorization: `Bearer ${'a'.repeat(8200)}.${'b'.repeat(32)}.${'c'.repeat(32)}` },
  })), null);
});

test('rejects wrong issuer, wrong audience, expired token and future-issued token', async () => {
  assert.equal(await verifier.verifySession(bearer(await signToken({ issuer: 'https://attacker.example' }))), null);
  assert.equal(await verifier.verifySession(bearer(await signToken({ audience: 'https://other-api.example' }))), null);
  assert.equal(await verifier.verifySession(bearer(await signToken({ expiresIn: '-1m', issuedAt: Math.floor(Date.now() / 1000) - 120 }))), null);
  assert.equal(await verifier.verifySession(bearer(await signToken({ issuedAt: Math.floor(Date.now() / 1000) + 3600 }))), null);
  assert.equal(await verifier.verifySession(bearer(await signToken({ issuedAt: Math.floor(Date.now() / 1000) - 17 * 60, expiresIn: '20m' }))), null);
});

test('rejects bad signatures, unsupported algorithms, missing subjects and banned users', async () => {
  const other = await generateKeyPair('EdDSA');
  assert.equal(await verifier.verifySession(bearer(await signToken({ key: other.privateKey }))), null);
  const validToken = await signToken();
  const [header, payload, signature] = validToken.split('.');
  const wrongAlgorithmHeader = Buffer.from(JSON.stringify({ alg: 'HS256', kid: 'synthetic-ed25519', typ: 'JWT' })).toString('base64url');
  assert.equal(await verifier.verifySession(bearer(`${wrongAlgorithmHeader}.${payload}.${signature}`)), null);
  assert.equal(await verifier.verifySession(bearer(await signToken({ subject: '' }))), null);
  assert.equal(await verifier.verifySession(bearer(await signToken({ banned: true }))), null);
});

test('rejects malformed Auth base URLs and plaintext non-loopback origins', () => {
  assert.throws(() => new NeonManagedAuthSessionVerifier({ authBaseUrl: 'not-a-url' }), /absolute URL/);
  assert.throws(() => new NeonManagedAuthSessionVerifier({ authBaseUrl: 'http://auth.example.com' }), /HTTPS/);
  assert.throws(() => new NeonManagedAuthSessionVerifier({ authBaseUrl: 'https://user:pass@auth.example.com' }), /origin/);
  assert.throws(() => new NeonManagedAuthSessionVerifier({ authBaseUrl: 'https://auth.example.com/path' }), /origin/);
});

test('surfaces a JWKS provider outage so the API can fail with 503', async () => {
  jwksStatus = 503;
  const address = server.address() as AddressInfo;
  const outageBase = `http://127.0.0.1:${address.port}`;
  const outageJwks = createRemoteJWKSet(new URL(`${outageBase}/.well-known/jwks.json`), {
    timeoutDuration: 1000,
    cooldownDuration: 0,
    cacheMaxAge: 0,
  });
  const outageVerifier = new NeonManagedAuthSessionVerifier({ authBaseUrl: outageBase, jwks: outageJwks });
  await assert.rejects(outageVerifier.verifySession(bearer(await signToken())), /JSON Web Key Set|200 OK/i);
  jwksStatus = 200;
});


test('verified Neon identity is combined with active membership and ignores token role claims', async () => {
  const membershipLookups: Array<{ userId: string; requestedTenantId?: string }> = [];
  const tenantId = '11111111-1111-4111-8111-111111111111';
  const memberships: TenantMembershipStore = {
    async findActiveMembership(input) {
      membershipLookups.push(input);
      return { tenantId, role: 'staff' };
    },
  };
  const authenticator = createMembershipAuthenticator({ sessions: verifier, memberships });
  const token = await signToken();
  const principal = await authenticator.authenticate(new Request('https://api.synthetic.example', {
    headers: {
      authorization: `Bearer ${token}`,
      'x-umsetzia-tenant': tenantId,
    },
  }));
  assert.deepEqual(principal, {
    userId: JSON.stringify([baseUrl, issuerSubject]),
    tenantId,
    role: 'staff',
  });
  assert.deepEqual(membershipLookups, [{
    userId: JSON.stringify([baseUrl, issuerSubject]),
    requestedTenantId: tenantId,
  }]);
});
