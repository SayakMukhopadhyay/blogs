import type { Metadata } from 'next';
import { BlogBackLink } from '../components/blog';
import { ImageCredit } from '../components/image-credit';
import { LicenseMark } from '../components/license-mark';
import type { BlogImageCredit } from '../lib/blog';
import { mediaLicenseUrl, writingLicenseUrl } from '../lib/licenses';
import { gitConfig } from '../lib/shared';
import type { BlogSite } from '../lib/site';
import { cn } from '../lib/cn';
import { contentWidth } from '../lib/styles';

export const metadata: Metadata = {
  title: 'Licensing and credits',
  description: 'Licenses and attribution for the writing, photographs, screenshots, and other material on this site.',
};

export default function LicensingPage({ site, coverCredit }: { site: BlogSite; coverCredit: BlogImageCredit }) {
  const repository = `https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}`;

  return (
    <article className={cn(contentWidth, '[--page-width:900px] py-12')}>
      <BlogBackLink href="/" />
      <h1 className="mt-6 mb-4 text-[clamp(32px,5vw,50px)] font-[450] leading-[1.1] tracking-[-0.045em]">
        Licensing and credits
      </h1>
      <p className="mb-9 leading-[1.8] text-fd-muted-foreground">
        How the writing and images on {site.name} may be shared and reused.
      </p>
      <div className="prose max-w-none">
        <p>
          CMDR Garud and Garud Karmadei are publishing pseudonyms of Sayak Mukhopadhyay. Please attribute images using
          the name and website specified beside each image.
        </p>
        <h2>Writing</h2>
        <p>
          Original writing by Sayak Mukhopadhyay, including writing under the CMDR Garud and Garud Karmadei personas, is
          licensed under <LicenseMark href={writingLicenseUrl} /> unless otherwise stated. You may share it with
          attribution for noncommercial purposes, without distributing adaptations.
        </p>
        <h2>Original photographs and screenshots</h2>
        <p>
          Photographs and screenshots captured by the author are licensed under <LicenseMark href={mediaLicenseUrl} />{' '}
          where individually marked. This permits sharing and adaptation, including commercial use, with appropriate
          attribution, a link to the license, and an indication of changes.
        </p>
        <p>
          Elite Dangerous captures are credited to <a href="https://cmdrgarud.blog/">CMDR Garud</a>, Pax Dei captures to{' '}
          <a href="https://garudkarmadei.blog/">Garud Karmadei</a>, and other original photographs and software
          screenshots to <a href="https://sayakm.me/">Sayak Mukhopadhyay</a>. The credit beside each image identifies
          its creator and applicable license.
        </p>
        <p>
          The screenshot license applies to the rights the author can grant in the capture. Depicted game artwork,
          software interfaces, trademarks, and other third-party material retain their respective owners’ rights.
        </p>
        <h2>Homepage cover</h2>
        <p>
          The homepage cover for {site.name} is credited to <ImageCredit credit={coverCredit} />.
        </p>
        <h2>Other creators and images</h2>
        <p>
          Third-party photographs, community screenshots, and other contributed material retain their own rights and
          permissions. Unsplash photographs use the <a href="https://unsplash.com/license">Unsplash License</a>. A
          creator’s name may appear without a link when no verified creator or source URL has been provided. These
          images are not covered by the author’s photograph and screenshot license.
        </p>
        <h2>Branding and software</h2>
        <p>
          Logos, branding, original artwork, and downloadable documents such as résumés are excluded from the writing
          and image licenses and remain reserved unless individually licensed. The site’s source code is available under
          the <a href={`${repository}/LICENSE-CODE.md`}>MIT License</a>.
        </p>
        <p>
          The <a href={`${repository}/ASSET-CREDITS.md`}>asset inventory</a> records image provenance. See the{' '}
          <a href={`${repository}/LICENSE-CONTENT.md`}>written-content license</a> and{' '}
          <a href={`${repository}/LICENSE-MEDIA.md`}>original-media license</a>, along with the{' '}
          <a href={`${repository}/THIRD-PARTY-NOTICES.md`}>third-party notices</a> for further details.
        </p>
      </div>
    </article>
  );
}
