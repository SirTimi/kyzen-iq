import { defineMiddleware } from 'astro:middleware';
import { adminConfigured, isAdmin } from './lib/auth';
import { dbConfigured } from './lib/db';

export const onRequest = defineMiddleware(async (context, next) => {
  if (context.isPrerendered) return next();
  const { pathname } = context.url;
  const method = context.request.method;
  const api = pathname.startsWith('/api/');

  // Only this site's own pages may send forms and other writes.
  if (method !== 'GET' && method !== 'HEAD') {
    const origin = context.request.headers.get('origin');
    let sameSite = false;
    try { sameSite = Boolean(origin) && new URL(origin!).host === context.url.host; } catch { /* not a URL */ }
    if (!sameSite) return new Response('Cross-site request refused', { status: 403 });
  }

  const adminArea = pathname === '/admin' || pathname.startsWith('/admin/') || pathname.startsWith('/api/admin/');
  if (!adminArea) return next();

  const guard = (response: Response) => {
    response.headers.set('Cache-Control', 'no-store');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  };
  const setupDone = dbConfigured() && adminConfigured();
  const open = pathname === '/admin/setup' || pathname === '/admin/setup/' || (setupDone && (pathname === '/admin/login' || pathname === '/admin/login/'));
  if (open) return guard(await next());
  if (!setupDone) return guard(api ? new Response('Admin is not set up', { status: 503 }) : context.redirect('/admin/setup'));
  if (!isAdmin(context.cookies)) return guard(api ? new Response('Sign in first', { status: 401 }) : context.redirect('/admin/login'));
  return guard(await next());
});
