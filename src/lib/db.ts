// Postgres connection and tables. The connection string comes from the
// environment (Vercel sets DATABASE_URL when a Postgres database is attached).
import postgres from 'postgres';

const url = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || '';

export const dbConfigured = () => Boolean(url());

let client: postgres.Sql | undefined;
let ready: Promise<void> | undefined;

const schema = `
create table if not exists articles (
  id serial primary key,
  slug text not null unique,
  title text not null,
  summary text not null default '',
  category text not null default 'Briefs',
  body text not null default '',
  image text,
  featured boolean not null default false,
  published boolean not null default false,
  date date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists media (
  id text primary key,
  mime text not null,
  bytes bytea not null,
  created_at timestamptz not null default now()
);
create table if not exists messages (
  id serial primary key,
  name text not null,
  email text not null,
  enquiry text not null default '',
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists subscribers (
  id serial primary key,
  email text not null unique,
  source text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists page_views (
  day date not null,
  path text not null,
  views integer not null default 0,
  primary key (day, path)
);
create table if not exists visitors (
  day date not null,
  hash text not null,
  primary key (day, hash)
);
create table if not exists referrers (
  day date not null,
  host text not null,
  views integer not null default 0,
  primary key (day, host)
);
create table if not exists rate_limits (
  key text not null,
  bucket bigint not null,
  count integer not null default 0,
  primary key (key, bucket)
);
`;

/** Returns the SQL client, creating the tables on first use. */
export async function db(): Promise<postgres.Sql> {
  if (!dbConfigured()) throw new Error('No database is configured');
  client ??= postgres(url(), { max: 1, idle_timeout: 20, connect_timeout: 10, prepare: false, onnotice: () => {} });
  ready ??= client.unsafe(schema).then(() => undefined).catch((error) => {
    ready = undefined;
    throw error;
  });
  await ready;
  return client;
}

/**
 * Counts one event against a limit. Returns false once `limit` events have
 * been seen for `key` inside the current window.
 */
export async function rateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const sql = await db();
  const bucket = Math.floor(Date.now() / 1000 / windowSeconds);
  const [row] = await sql`
    insert into rate_limits (key, bucket, count) values (${key}, ${bucket}, 1)
    on conflict (key, bucket) do update set count = rate_limits.count + 1
    returning count`;
  if (Math.random() < 0.02) await sql`delete from rate_limits where bucket < ${bucket - 1} and key = ${key}`;
  return row.count <= limit;
}
