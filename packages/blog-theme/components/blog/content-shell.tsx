import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '../../lib/cn';
import { heroContentOverlap, wideContentWidth } from '../../lib/styles';

type ContentShellProps = ComponentPropsWithoutRef<'section'> & {
  as?: 'section' | 'div';
  overlap?: boolean;
  surface?: 'transparent' | 'opaque';
  contentClassName?: string;
};

export function ContentShell({
  as: Root = 'section',
  overlap = false,
  surface = 'transparent',
  contentClassName,
  className,
  children,
  ...props
}: ContentShellProps) {
  return (
    <Root
      {...props}
      className={cn(
        'relative z-1',
        overlap && heroContentOverlap,
        surface === 'opaque' && 'bg-fd-background',
        className,
      )}
    >
      <div className={cn(wideContentWidth, contentClassName)}>{children}</div>
    </Root>
  );
}
