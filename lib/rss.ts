import { Feed } from 'feed';
import { getPosts } from '@/lib/blog';
import { writingLicenseUrl } from '@/lib/licenses';
import { renderRSSContent } from '@/lib/rss-content';
import { blogAuthors, blogSite } from '@/lib/site';
import { blogSource } from '@/lib/source';

export async function getRSS() {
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
  const pagesByUrl = new Map(
    pages.map((page) => {
      return [page.url, page];
    }),
  );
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
      category: post.tags.map(({ name }) => {
        return { name };
      }),
      // RSS author requires an email; the site's authors provide names instead.
      extensions: post.authors.length
        ? [
            {
              name: 'dc:creator',
              objects: {
                _attributes: { 'xmlns:dc': 'http://purl.org/dc/elements/1.1/' },
                _text: post.authors
                  .map(({ name }) => {
                    return name;
                  })
                  .join(', '),
              },
            },
          ]
        : [],
    });
  }

  return feed.rss2();
}
