// src: astro.config.mjs
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://shehzanwar.github.io',
  base: '/',
  // GitHub Pages redirects /about to /about/, so link straight to the slash form
  trailingSlash: 'always',
  // Links on screen load ahead, so touch gets instant pages too (skipped on slow or data-saving connections)
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  output: 'static',
  integrations: [
    mdx(),
    sitemap(),
    icon({
      include: {
        lucide: ['*'],
      },
      iconDir: 'src/icons',
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    define: {
      'import.meta.env.BUILD_DATE': JSON.stringify(new Date().toISOString()),
    },
  },
});
