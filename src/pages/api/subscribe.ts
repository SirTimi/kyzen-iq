// Saves a Subscribe signup. Addresses are stored in the database only and
// can be read only in /admin.
import type { APIRoute } from 'astro';
import { ipKey } from '../../lib/auth';
import { db, dbConfigured, rateLimit } from '../../lib/db';
import { EMAIL, reply } from '../../lib/forms';
export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!dbConfigured()) return reply(request, false, 'This form is not connected yet.', 503);
  const form = await request.formData().catch(() => null);
  if (!form) return reply(request, false, 'Something went wrong. Please try again.');
  // Hidden field that people never see or fill in. Bots do, and are dropped quietly.
  if (form.get('website')) return reply(request, true, 'Thanks. You are on the list.');
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return reply(request, false, 'Enter a valid email address.');
  if (!(await rateLimit(`subscribe:${ipKey(clientAddress)}`, 10, 3600))) return reply(request, false, 'Too many tries. Please try again later.', 429);

  let source = '';
  try { source = new URL(request.headers.get('referer') ?? '').pathname.slice(0, 120); } catch { /* no referer */ }
  const sql = await db();
  await sql`insert into subscribers (email, source) values (${email}, ${source}) on conflict (email) do nothing`;
  return reply(request, true, 'Thanks. You are on the list.');
};
