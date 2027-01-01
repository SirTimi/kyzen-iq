import { dbConfigured } from '../lib/db';
import { listPublished } from '../lib/articles';

export const articleHref = (slug: string) => `/intelligence/${slug}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

export interface PublicArticle {
  slug: string; title: string; summary: string; category: string; date: Date; featured: boolean;
  /** An uploaded picture's address. */
  image?: string;
}

/**
 * Published articles written in /admin, newest first. Returns an empty list
 * when there is no database or it cannot be reached, so pages show their
 * "nothing published yet" state instead of failing.
 */
export async function getPublishedArticles(): Promise<PublicArticle[]> {
  if (!dbConfigured()) return [];
  try {
    return (await listPublished()).map((a) => ({ ...a, image: a.image ?? undefined }));
  } catch (error) {
    console.error('Could not load articles from the database', error);
    return [];
  }
}

/** Lets Vercel's network keep a page for a minute, so most visits skip the database. */
export const PAGE_CACHE = 'public, max-age=0, s-maxage=60, stale-while-revalidate=600';
