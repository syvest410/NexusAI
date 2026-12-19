import type { AuthenticatedPrincipal, EnquiryAction } from './types.ts';

export class EnquiryAuthorizationError extends Error {
  readonly code = 'FORBIDDEN';

  constructor() {
    super('This action is not permitted.');
    this.name = 'EnquiryAuthorizationError';
  }
}

const ROLE_ACTIONS: Record<AuthenticatedPrincipal['role'], readonly EnquiryAction[]> = {
  owner: ['list', 'read', 'create', 'update_status', 'delete'],
  staff: ['list', 'read', 'create', 'update_status'],
  readonly: ['list', 'read'],
  // Support is deliberately narrower than a normal readonly user: one record
  // only, no list access, and a short owner-approved ticket-bound grant.
  support: ['read'],
};

const MAX_SUPPORT_GRANT_MS = 30 * 60 * 1000;

export function hasActiveSupportGrant(principal: AuthenticatedPrincipal, now = new Date()): boolean {
  if (principal.role !== 'support' || !principal.supportGrant) return false;

  const grant = principal.supportGrant;
  const approvedAt = Date.parse(grant.approvedAt);
  const expiresAt = Date.parse(grant.expiresAt);

  return Boolean(
    grant.ticketId.trim() &&
    grant.approvedBy.trim() &&
    grant.enquiryId.trim() &&
    Number.isFinite(approvedAt) &&
    Number.isFinite(expiresAt) &&
    approvedAt <= now.getTime() &&
    expiresAt > now.getTime() &&
    expiresAt - approvedAt <= MAX_SUPPORT_GRANT_MS
  );
}

export function assertCan(
  principal: AuthenticatedPrincipal,
  action: EnquiryAction,
  now = new Date(),
): void {
  if (
    !principal ||
    typeof principal.userId !== 'string' ||
    !principal.userId.trim() ||
    typeof principal.tenantId !== 'string' ||
    !principal.tenantId.trim() ||
    !Object.hasOwn(ROLE_ACTIONS, principal.role)
  ) {
    throw new EnquiryAuthorizationError();
  }

  if (!ROLE_ACTIONS[principal.role].includes(action)) {
    throw new EnquiryAuthorizationError();
  }

  if (principal.role === 'support' && !hasActiveSupportGrant(principal, now)) {
    throw new EnquiryAuthorizationError();
  }
}

export function assertSupportRecordScope(
  principal: AuthenticatedPrincipal,
  enquiryId: string,
): void {
  if (principal.role === 'support' && principal.supportGrant?.enquiryId !== enquiryId) {
    throw new EnquiryAuthorizationError();
  }
}
