// @ts-check
import { defineConfig } from 'astro/config';

// SITE et BASE_PATH sont fournis par le workflow GitHub Pages (voir .github/workflows/deploy.yml).
// En local, le site est servi à la racine.
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
});
