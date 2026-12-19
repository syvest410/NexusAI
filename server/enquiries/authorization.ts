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
  support: ['list', 'read'],
};

export function hasActiveSupportGrant(principal: AuthenticatedPrincipal, now = new Date()): boolean {
  if (principal.role !== 'support' || !principal.supportGrant) return false;

  const grant = principal.supportGrant;
  const approvedAt = Date.parse(grant.approvedAt);
  const expiresAt = Date.parse(grant.expiresAt);

  return Boolean(
    grant.ticketId.trim() &&
    grant.approvedBy.trim() &&
    Number.isFinite(approvedAt) &&
    Number.isFinite(expiresAt) &&
    approvedAt <= now.getTime() &&
    expiresAt > now.getTime()
  );
}

export function assertCan(
  principal: AuthenticatedPrincipal,
  action: EnquiryAction,
  now = new Date(),
): void {
  if (!principal.userId.trim() || !principal.tenantId.trim()) {
    throw new EnquiryAuthorizationError();
  }

  if (!ROLE_ACTIONS[principal.role]?.includes(action)) {
    throw new EnquiryAuthorizationError();
  }

  if (principal.role === 'support' && !hasActiveSupportGrant(principal, now)) {
    throw new EnquiryAuthorizationError();
  }
}
