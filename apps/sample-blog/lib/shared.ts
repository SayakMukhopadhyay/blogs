import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Sample Blog';
export const blogsContentRoute = '/llms.mdx/blog';

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: 'SayakMukhopadhyay',
  repo: 'blogs',
  branch: 'main',
};

const getMarkdownUrl = createGetUrl(blogsContentRoute);

export function getBlogMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getMarkdownUrl(segments, page.locale) };
}
