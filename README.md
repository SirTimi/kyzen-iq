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
| `src/content/articles/` | Real articles, one folder each, written in the admin editor |
| `public/admin/articles/` | The article editor and its settings (`config.yml`) |
| `src/assets/images/` | Every picture on the site |
| `src/assets/brand/` | Logo for light and dark backgrounds; `public/favicon.png` is the tab icon |

## Admin

Open `/admin/` on the live site.

- **Articles.** The editor is [Sveltia CMS](https://sveltiacms.app/). Choose **Sign In Using Access Token** and follow its link to create a GitHub token for this repository. Only accounts that can push to the repository can save. Saving commits to `main`, and Vercel rebuilds the site. An article is hidden while **Draft** is on; because the repository is public, a draft file can still be read on GitHub.
- **Insights.** Visitor numbers come from Vercel Web Analytics. Enable it once in the Vercel dashboard (project, then Analytics, then Enable). Counting starts from the next deployment.

Once one article is published, the placeholder cards on Home and Intelligence are replaced by real articles. The sample brief page stays until its file is deleted.

## Before launch

- **Pictures are stand-ins** cropped from the design mockups, so they are low resolution. Replace any file in `src/assets/images/` with a real photo of the same name and it is picked up everywhere.
- **Article content is placeholder.** The cards, dates, the sample brief and its "source links" come from the mockups, not from published work. Swap them in `src/data/placeholder-content.ts` and `src/pages/intelligence/`.
- **Forms are not connected.** Set `SUBSCRIBE_ENDPOINT` and `CONTACT_ENDPOINT` in `src/data/site.ts`. Until then, submitting shows "This form is not connected yet."
- KyzenOS and Execution Toolkit are shown as concepts, not products.
