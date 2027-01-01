// Saves a Contact form message. Messages are stored in the database only
// and can be read only in /admin.
import type { APIRoute } from 'astro';
import { ipKey } from '../../lib/auth';
import { db, dbConfigured, rateLimit } from '../../lib/db';
import { EMAIL, reply } from '../../lib/forms';
export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!dbConfigured()) return reply(request, false, 'This form is not connected yet.', 503);
  const form = await request.formData().catch(() => null);
  if (!form) return reply(request, false, 'Something went wrong. Please try again.');
  if (form.get('website')) return reply(request, true, 'Thanks. Your message has been sent.');
  const text = (name: string, max: number) => String(form.get(name) ?? '').trim().slice(0, max);
  const name = text('name', 120);
  const email = text('email', 254).toLowerCase();
  const enquiry = text('type', 60) || text('enquiry', 60);
  const message = text('message', 5000);
  if (!name || !message) return reply(request, false, 'Add your name and a message.');
  if (!EMAIL.test(email)) return reply(request, false, 'Enter a valid email address.');
  if (!(await rateLimit(`contact:${ipKey(clientAddress)}`, 5, 3600))) return reply(request, false, 'Too many messages. Please try again later.', 429);

  const sql = await db();
  await sql`insert into messages (name, email, enquiry, message) values (${name}, ${email}, ${enquiry}, ${message})`;
  return reply(request, true, 'Thanks. Your message has been sent.');
};
