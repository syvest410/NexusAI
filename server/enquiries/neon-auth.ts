import { createRemoteJWKSet, errors, jwtVerify } from 'jose';
import type { RemoteJWKSet } from 'jose';
import type { SessionVerifier, VerifiedSessionIdentity } from './auth.ts';

const MAX_BEARER_TOKEN_LENGTH = 8192;
const MAX_NEON_TOKEN_AGE_SECONDS = 16 * 60;
const JWT_CLOCK_TOLERANCE_SECONDS = 30;

export interface NeonManagedAuthOptions {
  /** Server-side Neon Managed Better Auth URL, never a browser-controlled value. */
  authBaseUrl: string;
  /** Test seam. Production should omit this and use the remote JWKS resolver. */
  jwks?: RemoteJWKSet;
}

function parseAuthOrigin(value: string): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new TypeError('NEON_AUTH_BASE_URL must be an absolute URL.');
  }

  const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLoopback)) {
    throw new TypeError('Neon Auth must use HTTPS outside local loopback tests.');
  }
  if (url.username || url.password || url.search || url.hash || !['', '/'].includes(url.pathname)) {
    throw new TypeError('NEON_AUTH_BASE_URL must be an origin without credentials, path, query or fragment.');
  }
  return new URL(url.origin);
}

function getBearerToken(request: Request): string | null {
  const authorization = request.headers.get('authorization');
  if (!authorization || authorization.length > MAX_BEARER_TOKEN_LENGTH + 16) return null;
  const match = /^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/i.exec(authorization);
  if (!match || match[1].length > MAX_BEARER_TOKEN_LENGTH) return null;
  return match[1];
}

function isRejectedCredential(error: unknown): boolean {
  if (!(error instanceof errors.JOSEError)) return false;
  return new Set([
    'ERR_JOSE_ALG_NOT_ALLOWED',
    'ERR_JWS_INVALID',
    'ERR_JWS_SIGNATURE_VERIFICATION_FAILED',
    'ERR_JWT_CLAIM_VALIDATION_FAILED',
    'ERR_JWT_EXPIRED',
    'ERR_JWT_INVALID',
    'ERR_JWKS_NO_MATCHING_KEY',
  ]).has(error.code);
}

function isValidSubject(value: unknown): value is string {
  return typeof value === 'string'
    && value.length > 0
    && value.length <= 255
    && value.trim() === value
    && !/[\u0000-\u001f\u007f]/.test(value);
}

/**
 * Verifies Neon Managed Better Auth short-lived EdDSA bearer JWTs, then lets the
 * existing membership authenticator resolve the tenant and role from Postgres.
 *
 * This deliberately does not trust JWT organization/role claims. Neon documents
 * 15-minute JWT lifetimes; membership is checked on every request so removing a
 * tenant membership takes effect immediately. Individual JWT logout/revocation
 * is not introspected here and may remain usable until the short token expires.
 */
export class NeonManagedAuthSessionVerifier implements SessionVerifier {
  private readonly issuer: string;
  private readonly jwks: RemoteJWKSet;

  constructor(options: NeonManagedAuthOptions) {
    const origin = parseAuthOrigin(options.authBaseUrl);
    this.issuer = origin.origin;
    this.jwks = options.jwks ?? createRemoteJWKSet(
      new URL('/.well-known/jwks.json', origin),
      {
        timeoutDuration: 3000,
        cooldownDuration: 30_000,
        cacheMaxAge: 10 * 60_000,
      },
    );
  }

  async verifySession(request: Request): Promise<VerifiedSessionIdentity | null> {
    const token = getBearerToken(request);
    if (!token) return null;

    let payload;
    try {
      const verified = await jwtVerify(token, this.jwks, {
        algorithms: ['EdDSA'],
        issuer: this.issuer,
        audience: this.issuer,
        requiredClaims: ['sub', 'iss', 'aud', 'iat', 'exp'],
        maxTokenAge: MAX_NEON_TOKEN_AGE_SECONDS,
        clockTolerance: JWT_CLOCK_TOLERANCE_SECONDS,
      });
      payload = verified.payload;
    } catch (error) {
      if (isRejectedCredential(error)) return null;
      // A broken/unavailable JWKS endpoint must surface as an auth dependency
      // outage (HTTP 503 in the handler), not silently authenticate or mask it.
      throw error;
    }

    if (!isValidSubject(payload.sub) || payload.banned === true) return null;
    if (
      typeof payload.iat !== 'number' ||
      typeof payload.exp !== 'number' ||
      payload.exp <= payload.iat ||
      payload.exp - payload.iat > MAX_NEON_TOKEN_AGE_SECONDS + JWT_CLOCK_TOLERANCE_SECONDS
    ) return null;
    return {
      issuer: this.issuer,
      subject: payload.sub,
    };
  }
}

/** Factory used by a server composition root once the Auth URL is configured. */
export function createNeonManagedAuthSessionVerifier(authBaseUrl: string): SessionVerifier {
  return new NeonManagedAuthSessionVerifier({ authBaseUrl });
}
