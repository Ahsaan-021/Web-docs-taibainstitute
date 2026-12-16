import { createHash } from 'crypto';

let cached: Uint8Array | undefined;

/**
 * Signing key for session cookies.
 * - Uses AUTH_SECRET when it is set (recommended: 32+ random characters).
 * - Otherwise derives a private key from server-only env values, so a cookie can never be forged
 *   with a value that is visible in the source code.
 * - In production with nothing to derive from, it refuses to run instead of using a known default.
 */
export function getAuthSecret(): Uint8Array {
  if (cached) return cached;
  const explicit = process.env.AUTH_SECRET;
  if (explicit && explicit.length >= 16) {
    cached = new TextEncoder().encode(explicit);
    return cached;
  }
  const seed = `${process.env.ADMIN_PASSWORD ?? ''}|${process.env.DATABASE_URL ?? ''}|${process.env.GROQ_API_KEY ?? ''}`;
  if (seed.replace(/\|/g, '').length >= 12) {
    cached = new Uint8Array(createHash('sha256').update(`webdocs-derived-secret-v1|${seed}`).digest());
    return cached;
  }
  if (process.env.NODE_ENV !== 'production') {
    cached = new TextEncoder().encode('dev-only-secret-not-for-production');
    return cached;
  }
  throw new Error('AUTH_SECRET is not configured');
}
