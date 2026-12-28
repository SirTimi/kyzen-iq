// Articles stored in the database and edited in /admin.
import { marked } from 'marked';
import { db } from './db';

export const CATEGORIES = ['Briefs', 'Protocols', 'Perspectives', 'Field Notes'] as const;

export interface ArticleRow {
  id: number; slug: string; title: string; summary: string; category: string; body: string;
  image: string | null; featured: boolean; published: boolean; date: Date; updated_at: Date;
}

// Slugs that would collide with pages that already exist under /intelligence/.
const RESERVED = new Set(['index', 'what-happens-when-intelligence-becomes-a-commodity']);

export function slugify(text: string): string {
  const slug = text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
  return RESERVED.has(slug) || !slug ? `${slug || 'article'}-1` : slug;
}

export const renderMarkdown = (body: string) => marked.parse(body, { async: false, gfm: true }) as string;

export async function listArticles(): Promise<ArticleRow[]> {
  const sql = await db();
  return sql<ArticleRow[]>`select * from articles order by date desc, id desc`;
}

export async function listPublished(): Promise<ArticleRow[]> {
  const sql = await db();
  return sql<ArticleRow[]>`select * from articles where published order by date desc, id desc`;
}

export async function getArticle(id: number): Promise<ArticleRow | undefined> {
  const sql = await db();
  const [row] = await sql<ArticleRow[]>`select * from articles where id = ${id}`;
  return row;
}

export async function getArticleBySlug(slug: string): Promise<ArticleRow | undefined> {
  const sql = await db();
  const [row] = await sql<ArticleRow[]>`select * from articles where slug = ${slug}`;
  return row;
}

export interface ArticleInput {
  title: string; slug: string; summary: string; category: string; body: string;
  image: string | null; featured: boolean; published: boolean; date: string;
}

/** Reads and checks the article form. Returns the cleaned values or a message. */
export function readArticleForm(form: FormData): { input: ArticleInput } | { error: string } {
  const text = (name: string) => String(form.get(name) ?? '').trim();
  const title = text('title');
  if (!title) return { error: 'Give the article a title.' };
  const category = text('category');
  if (!CATEGORIES.includes(category as (typeof CATEGORIES)[number])) return { error: 'Choose a type.' };
  const date = text('date');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return { error: 'Enter a valid date.' };
  const image = text('image');
  if (image && !/^\/media\/[a-z0-9]+\.(jpg|png|webp|gif)$/.test(image)) return { error: 'The picture must be one uploaded here.' };
  return {
    input: {
      title, category, date,
      slug: slugify(text('slug') || title),
      summary: text('summary'),
      body: String(form.get('body') ?? ''),
      image: image || null,
      featured: form.get('featured') === 'on',
      published: false,
    },
  };
}

/** Saves an article. Returns its id, or a message when the web address is taken. */
export async function saveArticle(id: number | null, a: ArticleInput): Promise<{ id: number } | { error: string }> {
  const sql = await db();
  try {
    return await sql.begin(async (tx) => {
      if (a.featured) await tx`update articles set featured = false where featured`;
      const [row] = id
        ? await tx`update articles set slug = ${a.slug}, title = ${a.title}, summary = ${a.summary}, category = ${a.category},
            body = ${a.body}, image = ${a.image}, featured = ${a.featured}, published = ${a.published}, date = ${a.date}, updated_at = now()
            where id = ${id} returning id`
        : await tx`insert into articles (slug, title, summary, category, body, image, featured, published, date)
            values (${a.slug}, ${a.title}, ${a.summary}, ${a.category}, ${a.body}, ${a.image}, ${a.featured}, ${a.published}, ${a.date}) returning id`;
      if (!row) return { error: 'This article no longer exists.' };
      return { id: row.id as number };
    });
  } catch (error: any) {
    if (error?.code === '23505') return { error: 'Another article already uses that web address. Change it and save again.' };
    throw error;
  }
}

export async function deleteArticle(id: number) {
  const sql = await db();
  await sql`delete from articles where id = ${id}`;
}
