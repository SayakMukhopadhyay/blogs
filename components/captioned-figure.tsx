import { Children, cloneElement, isValidElement, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../lib/cn';

type CaptionedFigureProps = ComponentProps<'figure'> & { 'data-image-caption'?: boolean };

export function CaptionedFigure({
  children,
  className,
  'data-image-caption': associated,
  ...props
}: CaptionedFigureProps) {
  if (!associated) {
    return (
      <figure {...props} className={className}>
        {children}
      </figure>
    );
  }

  const [image, caption] = Children.toArray(children);
  if (!isValidElement<{ caption?: ReactNode }>(image) || !isValidElement<ComponentProps<'figcaption'>>(caption)) {
    return (
      <figure {...props} className={className}>
        {children}
      </figure>
    );
  }

  return (
    <figure {...props} className={cn('my-6 [&_img]:my-0', className)}>
      {cloneElement(image, { caption: caption.props.children })}
      {cloneElement(caption, {
        className: cn('mt-2 text-center text-sm leading-relaxed text-fd-muted-foreground', caption.props.className),
      })}
    </figure>
  );
}
