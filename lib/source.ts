import { llms, loader } from 'fumadocs-core/source';
import { toFumadocsSource } from 'fumadocs-mdx/runtime/server';
import { blog, pages } from '@/.source/server';
import { blogRoute, getPageMarkdownUrl } from '@/lib/shared';

export const blogSource = loader({
  baseUrl: blogRoute,
  source: toFumadocsSource(
    blog.filter((post) => {
      return post.draft !== true;
    }),
    [],
  ),
  plugins: [],
});

export const pageSource = loader({
  baseUrl: blogRoute,
  source: toFumadocsSource(
    pages.filter((page) => {
      return page.draft !== true;
    }),
    [],
  ),
  plugins: [],
});

export const previewSources =
  process.env.NODE_ENV === 'development'
    ? {
        blog: loader({ baseUrl: blogRoute, source: toFumadocsSource(blog, []) }),
        pages: loader({ baseUrl: blogRoute, source: toFumadocsSource(pages, []) }),
      }
    : undefined;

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
