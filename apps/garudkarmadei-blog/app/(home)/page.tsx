import HomePage from '@sayakm/blog-theme/pages/home';
import { blogAuthors, blogSource } from '@/lib/source';
import { blogSite } from '@/lib/shared';
import { siteCoverCredit } from '@/lib/media';

export { metadata } from '@sayakm/blog-theme/pages/home';

export default function Page() {
  return <HomePage site={blogSite} coverCredit={siteCoverCredit} blogSource={blogSource} blogAuthors={blogAuthors} />;
}
