import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { frontmatter } from 'fumadocs-core/content/md/frontmatter';
import { remarkDirectiveAdmonition } from 'fumadocs-core/mdx-plugins/remark-directive-admonition';
import { defineCollections, defineConfig } from 'fumadocs-mdx/config';
import remarkDirective from 'remark-directive';
import { escapePath, globSync } from 'tinyglobby';
import { blogPageSchema } from '@/lib/blog';
import { customPageSchema } from '@/lib/page';
import { siteId } from '@/lib/profiles';
import { rehypeImageCaptions } from '@/lib/rehype-image-captions';

const contentDir = 'content/' + siteId();
const blogDir = contentDir + '/blog';
const pageDir = contentDir + '/pages';
const postprocess = { includeProcessedMarkdown: true };

function publishedFiles(dir: string) {
  if (process.env.NODE_ENV === 'development') {
    return undefined;
  }

  return globSync('**/*.{md,mdx}', { cwd: dir })
    .filter((file) => {
      const data = frontmatter(readFileSync(join(dir, file), 'utf8')).data as { draft?: unknown } | null;
      return data?.draft !== true;
    })
    .map(escapePath);
}

export const blog = defineCollections({
  type: 'doc',
  dir: blogDir,
  files: publishedFiles(blogDir),
  schema: blogPageSchema,
  postprocess,
});

export const pages = defineCollections({
  type: 'doc',
  dir: pageDir,
  files: publishedFiles(pageDir),
  schema: customPageSchema,
  postprocess,
});

export default defineConfig({
  mdxOptions: {
    remarkImageOptions: { publicDir: join(process.cwd(), contentDir, 'public') },
    remarkPlugins: [remarkDirective, remarkDirectiveAdmonition],
    rehypePlugins: [rehypeImageCaptions],
  },
});
