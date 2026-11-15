import { cn } from '../lib/cn';
import { getLicenseLabel } from '../lib/licenses';

export function LicenseMark({ href, className }: { href: string; className?: string }) {
  const license = getLicenseLabel(href);

  return (
    <a href={href} rel="license" className={cn('license-mark', className)} aria-label={license.name}>
      {license.symbols && (
        <span className="license-symbols" aria-hidden="true">
          {license.symbols}
        </span>
      )}
      <span>{license.label}</span>
    </a>
  );
}
