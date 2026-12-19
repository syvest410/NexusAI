export const ENQUIRY_STATUSES = [
  'new',
  'in_review',
  'waiting',
  'quoted',
  'closed',
  'spam',
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
export type EnquiryRole = 'owner' | 'staff' | 'readonly' | 'support';
export type EnquiryAction = 'list' | 'read' | 'create' | 'update_status' | 'delete';

export interface SupportGrant {
  ticketId: string;
  approvedBy: string;
  approvedAt: string;
  expiresAt: string;
  /** Optional support access is bound to one enquiry, never the whole tenant. */
  enquiryId: string;
}

export interface AuthenticatedPrincipal {
  /** Stable subject returned by a verified identity provider. */
  userId: string;
  /** Resolved by the server from active membership, never trusted from request JSON. */
  tenantId: string;
  /** Resolved by the server from the membership store. */
  role: EnquiryRole;
  /** Required for any temporary Umsetzia support access. */
  supportGrant?: SupportGrant;
}

export interface EnquiryRecord {
  id: string;
  tenantId: string;
  source: 'website' | 'manual' | 'approved_integration';
  status: EnquiryStatus;
  name: string | null;
  email: string | null;
  phone: string | null;
  serviceRequested: string | null;
  message: string;
  area: string | null;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
}

export interface NewEnquiryInput {
  name?: string;
  email?: string;
  phone?: string;
  serviceRequested?: string;
  message: string;
  area?: string;
}

export interface EnquiryListQuery {
  status?: EnquiryStatus;
  limit: number;
  offset: number;
}

export interface EnquiryAuditEvent {
  tenantId: string;
  enquiryId: string;
  actorUserId: string;
  eventType: 'created' | 'status_changed' | 'deleted';
  fromValue?: string;
  toValue?: string;
  occurredAt: string;
}

/**
 * Every method is tenant-scoped by construction. Implementations must enforce
 * tenant_id in SQL/RLS as well; this interface is not a substitute for DB policy.
 * Mutations and their audit event must commit in one transaction.
 */
export interface EnquiryRepository {
  listByTenant(input: { tenantId: string; userId: string; query: EnquiryListQuery }): Promise<EnquiryRecord[]>;
  findByTenant(input: { tenantId: string; userId: string; enquiryId: string }): Promise<EnquiryRecord | null>;
  insertForTenant(input: {
    tenantId: string;
    actorUserId: string;
    enquiry: NewEnquiryInput;
    source: EnquiryRecord['source'];
  }): Promise<EnquiryRecord>;
  transitionForTenant(input: {
    tenantId: string;
    enquiryId: string;
    actorUserId: string;
    expectedStatus: EnquiryStatus;
    nextStatus: EnquiryStatus;
  }): Promise<EnquiryRecord | null>;
  deleteForTenant(input: {
    tenantId: string;
    enquiryId: string;
    actorUserId: string;
  }): Promise<boolean>;
}

export interface Authenticator {
  /**
   * Must verify the session cryptographically, check expiry/revocation, then
   * resolve the user's active tenant membership and role server-side.
   * Do not map tenant/role directly from untrusted client-supplied values.
   */
  authenticate(request: Request): Promise<AuthenticatedPrincipal | null>;
}

export interface EnquiryRateLimiter {
  allow(input: {
    tenantId: string;
    userId: string;
    action: 'list' | 'read' | 'create' | 'update_status' | 'delete';
  }): Promise<boolean>;
}

export interface EnquiryApiDependencies {
  authenticator: Authenticator;
  repository: EnquiryRepository;
  rateLimiter: EnquiryRateLimiter;
  allowedOrigins: string[];
  now?: () => Date;
}
