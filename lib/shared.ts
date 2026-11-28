import { createGetUrl } from 'fumadocs-core/source';

export const blogRoute = '/';
export const blogsContentRoute = '/llms.mdx/blog';

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: 'SayakMukhopadhyay',
  repo: 'blogs',
  branch: 'main',
};

const getContentUrl = createGetUrl(blogsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}
