import Link from 'next/link';
import type { BlogSite } from '../lib/site';
import { gitConfig } from '../lib/shared';
import { mediaLicenseUrl, writingLicenseUrl } from '../lib/licenses';
import { LicenseMark } from './license-mark';
import { cn } from '../lib/cn';
import { contentWidth } from '../lib/styles';

export function SiteFooter({ site }: { site: BlogSite }) {
  return (
    <footer
      className={cn(
        contentWidth,
        'relative z-1 mt-8 flex flex-wrap items-center gap-6 border-t border-fd-border bg-fd-background py-8 text-[12px] text-fd-muted-foreground',
      )}
    >
      <Link href="/" className="font-[550] text-fd-foreground">
        {site.name}
        <span aria-hidden="true"> ↗</span>
      </Link>
      <p className="mr-auto">{site.description}.</p>
      <a href="#main">
        Back to top <span aria-hidden="true">↑</span>
      </a>
      <a href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}>Source on GitHub</a>
      <div className="flex basis-full flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-fd-border pt-3 text-[11px] leading-[1.9] [&_a:hover]:underline [&_a:hover]:underline-offset-[0.24em]">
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
