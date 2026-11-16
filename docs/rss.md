# RSS feeds

Each blog publishes an RSS 2.0 feed at `/rss.xml`:

- [sayakm.me](https://sayakm.me/rss.xml)
- [cmdrgarud.blog](https://cmdrgarud.blog/rss.xml)
- [garudkarmadei.blog](https://garudkarmadei.blog/rss.xml)

The implementation follows the [official Fumadocs RSS guide](https://www.fumadocs.dev/docs/guides/rss), using the `feed` package and each application's `blogSource`. Shared generation lives in `packages/blog-theme/lib/rss.ts`, with a shared response handler and thin, static application routes. Each normal production build exports `out/rss.xml` for the existing deployment workflow.

Feeds include every published post, including the featured post, in the same newest-first order as the blog. Items contain titles, descriptions, publication dates, author names, tags, and absolute article URLs used as stable identifiers. These are summary feeds; article bodies and images remain on the website. Standalone pages and uncompiled drafts stay outside the feed.

Set `date` in published post frontmatter to preserve its publication date. An undated post uses the feed generation time, following the guide's fallback. Author names use Dublin Core's `creator` element because RSS's `author` element requires an email address, which the blog author records do not provide.

Each application's root metadata advertises its feed for discovery, and the shared footer provides a visible RSS link. The writing licence notice uses the shared CC BY-NC-ND 4.0 licence URL.
