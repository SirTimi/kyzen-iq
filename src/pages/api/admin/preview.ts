// Turns the editor's Markdown into HTML for the preview pane.
import type { APIRoute } from 'astro';
import { renderMarkdown } from '../../../lib/articles';
export const prerender = false;

export const POST: APIRoute = async ({ request }) =>
  new Response(renderMarkdown(await request.text()), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
