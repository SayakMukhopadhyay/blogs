import { ContentShell } from '@/components/blog/content-shell';
import { BlogFeed } from '@/components/blog/feed';
import { HomeHero } from '@/components/blog/home-hero';
import { ScrollControl } from '@/components/scroll-control';
import { getPosts } from '@/lib/blog';
import { blogAuthors, blogSite, siteCoverCredit } from '@/lib/site';
import type { previewSources } from '@/lib/source';

export default function DraftsPage({ sources }: { sources: NonNullable<typeof previewSources> }) {
  const drafts = [...sources.blog.getPages(), ...sources.pages.getPages()].filter((page) => {
    return page.data.draft === true;
  });
  const posts = getPosts(drafts, blogAuthors);

  return (
    <>
      <HomeHero site={blogSite} coverCredit={siteCoverCredit} title="Drafts" />
      <ContentShell id="writing" aria-label="Drafts" overlap className="pt-7 max-sm:pt-6.25">
        {posts.length > 0 ? (
          <BlogFeed posts={posts} />
        ) : (
          <p className="px-5 py-9 text-fd-muted-foreground">No drafts yet.</p>
        )}
      </ContentShell>
      <ScrollControl target="writing" label="Scroll to drafts" />
    </>
  );
}
