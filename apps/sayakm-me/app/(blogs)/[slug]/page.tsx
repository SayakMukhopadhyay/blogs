import type { Metadata } from 'next';
import EntryPage, {
  generateMetadata as getMetadata,
  generateStaticParams as getStaticParams,
} from '@sayakm/blog-theme/pages/entry';
import { blogAuthors, blogSource, pageSource } from '@/lib/source';
import { blogSite } from '@/lib/shared';

export function generateStaticParams() {
  return getStaticParams(blogSource, pageSource);
}

export function generateMetadata(props: PageProps<'/[slug]'>): Promise<Metadata> {
  return getMetadata(props, blogSource, pageSource);
}

export default function Page(props: PageProps<'/[slug]'>) {
  return (
    <EntryPage site={blogSite} {...props} blogSource={blogSource} pageSource={pageSource} blogAuthors={blogAuthors} />
  );
}
