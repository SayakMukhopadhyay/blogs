import { llms, loader } from 'fumadocs-core/source';
import { toFumadocsSource } from 'fumadocs-mdx/runtime/server';
import { blog, pages } from '@/.source/server';
import { blogRoute, getPageMarkdownUrl } from '@/lib/shared';

export const blogSource = loader({
  baseUrl: blogRoute,
  source: toFumadocsSource(blog, []),
  plugins: [],
});

export const pageSource = loader({
  baseUrl: blogRoute,
  source: toFumadocsSource(pages, []),
  plugins: [],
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
