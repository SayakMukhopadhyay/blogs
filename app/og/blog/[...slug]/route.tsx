/* eslint-disable @next/next/no-img-element -- ImageResponse renders the image markup itself. */
import { readFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { siteId } from '@/lib/profiles';
import { blogImageSize, getPageImageUrl } from '@/lib/shared';
import { blogSite } from '@/lib/site';
import { blogSource, pageSource } from '@/lib/source';

export const revalidate = false;

const fonts = Promise.all(
  ([400, 800] as const).map(async (weight) => {
    return {
      name: 'Inter',
      weight,
      data: await readFile(
        join(process.cwd(), 'node_modules/@fontsource/inter/files', `inter-latin-${weight}-normal.woff`),
      ),
    };
  }),
);

export async function GET(_req: Request, { params }: RouteContext<'/og/blog/[...slug]'>) {
  const { slug } = await params;
  if (slug.at(-1) !== 'image.jpg') {
    notFound();
  }

  const slugs = slug.slice(0, -1);
  const page = slugs.length ? pageSource.getPage(slugs) : undefined;
  const post = slugs.length && !page ? blogSource.getPage(slugs) : undefined;
  if (slugs.length && !page && !post) {
    notFound();
  }

  const entry = page ?? post;
  const title = entry?.data.title ?? blogSite.name;
  const cue = post ? 'Read the article →' : page ? 'Read the page →' : 'Visit the blog →';
  const { width, height } = blogImageSize;
  const publicPath = join(process.cwd(), 'content', siteId(), 'public');
  const imagesPath = join(publicPath, 'images');
  const source = entry?.data.imageCredit?.licenseUrl ? entry.data.image : undefined;
  const coverPath = source?.startsWith('/images/') ? resolve(imagesPath, source.slice('/images/'.length)) : '';
  const cover = coverPath.startsWith(imagesPath + sep) ? coverPath : join(publicPath, blogSite.cover.src);
  const [photo, logo, inter] = await Promise.all([
    sharp(cover).autoOrient().resize(width, height, { fit: 'cover' }).jpeg({ quality: 86 }).toBuffer(),
    sharp(join(publicPath, blogSite.logo))
      .resize(72, 72, { fit: 'contain', background: 'transparent' })
      .png()
      .toBuffer(),
    fonts,
  ]);
  const bleed = { position: 'absolute', top: 0, left: 0, width, height } as const;

  const image = new ImageResponse(
    <div style={{ display: 'flex', width, height, background: '#121214', color: '#f0efeb', fontFamily: 'Inter' }}>
      <img
        src={'data:image/jpeg;base64,' + photo.toString('base64')}
        alt=""
        width={width}
        height={height}
        style={bleed}
      />
      <div
        style={{
          ...bleed,
          backgroundImage:
            'linear-gradient(90deg, rgba(8,8,10,0.94) 0%, rgba(8,8,10,0.70) 39%, rgba(8,8,10,0.15) 72%, rgba(8,8,10,0) 100%)',
        }}
      />
      <div
        style={{
          ...bleed,
          backgroundImage: 'linear-gradient(0deg, rgba(8,8,10,0.82) 0%, rgba(8,8,10,0) 75%)',
        }}
      />
      <div
        style={{
          display: 'flex',
          width,
          height,
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '92px 64px 78px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 31, fontWeight: 800 }}>
          <img src={'data:image/png;base64,' + logo.toString('base64')} alt="" width={72} height={72} />
          <span>{new URL(blogSite.url).hostname}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: 650, gap: 22 }}>
          <span style={{ fontSize: title.length > 58 ? 58 : 70, fontWeight: 800, letterSpacing: -2, lineHeight: 1.04 }}>
            {title}
          </span>
          <span style={{ fontSize: 30 }}>{cue}</span>
        </div>
      </div>
    </div>,
    { ...blogImageSize, fonts: inter },
  );
  const jpeg = await sharp(Buffer.from(await image.arrayBuffer()))
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  return new Response(Uint8Array.from(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
}

export function generateStaticParams() {
  return [{ slugs: [] }, ...blogSource.getPages(), ...pageSource.getPages()].map((page) => {
    return {
      slug: getPageImageUrl(page).segments,
    };
  });
}
