// Signed admin session cookie.
//
// Token format: "<issuedAtMs>.<hmacSha256(issuedAtMs, ADMIN_SESSION_SECRET) as hex>"
// Uses Web Crypto only, so it runs in both middleware (edge) and route handlers (node).

export const ADMIN_SESSION_COOKIE = 'admin_session'
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 // 24 hours

const encoder = new TextEncoder()

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret || secret.length < 32) {
    throw new Error('ADMIN_SESSION_SECRET must be set to a random string of at least 32 characters.')
  }
  return secret
}

async function hmacHex(message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(getSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(message))
  return Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, '0')).join('')
}

/** Compares two strings in time that doesn't depend on where they differ. */
export function timingSafeEqual(a: string, b: string): boolean {
  const aBytes = encoder.encode(a)
  const bBytes = encoder.encode(b)
  let diff = aBytes.length ^ bBytes.length
  const length = Math.max(aBytes.length, bBytes.length)
  for (let i = 0; i < length; i++) {
    diff |= (aBytes[i] ?? 0) ^ (bBytes[i] ?? 0)
  }
  return diff === 0
}

export async function createAdminSessionToken(now = Date.now()): Promise<string> {
  const issuedAt = String(now)
  return `${issuedAt}.${await hmacHex(issuedAt)}`
}

export async function isValidAdminSessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false
  const [issuedAt, signature] = token.split('.')
  if (!issuedAt || !signature || !/^\d+$/.test(issuedAt)) return false

  const age = Date.now() - Number(issuedAt)
  if (age < 0 || age > ADMIN_SESSION_MAX_AGE_SECONDS * 1000) return false

  try {
    return timingSafeEqual(signature, await hmacHex(issuedAt))
  } catch {
    // Secret missing or misconfigured: treat every session as invalid.
    return false
  }
}

/** For route handlers: reads the cookie from the current request. */
export async function verifyAdminSession(): Promise<boolean> {
  const { cookies } = await import('next/headers')
  const cookieStore = await cookies()
  return isValidAdminSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value)
}
