import type { Metadata } from 'next';
import ArticlePage, {
  generateMetadata as getMetadata,
  generateStaticParams as getStaticParams,
} from '@sayakm/blog-theme/pages/article';
import { blogAuthors, blogSource } from '@/lib/source';
import { blogSite } from '@/lib/shared';

export function generateStaticParams() {
  return getStaticParams(blogSource);
}

export function generateMetadata(props: PageProps<'/[slug]'>): Promise<Metadata> {
  return getMetadata(props, blogSource);
}

export default function Page(props: PageProps<'/[slug]'>) {
  return <ArticlePage site={blogSite} {...props} blogSource={blogSource} blogAuthors={blogAuthors} />;
}
