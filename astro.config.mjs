// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // ⚠️ À MODIFIER lors du déploiement : mets l'URL finale de ton site.
  // Sert au sitemap, aux balises canoniques et au SEO.
  site: 'https://exemple-nom-marque.com',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap(), mdx()]
});