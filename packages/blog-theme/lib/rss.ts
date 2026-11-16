import { Feed } from 'feed';
import { getPosts, type BlogAuthor } from './blog';
import { writingLicenseUrl } from './licenses';
import { renderRSSContent } from './rss-content';
import type { BlogSite } from './site';
import type { BlogSource } from './source';

export async function getRSS(blogSource: BlogSource, blogAuthors: Record<string, BlogAuthor>, blogSite: BlogSite) {
  const feed = new Feed({
    title: blogSite.name,
    description: blogSite.description,
    id: blogSite.url,
    link: blogSite.url,
    language: 'en',
    image: new URL(blogSite.logo, blogSite.url).href,
    favicon: new URL('/images/site/favicon.png', blogSite.url).href,
    copyright: `Writing licensed under CC BY-NC-ND 4.0 (${writingLicenseUrl}).`,
    feedLinks: {
      rss: new URL('/rss.xml', blogSite.url).href,
    },
  });

  const generatedAt = new Date();
  const pages = blogSource.getPages();
  const pagesByUrl = new Map(pages.map((page) => [page.url, page]));
  for (const post of getPosts(pages, blogAuthors)) {
    const url = new URL(post.url, blogSite.url).href;
    const page = pagesByUrl.get(post.url)!;
    feed.addItem({
      id: url,
      title: post.title,
      description: post.description,
      content: await renderRSSContent(await page.data.getText('processed'), url),
      link: url,
      date: post.date ?? generatedAt,
      category: post.tags.map(({ name }) => ({ name })),
      // RSS author requires an email; the site's authors provide names instead.
      extensions: post.authors.length
        ? [
            {
              name: 'dc:creator',
              objects: {
                _attributes: { 'xmlns:dc': 'http://purl.org/dc/elements/1.1/' },
                _text: post.authors.map(({ name }) => name).join(', '),
              },
            },
          ]
        : [],
    });
  }

  return feed.rss2();
}
