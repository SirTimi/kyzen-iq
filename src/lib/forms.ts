// Shared helpers for the public form endpoints.
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Answers a form post: JSON for the site's own script, plain text otherwise. */
export function reply(request: Request, ok: boolean, message: string, status = ok ? 200 : 400): Response {
  if (request.headers.get('accept')?.includes('application/json')) {
    return new Response(JSON.stringify({ ok, message }), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
  return new Response(message, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
}
