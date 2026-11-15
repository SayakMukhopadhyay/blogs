import Link from 'next/link';
import type { BlogSite } from '../lib/site';
import { gitConfig } from '../lib/shared';
import { mediaLicenseUrl, writingLicenseUrl } from '../lib/licenses';
import { LicenseMark } from './license-mark';

export function SiteFooter({ site }: { site: BlogSite }) {
  return (
    <footer className="site-footer content-width">
      <Link href="/">
        {site.name}
        <span aria-hidden="true"> ↗</span>
      </Link>
      <p>{site.description}.</p>
      <a href="#main">
        Back to top <span aria-hidden="true">↑</span>
      </a>
      <a href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}>Source on GitHub</a>
      <div className="footer-licenses">
        <span>
          Writing: <LicenseMark href={writingLicenseUrl} />
        </span>
        <span>
          Original photos and screenshots, where marked: <LicenseMark href={mediaLicenseUrl} />
        </span>
        <Link href="/licensing">Licensing and credits</Link>
      </div>
    </footer>
  );
}
