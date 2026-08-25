// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

/**
 * Build the common static-site configuration while keeping the canonical
 * production domain explicit in each application.
 *
 * @param {string} site
 */
export function defineBlogConfig(site) {
  return defineConfig({
    site,
    trailingSlash: 'always',
    integrations: [mdx(), sitemap()],
    fonts: [
      {
        provider: fontProviders.local(),
        name: 'Atkinson',
        cssVariable: '--font-atkinson',
        fallbacks: ['sans-serif'],
        options: {
          variants: [
            {
              src: ['./src/assets/fonts/atkinson-regular.woff'],
              weight: 400,
              style: 'normal',
              display: 'swap',
            },
            {
              src: ['./src/assets/fonts/atkinson-bold.woff'],
              weight: 700,
              style: 'normal',
              display: 'swap',
            },
          ],
        },
      },
    ],
    markdown: {
      shikiConfig: {
        theme: 'github-dark',
        langAlias: { configuration: 'text' },
        wrap: true,
      },
    },
  });
}
