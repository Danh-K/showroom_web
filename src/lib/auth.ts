import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'dv_admin_session';

function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || 'dev-fallback-secret';
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function signValue(payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(getSessionSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return `${payload}.${toHex(sig)}`;
}

async function verifySignedValue(token: string): Promise<boolean> {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sigHex] = parts;
  if (!payload || !sigHex) return false;

  const expected = await signValue(payload);
  const expectedSig = expected.split('.')[1];
  if (!expectedSig || expectedSig.length !== sigHex.length) return false;

  // Constant-time comparison
  let diff = 0;
  for (let i = 0; i < expectedSig.length; i++) {
    diff |= expectedSig.charCodeAt(i) ^ sigHex.charCodeAt(i);
  }
  if (diff !== 0) return false;

  const [, expStr] = payload.split(':');
  const exp = Number(expStr);
  return Number.isFinite(exp) && Date.now() < exp;
}

export async function createAdminSessionToken(): Promise<string> {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  return signValue(`admin:${expiresAt}`);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return false;
    return await verifySignedValue(token);
  } catch {
    return false;
  }
}
