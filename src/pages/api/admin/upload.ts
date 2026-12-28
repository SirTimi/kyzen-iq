// Picture upload for the article editor. Signed-in admin only (see middleware).
import type { APIRoute } from 'astro';
import { randomBytes } from 'node:crypto';
import { db } from '../../../lib/db';
export const prerender = false;

const MAX_BYTES = 4 * 1024 * 1024;

/** Tells the picture type from the file's first bytes, not from its name. */
function sniff(b: Uint8Array): { ext: string; mime: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: 'jpg', mime: 'image/jpeg' };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: 'png', mime: 'image/png' };
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return { ext: 'gif', mime: 'image/gif' };
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return { ext: 'webp', mime: 'image/webp' };
  return null;
}

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) return json({ error: 'No picture was sent.' }, 400);
  if (file.size > MAX_BYTES) return json({ error: 'That picture is larger than 4 MB.' }, 413);
  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = sniff(bytes);
  if (!type) return json({ error: 'Use a JPEG, PNG, WebP or GIF picture.' }, 415);
  const id = randomBytes(10).toString('hex');
  const sql = await db();
  await sql`insert into media (id, mime, bytes) values (${id}, ${type.mime}, ${Buffer.from(bytes)})`;
  return json({ url: `/media/${id}.${type.ext}` });
};
