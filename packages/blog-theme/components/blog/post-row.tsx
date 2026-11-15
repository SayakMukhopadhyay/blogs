import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '../../lib/blog';
import { BlogDate } from './index';

export function PostRow({ post, index, hidden }: { post: BlogPost; index: number; hidden?: boolean }) {
  return (
    <article className="post-row" hidden={hidden} id={`entry-${post.url.replaceAll('/', '')}`}>
      {post.image && (
        <Link href={post.url} className="post-image" aria-label={`Read ${post.title}`} tabIndex={-1}>
          <Image
            src={post.image}
            alt={post.imageAlt ?? ''}
            fill
            sizes="(max-width: 600px) 100vw, (min-width: 1712px) 800px, 50vw"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </Link>
      )}
      <div className="post-copy">
        <div className="post-kicker">
          <p className="eyebrow">{index === 0 ? 'Latest entry' : (post.tags[0]?.name ?? 'From the notebook')}</p>
          <span>{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3>
          <Link href={post.url}>{post.title}</Link>
        </h3>
        {post.description && <p>{post.description}</p>}
        <div className="post-meta">
          {post.date && <BlogDate date={post.date} />}
          {post.authors.map((author) => (
            <span key={author.name}>{author.name}</span>
          ))}
        </div>
        <Link href={post.url} className="read-link">
          Read the entry <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
