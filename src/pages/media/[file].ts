// Serves pictures uploaded in the admin. File names are random and never reused,
// so browsers and Vercel's network may keep them for a year.
import type { APIRoute } from 'astro';
import { db, dbConfigured } from '../../lib/db';
export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const match = /^([a-f0-9]{20})\.(jpg|png|webp|gif)$/.exec(params.file ?? '');
  if (!match || !dbConfigured()) return new Response('Not found', { status: 404 });
  const sql = await db();
  const [row] = await sql`select mime, bytes from media where id = ${match[1]}`;
  if (!row) return new Response('Not found', { status: 404 });
  return new Response(row.bytes, {
    headers: {
      'Content-Type': row.mime,
      'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
