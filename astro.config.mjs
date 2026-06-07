import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://adam91holt.github.io/web.fde',
  base: '/web.fde',
  integrations: [sitemap({
    filter: (page) => !page.includes('/404'),
    changefreq: 'weekly',
    priority: 0.7,
  })],
  trailingSlash: 'never',
  compressHTML: true,
});
