import Link from 'next/link';
import { mediaLicenseUrl, writingLicenseUrl } from '../lib/licenses';
import { LicenseMark } from './license-mark';
import { cn } from '../lib/cn';
import { contentWidth } from '../lib/styles';

export function SiteFooter() {
  return (
    <footer
      className={cn(
        contentWidth,
        'relative z-1 mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-fd-border bg-fd-background py-8 text-[11px] leading-[1.9] text-fd-muted-foreground [&_a:hover]:underline [&_a:hover]:underline-offset-[0.24em]',
      )}
    >
      <span>
        Writing: <LicenseMark href={writingLicenseUrl} />
      </span>
      <span>
        Original photos and screenshots, where marked: <LicenseMark href={mediaLicenseUrl} />
      </span>
      <Link href="/licensing">Licensing and credits</Link>
    </footer>
  );
}
