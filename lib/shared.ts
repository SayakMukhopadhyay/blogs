import { createGetUrl } from 'fumadocs-core/source';

export const blogRoute = '/';
export const draftsRoute = '/drafts';
export const blogImageRoute = '/og/blog';
export const blogsContentRoute = '/llms.mdx/blog';
export const blogImageSize = { width: 1200, height: 630 };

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

const getImageUrl = createGetUrl(blogImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.jpg'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
