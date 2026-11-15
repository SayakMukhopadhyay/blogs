import Link from 'next/link';
import type { BlogSite } from '../lib/site';
import { gitConfig } from '../lib/shared';

export function SiteFooter({ site }: { site: BlogSite }) {
  return (
    <footer className="site-footer content-width">
      <Link href="/">
        {site.name}
        <span aria-hidden="true"> ↗</span>
      </Link>
      <p>{site.description}.</p>
      <a href="#main">
        Back to top <span aria-hidden="true">↑</span>
      </a>
      <a href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}>Source on GitHub</a>
    </footer>
  );
}
