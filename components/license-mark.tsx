import { cn } from '../lib/cn';
import { getLicenseLabel } from '../lib/licenses';

export function LicenseMark({ href, className }: { href: string; className?: string }) {
  const license = getLicenseLabel(href);

  return (
    <a
      href={href}
      rel="license"
      className={cn('inline-flex flex-wrap items-baseline gap-[0.35em]', className)}
      aria-label={license.name}
    >
      {license.symbols && (
        <span className="font-license text-[1.15em] whitespace-nowrap" aria-hidden="true">
          {license.symbols}
        </span>
      )}
      <span>{license.label}</span>
    </a>
  );
}
