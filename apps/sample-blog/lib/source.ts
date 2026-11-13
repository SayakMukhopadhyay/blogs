import { llms, loader } from 'fumadocs-core/source';
import { defineCollections } from 'fumadocs-mdx/macro';
import { type BlogAuthor, blogPageSchema } from './blog';
import { getBlogMarkdownUrl } from './shared';

const blog = defineCollections({
  type: 'doc',
  dir: 'content/blog',
  schema: blogPageSchema,
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

export const blogSource = loader({
  baseUrl: '/',
  source: blog.toFumadocsSource(),
});

export const blogAuthors: Record<string, BlogAuthor> = {
  sayak: {
    name: 'Sayak Mukhopadhyay',
    title: 'Author',
    url: 'https://sayakm.me',
    image: 'https://avatars.githubusercontent.com/u/13748882',
  },
};

export const blogLlms = llms(blogSource, {
  renderUrl: (node, { lang }) => {
    const page = blogSource.getNodePage(node, lang);
    return page ? getBlogMarkdownUrl(page).url : node.url;
  },
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
