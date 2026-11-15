import Image from 'next/image';
import type { BlogPost } from '../../lib/blog';

export function ArticleCover({ post }: { post: BlogPost }) {
  if (!post.image) return null;
  return (
    <>
      <figure className="reading-stage">
        <Image src={post.image} alt={post.imageAlt ?? ''} fill sizes="100vw" preload />
        <div className="reading-shade" />
      </figure>
      <div className="reading-spacer" aria-hidden="true" />
    </>
  );
}
