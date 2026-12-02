import { createGetUrl } from 'fumadocs-core/source';
import { pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';
import { blogRoute } from '@/lib/shared';

export const imageCreditSchema = z.object({
  kind: z.string().optional(),
  creator: z.string(),
  creatorUrl: z.string().optional(),
  provider: z.string().optional(),
  providerUrl: z.string().optional(),
  sourcePageUrl: z.string().optional(),
  originalAssetUrl: z.string().optional(),
  licenseUrl: z.string().optional(),
});

export type BlogImageCredit = z.output<typeof imageCreditSchema>;

export const blogPageSchema = pageSchema.extend({
  draft: z.boolean().optional(),
  /** publish date, posts are sorted by it */
  date: z.iso.date().or(z.date()).optional(),
  /** manually selected homepage feature; at most one per blog */
  featured: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  /** keys of the authors passed to `getPosts()` */
  authors: z.array(z.string()).optional(),
  /** cover image URL */
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  imageCaption: z.string().optional(),
  imageCredit: imageCreditSchema.optional(),
});

export interface BlogAuthor {
  name: string;
  /** role or job title */
  title?: string;
  /** link to profile or website */
  url?: string;
  /** avatar URL */
  image?: string;
  imageCredit?: BlogImageCredit;
  bio?: string;
  location?: string;
}

export interface BlogTag {
  /** as written in the first post using it */
  name: string;
  /** URL segment, see `tagSlug()` */
  slug: string;
  /** URL of the tag page */
  url: string;
}

export interface BlogPost {
  url: string;
  title: string;
  description?: string;
  date?: Date;
  featured: boolean;
  /** cover image URL */
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageCredit?: BlogImageCredit;
  tags: BlogTag[];
  authors: BlogAuthor[];
}

interface BlogPage {
  url: string;
  locale?: string;
  data: z.output<typeof blogPageSchema>;
}

/**
 * URL of blog routes, like `getBlogUrl(['tags'], locale)` for the tags page.
 *
 * With i18n, pass your config to it: `createGetUrl(blogRoute, i18n)`.
 */
const getBlogUrl = createGetUrl(blogRoute);

/** lowercase, whitespace replaced by `-` */
function tagSlug(tag: string): string {
  return tag.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Posts of blog pages, newest first, undated posts on top.
 *
 * @param authors - authors by their keys in frontmatter, unknown keys are shown as names
 */
export function getPosts(pages: BlogPage[], authors: Record<string, BlogAuthor> = {}): BlogPost[] {
  const posts: BlogPost[] = [];

  for (const { url, locale, data } of pages) {
    const post: BlogPost = {
      url,
      title: data.title,
      description: data.description,
      date: data.date === undefined ? undefined : new Date(data.date),
      featured: data.featured ?? false,
      image: data.image,
      imageAlt: data.imageAlt,
      imageCaption: data.imageCaption,
      imageCredit: data.imageCredit,
      tags: [],
      authors: [],
    };

    for (const name of data.tags ?? []) {
      const slug = tagSlug(name);
      post.tags.push({ name, slug, url: getBlogUrl(['tags', slug], locale) });
    }
    for (const id of data.authors ?? []) {
      post.authors.push(authors[id] ?? { name: id });
    }
    posts.push(post);
  }

  const now = Date.now();
  return posts.sort((a, b) => {
    return (b.date?.getTime() ?? now) - (a.date?.getTime() ?? now);
  });
}

/** The manually selected homepage post, with one selection allowed per blog. */
export function getFeaturedPost(posts: BlogPost[]): BlogPost | undefined {
  const featured = posts.filter((post) => {
    return post.featured;
  });
  if (featured.length > 1) {
    throw new Error(
      `More than one featured post: ${featured
        .map((post) => {
          return post.url;
        })
        .join(', ')}. Only one post per blog may use featured: true.`,
    );
  }
  return featured[0];
}

/** the post of `url`, and the posts published right after (`newer`) and before (`older`) it */
export function findPost(
  posts: BlogPost[],
  url: string,
): { post: BlogPost; newer?: BlogPost; older?: BlogPost } | undefined {
  const index = posts.findIndex((post) => {
    return post.url === url;
  });
  const post = posts[index];
  if (!post) {
    return;
  }

  return { post, newer: posts[index - 1], older: posts[index + 1] };
}

/** tags of posts with their number of posts, most used first */
export function getTags(posts: BlogPost[]): (BlogTag & { count: number })[] {
  const tags = new Map<string, BlogTag & { count: number }>();

  for (const post of posts) {
    for (const tag of post.tags) {
      const info = tags.get(tag.slug);
      if (info) {
        info.count++;
      } else {
        tags.set(tag.slug, { ...tag, count: 1 });
      }
    }
  }

  return Array.from(tags.values()).sort((a, b) => {
    return b.count - a.count;
  });
}

/** a tag and its posts, `undefined` when no post has it */
export function getTagPosts(posts: BlogPost[], slug: string) {
  const key = decode(slug);
  let tag: BlogTag | undefined;
  const tagged: BlogPost[] = [];

  for (const post of posts) {
    const match = post.tags.find((item) => {
      return item.slug === key;
    });
    if (!match) {
      continue;
    }

    tag ??= match;
    tagged.push(post);
  }

  if (tag) {
    return { tag, posts: tagged };
  }
}

/** routers may pass the slug URI encoded */
function decode(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}
