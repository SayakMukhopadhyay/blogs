import { llms, loader } from 'fumadocs-core/source';
import { toFumadocsSource } from 'fumadocs-mdx/runtime/server';
import { blog, pages } from '@/.source/server';
import { blogRoute, getPageMarkdownUrl } from './shared';

export const blogSource = loader({
  baseUrl: blogRoute,
  source: toFumadocsSource(blog, []),
});

export const pageSource = loader({
  baseUrl: blogRoute,
  source: toFumadocsSource(pages, []),
});

export const blogLlms = llms(blogSource, {
  renderUrl: (node, { lang }) => {
    const page = blogSource.getNodePage(node, lang);

    return page ? getPageMarkdownUrl(page).url : node.url;
  },

  renderPage: async (page) => {
    return `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`;
  },
});

export type BlogSource = typeof blogSource;
