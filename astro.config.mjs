import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Most pages are built ahead of time. Pages that read the database (admin,
// article pages, Home and Intelligence lists, form endpoints) opt out with
// `export const prerender = false` and run on Vercel on request.

// Hosts this site answers on. Astro only trusts the address a request names
// if it is listed here; anything else is treated as a cross-site request and
// form posts are refused. Vercel supplies its own addresses at build time,
// including a custom domain once one is set as the production domain.
const hosts = [
  'kyzen-iq.vercel.app',
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_URL,
].filter(Boolean);

export default defineConfig({
  // The address used in link previews. Follows the production domain on its
  // own, so a custom domain needs no edit here, only a fresh deploy.
  site: `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'kyzen-iq.vercel.app'}`,
  security: {
    checkOrigin: true,
    allowedDomains: [...new Set(hosts)].map((hostname) => ({ hostname, protocol: 'https' })),
  },
  adapter: vercel({
    // Resize pictures with Vercel's image service instead of at build time,
    // so pages rendered on request get resized pictures too.
    imageService: true,
    imagesConfig: { sizes: [300, 400, 600, 640, 700, 940, 1024, 1054, 2048], formats: ['image/webp'] },
  }),
});
