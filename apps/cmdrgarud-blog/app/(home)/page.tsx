import HomePage from '@sayakm/blog-theme/pages/home';
import { blogAuthors, blogSource } from '@/lib/source';

export { metadata } from '@sayakm/blog-theme/pages/home';

export default function Page() {
  return <HomePage blogSource={blogSource} blogAuthors={blogAuthors} />;
}
