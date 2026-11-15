import Image from 'next/image';
import Link from 'next/link';
import type { BlogAuthor, BlogImageCredit } from '../../lib/blog';
import type { BlogSite } from '../../lib/site';
import { ImageCredit } from '../image-credit';

export function HomeHero({
  site,
  author,
  coverCredit,
}: {
  site: BlogSite;
  author?: BlogAuthor;
  coverCredit: BlogImageCredit;
}) {
  return (
    <section className="home-hero">
      <div className="home-scenery">
        <Image src={site.cover.src} alt={site.cover.alt} fill sizes="100vw" preload className="site-cover" />
      </div>
      <div className="home-shade" />
      <div className="home-intro content-width">
        <Link href="/" id="hero-brand" className="hero-brand" aria-label={`${site.name} home`}>
          <Image src={site.logo} alt="" width={185} height={185} preload className="hero-logo" />
        </Link>
        <div className="home-voice">
          <p className="eyebrow">The personal blog of {author?.name ?? site.name}</p>
          <h1>
            {site.description}
            <span className="full-stop">.</span>
          </h1>
          {author?.bio && <p>{author.bio}</p>}
          {author?.location && <span className="hero-location">{author.location}</span>}
        </div>
      </div>
      <ImageCredit credit={coverCredit} />
    </section>
  );
}
