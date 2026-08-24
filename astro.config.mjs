// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://garudkarmadei.blog', output: 'static', trailingSlash: 'always', integrations: [sitemap({ filter: (page) => page !== 'https://garudkarmadei.blog/404.html' })],
  build: { format: 'directory' },
  markdown: { shikiConfig: { theme: 'github-dark', langAlias: { configuration: 'text' }, wrap: true } },
});
