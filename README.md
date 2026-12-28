# KyzenIQ website

Six pages built with [Astro](https://astro.build): Home, Intelligence, a sample brief, Products, About and Contact.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

Needs Node 18.20+ (20 or 22 recommended).

## Where things live

| Path | What |
| --- | --- |
| `src/pages/` | One file per page |
| `src/layouts/Base.astro` | Shared shell: fonts, header, footer |
| `src/components/` | Header, Footer, Signup form, ArticleCard |
| `src/styles/global.css` | Brand tokens (colours, fonts) and shared styles |
| `src/data/site.ts` | Navigation, tagline, form endpoints |
| `src/data/placeholder-content.ts` | Placeholder article cards, shown only until a real article is published |
| `src/pages/admin/`, `src/pages/api/` | The admin area and the form, upload and visit-count endpoints |
| `src/lib/` | Database, sign-in and article storage |
| `src/assets/images/` | Every picture on the site |
| `src/assets/brand/` | Logo for light and dark backgrounds; `public/favicon.png` is the tab icon |

## Admin

Open `/admin/` on the live site and sign in with the admin password.

- **Overview.** Visitors and page views counted by this site itself (no cookies), most viewed pages, and where visitors came from.
- **Articles.** Write, add pictures, save drafts, publish, unpublish and delete. Published articles replace the placeholder cards on Home and Intelligence.
- **Messages.** Everything sent through the Contact page.
- **Subscribers.** Addresses from the Subscribe forms, with a CSV download.

### One-time setup in Vercel

1. **Database.** Project, then Storage, then Create Database, then Neon (Postgres). Connect it to the project. Vercel adds `DATABASE_URL` itself. Tables are created on first use.
2. **Password.** Project, then Settings, then Environment Variables. Add `ADMIN_PASSWORD` with at least 12 characters. Never put it in this repository.
3. **Redeploy** so the site picks both up.

Until both are set, `/admin/` shows these steps, the public forms answer "not connected yet", and the site shows its placeholders.

### How it works

- `astro.config.mjs` uses the Vercel adapter. Most pages are still built ahead of time; pages marked `prerender = false` run on request.
- `src/lib/db.ts` holds the tables, `src/lib/auth.ts` the sign-in, `src/middleware.ts` the guard for `/admin` and `/api/admin`.
- Articles, uploaded pictures, messages, signups and visit counts all live in the database, not in this repository.
- To run locally: `DATABASE_URL=postgres://... ADMIN_PASSWORD=... npm run dev`.
- The earlier file-based editor (Sveltia CMS) is still at `/admin/articles/index.html` and articles it saved under `src/content/articles/` still show. It can be removed once the new admin is in use.

## Before launch

- **Pictures are stand-ins** cropped from the design mockups, so they are low resolution. Replace any file in `src/assets/images/` with a real photo of the same name and it is picked up everywhere.
- **Article content is placeholder.** The cards, dates, the sample brief and its "source links" come from the mockups, not from published work. Swap them in `src/data/placeholder-content.ts` and `src/pages/intelligence/`.
- **Signups are only collected.** Nothing emails subscribers yet, and there is no privacy notice explaining what is stored.
- KyzenOS and Execution Toolkit are shown as concepts, not products.
