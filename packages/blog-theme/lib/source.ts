import { llms, loader } from 'fumadocs-core/source';
import { defineCollections } from 'fumadocs-mdx/config';
import { toFumadocsSource, type DocCollectionEntry } from 'fumadocs-mdx/runtime/server';
import type { z } from 'zod';
import { blogPageSchema } from '@sayakm/blog-theme/blog';
import { getBlogMarkdownUrl } from '@sayakm/blog-theme/shared';

export const blog = defineCollections({
  type: 'doc',
  dir: 'content/blog',
  schema: blogPageSchema,
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

type PageData = DocCollectionEntry<string, z.output<typeof blogPageSchema>>;

export function createContentSources(posts: PageData[]) {
  const blogSource = loader({ baseUrl: '/', source: toFumadocsSource(posts, []) });
  const blogLlms = llms(blogSource, {
    renderUrl: (node, { lang }) => {
      const page = blogSource.getNodePage(node, lang);
      return page ? getBlogMarkdownUrl(page).url : node.url;
    },
    renderPage: async (page) => `# ${page.data.title} (${page.url})

    ${await page.data.getText('processed')}`,
  });
  return { blogSource, blogLlms };
}

export type BlogSource = ReturnType<typeof createContentSources>['blogSource'];
export type BlogLlms = ReturnType<typeof createContentSources>['blogLlms'];
