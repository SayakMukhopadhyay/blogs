import LicensingPage from '@sayakm/blog-theme/pages/licensing';
import { blogSite } from '@/lib/shared';
import { siteCoverCredit } from '@/lib/media';

export { metadata } from '@sayakm/blog-theme/pages/licensing';

export default function Page() {
  return <LicensingPage site={blogSite} coverCredit={siteCoverCredit} />;
}
