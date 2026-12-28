// Signed-in admin only (see middleware).
import type { APIRoute } from 'astro';
import { db } from '../../lib/db';
export const prerender = false;

// Quotes a value, and defuses values a spreadsheet would run as a formula.
const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`;

export const GET: APIRoute = async () => {
  const sql = await db();
  const rows = await sql`select email, created_at, source from subscribers order by created_at`;
  const csv = ['email,signed_up,from_page', ...rows.map((r) => [r.email, r.created_at.toISOString(), r.source].map(cell).join(','))].join('\r\n');
  return new Response(csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="kyzeniq-subscribers.csv"' } });
};
