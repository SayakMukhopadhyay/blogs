import { llms, loader } from 'fumadocs-core/source';
import { remarkDirectiveAdmonition } from 'fumadocs-core/mdx-plugins/remark-directive-admonition';
import { defineCollections, defineConfig } from 'fumadocs-mdx/config';
import { toFumadocsSource } from 'fumadocs-mdx/runtime/server';
import remarkDirective from 'remark-directive';
import { blogPageSchema, type BlogPageData } from '@sayakm/blog-theme/blog';
import { customPageSchema, type CustomPageData } from '@sayakm/blog-theme/page';
import { getBlogMarkdownUrl } from '@sayakm/blog-theme/shared';
import { rehypeImageCaptions } from '@sayakm/blog-theme/rehype-image-captions';

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkDirective, remarkDirectiveAdmonition],
    rehypePlugins: [rehypeImageCaptions],
  },
});

export const blog = defineCollections({
  type: 'doc',
  dir: 'content/blog',
  schema: blogPageSchema,
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

export const pages = defineCollections({
  type: 'doc',
  dir: 'content/pages',
  schema: customPageSchema,
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

export function createContentSources(posts: BlogPageData[], customPages: CustomPageData[] = []) {
  const blogSource = loader({ baseUrl: '/', source: toFumadocsSource(posts, []) });
  const pageSource = loader({ baseUrl: '/', source: toFumadocsSource(customPages, []) });
  const blogLlms = llms(blogSource, {
    renderUrl: (node, { lang }) => {
      const page = blogSource.getNodePage(node, lang);
      return page ? getBlogMarkdownUrl(page).url : node.url;
    },
    renderPage: async (page) => `# ${page.data.title} (${page.url})

    ${await page.data.getText('processed')}`,
  });
  return { blogSource, blogLlms, pageSource };
}

export type BlogSource = ReturnType<typeof createContentSources>['blogSource'];
export type BlogLlms = ReturnType<typeof createContentSources>['blogLlms'];
export type CustomPageSource = ReturnType<typeof createContentSources>['pageSource'];
