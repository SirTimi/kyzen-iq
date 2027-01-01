// Admin sign-in. The password lives in the ADMIN_PASSWORD environment
// variable (set in Vercel, never in this repository). A signed cookie keeps
// the admin signed in for a week.
import { createHmac, createHash, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';

export const COOKIE = 'kiq_admin';
const WEEK = 60 * 60 * 24 * 7;
export const MIN_PASSWORD_LENGTH = 12;

const password = () => process.env.ADMIN_PASSWORD || '';

export const adminConfigured = () => password().length >= MIN_PASSWORD_LENGTH;

/** Secret for signatures and hashes. Changing the password signs everyone out. */
const secret = () => process.env.SESSION_SECRET || password() || process.env.DATABASE_URL || process.env.POSTGRES_URL || 'unset';

export const hmac = (value: string) => createHmac('sha256', secret()).update(value).digest('hex');

export function passwordMatches(candidate: string): boolean {
  if (!adminConfigured()) return false;
  const a = createHash('sha256').update(candidate).digest();
  const b = createHash('sha256').update(password()).digest();
  return timingSafeEqual(a, b);
}

function validToken(token: string | undefined): boolean {
  if (!token || !adminConfigured()) return false;
  const [expires, signature] = token.split('.');
  if (!expires || !signature || Number(expires) < Date.now() / 1000) return false;
  const expected = hmac(`session:${expires}`);
  return signature.length === expected.length && timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

export const isAdmin = (cookies: AstroCookies) => validToken(cookies.get(COOKIE)?.value);

export function signIn(cookies: AstroCookies, secure: boolean) {
  const expires = Math.floor(Date.now() / 1000) + WEEK;
  cookies.set(COOKIE, `${expires}.${hmac(`session:${expires}`)}`, { path: '/', httpOnly: true, secure, sameSite: 'lax', maxAge: WEEK });
}

export const signOut = (cookies: AstroCookies) => cookies.delete(COOKIE, { path: '/' });

/** A short, non-reversible stand-in for an IP address, so raw addresses are never stored. */
export const ipKey = (ip: string) => hmac(`ip:${ip}`).slice(0, 24);
