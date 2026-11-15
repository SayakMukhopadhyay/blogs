import type { BlogImageCredit } from '../lib/blog';
import { cn } from '../lib/cn';
import { LicenseMark } from './license-mark';

export function ImageCredit({ credit, className }: { credit?: BlogImageCredit; className?: string }) {
  if (!credit) return null;
  return (
    <span className={cn('image-credit', className)}>
      {credit.creatorUrl ? <a href={credit.creatorUrl}>{credit.creator}</a> : <span>{credit.creator}</span>}
      {credit.provider && (
        <>
          <span aria-hidden="true"> / </span>
          {credit.providerUrl ? <a href={credit.providerUrl}>{credit.provider}</a> : <span>{credit.provider}</span>}
        </>
      )}
      {credit.sourcePageUrl && (
        <>
          <span aria-hidden="true"> · </span>
          <a href={credit.sourcePageUrl}>
            Source<span aria-hidden="true"> ↗</span>
          </a>
        </>
      )}
      {credit.licenseUrl && (
        <>
          <span aria-hidden="true"> · </span>
          <LicenseMark href={credit.licenseUrl} />
        </>
      )}
    </span>
  );
}
