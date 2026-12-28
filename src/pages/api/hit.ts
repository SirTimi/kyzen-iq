// Counts one page view. Stores daily totals only: no cookies, no raw IP
// addresses. A visitor is a one-day, one-way hash of address and browser,
// used only to avoid counting the same person twice in a day.
import type { APIRoute } from 'astro';
import { hmac, isAdmin } from '../../lib/auth';
import { db, dbConfigured } from '../../lib/db';
export const prerender = false;

const BOTS = /bot|crawl|spider|slurp|preview|monitor|headless|lighthouse|curl|wget|python|scrapy|facebookexternalhit|whatsapp/i;
const done = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, cookies, clientAddress, url }) => {
  if (!dbConfigured() || isAdmin(cookies)) return done();
  const agent = request.headers.get('user-agent') ?? '';
  if (!agent || BOTS.test(agent)) return done();
  const data = await request.json().catch(() => null);
  const path = typeof data?.p === 'string' ? data.p : '';
  if (!/^\/[a-z0-9\-/]{0,120}$/i.test(path) || path.startsWith('/admin') || path.startsWith('/api')) return done();

  let host = '';
  try {
    const referrer = new URL(String(data?.r ?? ''));
    if (referrer.host !== url.host) host = referrer.host.replace(/^www\./, '').slice(0, 80);
  } catch { /* direct visit */ }

  const sql = await db();
  const day = new Date().toISOString().slice(0, 10);
  const visitor = hmac(`visitor:${day}:${clientAddress}:${agent}`).slice(0, 32);
  await sql`insert into page_views (day, path, views) values (${day}, ${path}, 1) on conflict (day, path) do update set views = page_views.views + 1`;
  await sql`insert into visitors (day, hash) values (${day}, ${visitor}) on conflict do nothing`;
  if (host) await sql`insert into referrers (day, host, views) values (${day}, ${host}, 1) on conflict (day, host) do update set views = referrers.views + 1`;
  // Visitor hashes are only needed for daily counts; drop them after 90 days.
  if (Math.random() < 0.01) await sql`delete from visitors where day < current_date - 90`;
  return done();
};
