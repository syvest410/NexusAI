import { createMembershipAuthenticator } from './auth.ts';
import { createNeonManagedAuthSessionVerifier } from './neon-auth.ts';
import type { SessionVerifier } from './auth.ts';
import { createEnquiryApi } from './http.ts';
import { PostgresEnquiryRepository, PostgresTenantMembershipStore } from './postgres.ts';
import type { PgConnectionPool } from './postgres.ts';
import type { EnquiryRateLimiter } from './types.ts';

/**
 * Wires the PostgreSQL adapters into the framework-neutral handler.
 * This does not create a driver/pool, read secrets, mount a route or deploy it.
 * Callers must supply a real verified session provider, least-privilege pool,
 * shared rate limiter, reviewed origins and an approved runtime environment.
 */
export function createPostgresEnquiryApi(dependencies: {
  sessions: SessionVerifier;
  pool: PgConnectionPool;
  rateLimiter: EnquiryRateLimiter;
  allowedOrigins: string[];
}) {
  const memberships = new PostgresTenantMembershipStore(dependencies.pool);
  const repository = new PostgresEnquiryRepository(dependencies.pool);
  const authenticator = createMembershipAuthenticator({
    sessions: dependencies.sessions,
    memberships,
  });

  return createEnquiryApi({
    authenticator,
    repository,
    rateLimiter: dependencies.rateLimiter,
    allowedOrigins: dependencies.allowedOrigins,
  });
}


/**
 * Neon Managed Better Auth composition for a later approved provider setup.
 * No environment variables are read implicitly and no route/resource is created.
 */
export function createNeonPostgresEnquiryApi(dependencies: {
  neonAuthBaseUrl: string;
  pool: PgConnectionPool;
  rateLimiter: EnquiryRateLimiter;
  allowedOrigins: string[];
}) {
  return createPostgresEnquiryApi({
    sessions: createNeonManagedAuthSessionVerifier(dependencies.neonAuthBaseUrl),
    pool: dependencies.pool,
    rateLimiter: dependencies.rateLimiter,
    allowedOrigins: dependencies.allowedOrigins,
  });
}
