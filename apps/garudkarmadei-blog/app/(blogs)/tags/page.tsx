import TagsPage from '@sayakm/blog-theme/pages/tags';
import { blogSource } from '@/lib/source';

export { metadata } from '@sayakm/blog-theme/pages/tags';

export default function Page() {
  return <TagsPage blogSource={blogSource} />;
}
