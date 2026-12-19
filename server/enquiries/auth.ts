import type { Authenticator, AuthenticatedPrincipal, EnquiryRole } from './types.ts';

/**
 * A provider adapter must return this identity only after validating the
 * provider's signature, issuer, audience, expiry, not-before, session status
 * and revocation semantics. Raw JWT decoding is not an implementation.
 */
export interface VerifiedSessionIdentity {
  /** OIDC/provider issuer; included to avoid subject collisions across issuers. */
  issuer: string;
  subject: string;
  sessionId?: string;
}

export interface SessionVerifier {
  verifySession(request: Request): Promise<VerifiedSessionIdentity | null>;
}

export interface ActiveTenantMembership {
  tenantId: string;
  role: Exclude<EnquiryRole, 'support'>;
}

export interface TenantMembershipStore {
  /**
   * Resolves only active membership rows. requestedTenantId is a selector,
   * not authority: the store must confirm that this user belongs to it.
   * Without a selector, return a sole/default membership or null if ambiguous.
   */
  findActiveMembership(input: {
    userId: string;
    requestedTenantId?: string;
  }): Promise<ActiveTenantMembership | null>;
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Composes a verified identity with a server-side membership lookup.
 * Tenant and role values in JSON, query parameters, cookies or unverified
 * claims are never used as authorization facts.
 */
export function createMembershipAuthenticator(dependencies: {
  sessions: SessionVerifier;
  memberships: TenantMembershipStore;
}): Authenticator {
  return {
    async authenticate(request: Request): Promise<AuthenticatedPrincipal | null> {
      const identity = await dependencies.sessions.verifySession(request);
      if (
        !identity ||
        typeof identity.issuer !== 'string' || !identity.issuer.trim() ||
        typeof identity.subject !== 'string' || !identity.subject.trim()
      ) return null;
      // JSON tuple encoding avoids delimiter ambiguity across issuer/subject pairs.
      const userId = JSON.stringify([identity.issuer, identity.subject]);
      if (userId.length > 255) return null;

      const requestedTenantId = request.headers.get('x-umsetzia-tenant') ?? undefined;
      if (requestedTenantId !== undefined && !UUID_PATTERN.test(requestedTenantId)) return null;

      const membership = await dependencies.memberships.findActiveMembership({
        userId,
        requestedTenantId,
      });
      if (!membership || !UUID_PATTERN.test(membership.tenantId)) return null;
      if (!['owner', 'staff', 'readonly'].includes(membership.role)) return null;

      return {
        userId,
        tenantId: membership.tenantId,
        role: membership.role,
      };
    },
  };
}
