import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Most pages are built ahead of time. Pages that read the database (admin,
// article pages, Home and Intelligence lists, form endpoints) opt out with
// `export const prerender = false` and run on Vercel on request.
export default defineConfig({
  adapter: vercel({
    // Resize pictures with Vercel's image service instead of at build time,
    // so pages rendered on request get resized pictures too.
    imageService: true,
    imagesConfig: { sizes: [300, 400, 600, 640, 700, 940, 1024, 1054, 2048], formats: ['image/webp'] },
  }),
});
