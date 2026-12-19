import { assertCan, assertSupportRecordScope } from './authorization.ts';
import type {
  AuthenticatedPrincipal,
  EnquiryRecord,
  EnquiryRepository,
  EnquiryStatus,
  NewEnquiryInput,
} from './types.ts';

export class EnquiryNotFoundError extends Error {
  readonly code = 'NOT_FOUND';
  constructor() {
    super('The requested enquiry was not found.');
    this.name = 'EnquiryNotFoundError';
  }
}

export class EnquiryValidationError extends Error {
  readonly code = 'VALIDATION';
  constructor(message: string) {
    super(message);
    this.name = 'EnquiryValidationError';
  }
}

export class EnquiryConflictError extends Error {
  readonly code = 'CONFLICT';
  constructor(message: string) {
    super(message);
    this.name = 'EnquiryConflictError';
  }
}

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_PHONE = 40;
const MAX_SERVICE = 120;
const MAX_MESSAGE = 4000;
const MAX_AREA = 120;

const ALLOWED_CREATE_KEYS = new Set([
  'name',
  'email',
  'phone',
  'serviceRequested',
  'message',
  'area',
]);

function optionalText(value: unknown, label: string, maxLength: number): string | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value !== 'string') throw new EnquiryValidationError(`${label} is invalid.`);
  const normalized = value.trim();
  if (!normalized || normalized.length > maxLength) {
    throw new EnquiryValidationError(`${label} is invalid.`);
  }
  return normalized;
}

/**
 * Explicit allow-listing prevents callers from injecting tenantId, status,
 * source, timestamps or other server-managed properties into a new record.
 */
export function validateNewEnquiry(value: unknown): NewEnquiryInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new EnquiryValidationError('The enquiry payload is invalid.');
  }

  const input = value as Record<string, unknown>;
  if (Object.keys(input).some((key) => !ALLOWED_CREATE_KEYS.has(key))) {
    throw new EnquiryValidationError('The enquiry payload contains unsupported fields.');
  }

  const name = optionalText(input.name, 'Name', MAX_NAME);
  const email = optionalText(input.email, 'Email', MAX_EMAIL)?.toLowerCase();
  const phone = optionalText(input.phone, 'Phone', MAX_PHONE);
  const serviceRequested = optionalText(input.serviceRequested, 'Service', MAX_SERVICE);
  const message = optionalText(input.message, 'Message', MAX_MESSAGE);
  const area = optionalText(input.area, 'Area', MAX_AREA);

  if (!message) throw new EnquiryValidationError('A message is required.');
  if (!email && !phone) throw new EnquiryValidationError('Provide an email address or phone number.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new EnquiryValidationError('Email address is invalid.');
  }

  return { name, email, phone, serviceRequested, message, area };
}

const TRANSITIONS: Record<EnquiryStatus, readonly EnquiryStatus[]> = {
  new: ['in_review', 'spam'],
  in_review: ['waiting', 'quoted', 'closed', 'spam'],
  waiting: ['in_review', 'quoted', 'closed', 'spam'],
  quoted: ['waiting', 'closed'],
  closed: ['in_review'],
  spam: ['in_review'],
};

export async function listEnquiries(
  principal: AuthenticatedPrincipal,
  repository: EnquiryRepository,
  query: { status?: EnquiryStatus; limit?: number; offset?: number } = {},
  now = new Date(),
): Promise<EnquiryRecord[]> {
  assertCan(principal, 'list', now);
  const limit = Math.min(Math.max(Math.trunc(query.limit ?? 25), 1), 50);
  const offset = Math.max(Math.trunc(query.offset ?? 0), 0);
  return repository.listByTenant({ tenantId: principal.tenantId, userId: principal.userId, query: { status: query.status, limit, offset } });
}

export async function getEnquiry(
  principal: AuthenticatedPrincipal,
  repository: EnquiryRepository,
  enquiryId: string,
  now = new Date(),
): Promise<EnquiryRecord> {
  assertCan(principal, 'read', now);
  assertSupportRecordScope(principal, enquiryId);
  const record = await repository.findByTenant({ tenantId: principal.tenantId, userId: principal.userId, enquiryId });
  if (!record) throw new EnquiryNotFoundError();
  return record;
}

export async function createEnquiry(
  principal: AuthenticatedPrincipal,
  repository: EnquiryRepository,
  value: unknown,
  now = new Date(),
): Promise<EnquiryRecord> {
  assertCan(principal, 'create', now);
  const enquiry = validateNewEnquiry(value);
  return repository.insertForTenant({
    tenantId: principal.tenantId,
    actorUserId: principal.userId,
    enquiry,
    source: 'manual',
  });
}

export async function updateEnquiryStatus(
  principal: AuthenticatedPrincipal,
  repository: EnquiryRepository,
  enquiryId: string,
  nextStatus: unknown,
  now = new Date(),
): Promise<EnquiryRecord> {
  assertCan(principal, 'update_status', now);
  if (typeof nextStatus !== 'string' || !Object.hasOwn(TRANSITIONS, nextStatus)) {
    throw new EnquiryValidationError('The requested status is invalid.');
  }

  const current = await repository.findByTenant({ tenantId: principal.tenantId, userId: principal.userId, enquiryId });
  if (!current) throw new EnquiryNotFoundError();

  const status = nextStatus as EnquiryStatus;
  if (!TRANSITIONS[current.status].includes(status)) {
    throw new EnquiryConflictError('This status transition is not allowed.');
  }

  const updated = await repository.transitionForTenant({
    tenantId: principal.tenantId,
    enquiryId,
    actorUserId: principal.userId,
    expectedStatus: current.status,
    nextStatus: status,
  });
  if (!updated) {
    const latest = await repository.findByTenant({ tenantId: principal.tenantId, userId: principal.userId, enquiryId });
    if (!latest) throw new EnquiryNotFoundError();
    throw new EnquiryConflictError('The enquiry changed while the status was being updated. Refresh and try again.');
  }
  return updated;
}

export async function deleteEnquiry(
  principal: AuthenticatedPrincipal,
  repository: EnquiryRepository,
  enquiryId: string,
  now = new Date(),
): Promise<void> {
  assertCan(principal, 'delete', now);
  const deleted = await repository.deleteForTenant({
    tenantId: principal.tenantId,
    enquiryId,
    actorUserId: principal.userId,
  });
  if (!deleted) throw new EnquiryNotFoundError();
}
