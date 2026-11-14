import type { Metadata } from 'next';
import TagPage, {
  generateMetadata as getMetadata,
  generateStaticParams as getStaticParams,
} from '@sayakm/blog-theme/pages/tag';
import { blogAuthors, blogSource } from '@/lib/source';

export function generateStaticParams() {
  return getStaticParams(blogSource);
}

export function generateMetadata(props: PageProps<'/tags/[tag]'>): Promise<Metadata> {
  return getMetadata(props, blogSource);
}

export default function Page(props: PageProps<'/tags/[tag]'>) {
  return <TagPage {...props} blogSource={blogSource} blogAuthors={blogAuthors} />;
}
