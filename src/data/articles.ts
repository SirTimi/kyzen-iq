import { getCollection } from 'astro:content';
import { dbConfigured } from '../lib/db';
import { listPublished } from '../lib/articles';

export const articleHref = (slug: string) => `/intelligence/${slug}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

export interface PublicArticle {
  slug: string; title: string; summary: string; category: string; date: Date; featured: boolean;
  /** An uploaded picture's address, or a picture file from the repository. */
  image?: string | ImageMetadata;
}

/**
 * Published articles, newest first: those written in /admin (database) and
 * any saved as files by the earlier editor (src/content/articles).
 * If the database cannot be reached, the file articles are still returned.
 */
export async function getPublishedArticles(): Promise<PublicArticle[]> {
  const files = (await getCollection('articles', ({ data }) => !data.draft)).map((a) => ({ slug: a.id, ...a.data }));
  let stored: PublicArticle[] = [];
  if (dbConfigured()) {
    try {
      stored = (await listPublished()).map((a) => ({ ...a, image: a.image ?? undefined }));
    } catch (error) {
      console.error('Could not load articles from the database', error);
    }
  }
  return [...stored, ...files].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

/** Lets Vercel's network keep a page for a minute, so most visits skip the database. */
export const PAGE_CACHE = 'public, max-age=0, s-maxage=60, stale-while-revalidate=600';
