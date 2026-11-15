import Image from 'next/image';
import type { BlogPost } from '../../lib/blog';

export function ArticleCover({ post }: { post: BlogPost }) {
  if (!post.image) return null;
  return (
    <>
      <figure className="fixed inset-x-0 top-(--site-header-height) z-0 m-0 h-105 overflow-hidden bg-[#252527] max-md:relative max-md:inset-auto max-md:motion-safe:h-57.5 max-sm:motion-safe:h-53.75 motion-reduce:relative motion-reduce:inset-auto motion-reduce:h-65 print:relative print:inset-auto print:h-45!">
        <Image
          src={post.image}
          alt={post.imageAlt ?? ''}
          fill
          sizes="100vw"
          preload
          className="object-cover object-[center_45%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#12121465,transparent_75%)]" />
      </figure>
      <div className="h-105 max-md:hidden motion-reduce:hidden print:hidden" aria-hidden="true" />
    </>
  );
}
