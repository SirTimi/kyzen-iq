import type { APIRoute } from 'astro';
import { signOut } from '../../lib/auth';
export const prerender = false;

export const POST: APIRoute = ({ cookies, redirect }) => {
  signOut(cookies);
  return redirect('/admin/login');
};
