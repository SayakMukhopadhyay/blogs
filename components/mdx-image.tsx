import defaultMdxComponents from 'fumadocs-ui/mdx';
import { ImageZoom, type ImageZoomProps } from 'fumadocs-ui/components/image-zoom';
import type { ComponentProps } from 'react';

type MdxImageProps = Omit<ComponentProps<'img'>, 'src'> & {
  src?: ComponentProps<'img'>['src'] | ImageZoomProps['src'];
  caption?: ImageZoomProps['caption'];
};

export function MdxImage({ src, caption, ...props }: MdxImageProps) {
  if (src instanceof Blob) {
    return <defaultMdxComponents.img {...props} src={src} />;
  }

  return <ImageZoom {...props} src={src} caption={caption} />;
}
