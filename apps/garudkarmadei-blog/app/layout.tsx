import type { Metadata } from 'next';
import { appDescription, appName, appUrl } from '@/lib/shared';

export { default } from '@sayakm/blog-theme/layout';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: appName,
  description: appDescription,
  icons: {
    icon: '/images/site/favicon.png',
    apple: '/images/site/apple-touch-icon.png',
  },
};
