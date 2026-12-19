import { EnquiryAuthorizationError } from './authorization.ts';
import {
  createEnquiry,
  deleteEnquiry,
  EnquiryConflictError,
  EnquiryNotFoundError,
  EnquiryValidationError,
  getEnquiry,
  listEnquiries,
  updateEnquiryStatus,
} from './service.ts';
import { ENQUIRY_STATUSES } from './types.ts';
import type { EnquiryApiDependencies, EnquiryStatus } from './types.ts';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store, private',
  'X-Content-Type-Options': 'nosniff',
};

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function isStatus(value: string | null): value is EnquiryStatus {
  return value !== null && (ENQUIRY_STATUSES as readonly string[]).includes(value);
}

function requestError(error: unknown): Response {
  if (error instanceof EnquiryAuthorizationError) return json(403, { error: 'Forbidden.' });
  if (error instanceof EnquiryNotFoundError) return json(404, { error: 'Not found.' });
  if (error instanceof EnquiryValidationError) return json(400, { error: error.message });
  if (error instanceof EnquiryConflictError) return json(409, { error: error.message });
  return json(500, { error: 'The request could not be completed.' });
}

/**
 * Framework-neutral API factory. Intentionally not mounted as a Vercel route
 * until a real authentication provider, transactional repository, rate limiter,
 * secret management, CORS/CSRF policy and deployment settings are approved.
 */
export function createEnquiryApi(dependencies: EnquiryApiDependencies) {
  const now = dependencies.now ?? (() => new Date());

  return async function handle(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const collectionPath = '/api/v1/enquiries';
    const itemMatch = url.pathname.match(/^\/api\/v1\/enquiries\/([a-zA-Z0-9_-]{1,80})$/);
    const isCollection = url.pathname === collectionPath;
    const method = request.method.toUpperCase();

    if (!isCollection && !itemMatch) return json(404, { error: 'Not found.' });
    if (!['GET', 'POST', 'PATCH', 'DELETE'].includes(method)) {
      return new Response(JSON.stringify({ error: 'Method not allowed.' }), {
        status: 405,
        headers: { ...JSON_HEADERS, Allow: isCollection ? 'GET, POST' : 'GET, PATCH, DELETE' },
      });
    }
    if (method === 'POST' && !isCollection) return json(405, { error: 'Method not allowed.' });
    if (method !== 'POST' && isCollection && method !== 'GET') return json(405, { error: 'Method not allowed.' });
    if (['POST', 'PATCH', 'DELETE'].includes(method)) {
      const declaredLength = Number(request.headers.get('content-length') ?? 0);
      if (Number.isFinite(declaredLength) && declaredLength > 8192) return json(413, { error: 'Request body is too large.' });
      const origin = request.headers.get('origin');
      if (!origin || !dependencies.allowedOrigins.includes(origin)) return json(403, { error: 'Origin not allowed.' });
      if (method !== 'DELETE' && !request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
        return json(415, { error: 'Content-Type must be application/json.' });
      }
    }

    let principal;
    try {
      principal = await dependencies.authenticator.authenticate(request);
    } catch {
      return json(503, { error: 'Authentication is temporarily unavailable.' });
    }
    if (!principal) return json(401, { error: 'Authentication required.' });

    const action = method === 'POST' ? 'create' : method === 'PATCH' ? 'update_status' : method === 'DELETE' ? 'delete' : itemMatch ? 'read' : 'list';
    try {
      if (!(await dependencies.rateLimiter.allow({
        tenantId: principal.tenantId,
        userId: principal.userId,
        action,
      }))) {
        return json(429, { error: 'Too many requests. Please try again later.' });
      }

      if (method === 'GET' && isCollection) {
        const requestedStatus = url.searchParams.get('status');
        if (requestedStatus && !isStatus(requestedStatus)) {
          return json(400, { error: 'Status filter is invalid.' });
        }
        const limitValue = Number(url.searchParams.get('limit') ?? 25);
        const offsetValue = Number(url.searchParams.get('offset') ?? 0);
        if (!Number.isInteger(limitValue) || !Number.isInteger(offsetValue)) {
          return json(400, { error: 'Pagination values are invalid.' });
        }
        const records = await listEnquiries(principal, dependencies.repository, {
          status: requestedStatus as EnquiryStatus | null ?? undefined,
          limit: limitValue,
          offset: offsetValue,
        }, now());
        return json(200, { data: records });
      }

      const enquiryId = itemMatch?.[1];
      if (!enquiryId) {
        const body = await request.json().catch(() => null);
        const record = await createEnquiry(principal, dependencies.repository, body, now());
        return json(201, { data: record });
      }

      if (method === 'GET') {
        const record = await getEnquiry(principal, dependencies.repository, enquiryId, now());
        return json(200, { data: record });
      }
      if (method === 'PATCH') {
        const body = await request.json().catch(() => null);
        const record = await updateEnquiryStatus(principal, dependencies.repository, enquiryId, body?.status, now());
        return json(200, { data: record });
      }
      if (method === 'DELETE') {
        await deleteEnquiry(principal, dependencies.repository, enquiryId, now());
        return new Response(null, { status: 204, headers: { ...JSON_HEADERS } });
      }
      return json(405, { error: 'Method not allowed.' });
    } catch (error) {
      return requestError(error);
    }
  };
}
