# Sample blog

Next.js static-export experiment using Fumadocs Core/UI 16.18.4 and Fumadocs MDX
15.5.3. The installed CLI blog components are integrated with the existing docs
app. This workspace is separate from the three production Astro sites.

## Develop and check

Run from the repository root:

```console
npm run dev --workspace=sample-blog
npm run check --workspace=sample-blog
npm run lint --workspace=sample-blog
npm run build --workspace=sample-blog
npm run start --workspace=sample-blog
```

Stop the development server before building. `start` serves the exported `out/`
directory after a successful build. Stop either server with Ctrl+C when finished.
The workspace's `check` script also participates in the root `npm run check`.

### Windows static preview limitation

The installed Next.js 16.4.5 exporter writes some React Server Component segment
assets under nested paths on Windows, while the browser requests dotted
filenames. Those prefetch requests return 404 in the static preview, and
navigation falls back to a full page load. This affects the existing docs as well
as the blog. Direct HTML routes and the exported search index work. The production
build also retains the scaffold's warning about an unset `metadataBase`; choose
the final deployment origin before configuring social image URLs.

## Routes and content

- `/blog` lists posts, newest first.
- `/blog/<slug>` renders a post with author, date, tags, table of contents, sharing,
  and newer/older navigation.
- `/blog/tags` lists tags with post counts; `/blog/tags/<tag>` lists matching posts.
- `/docs` retains the existing documentation. Search covers both docs and posts
  through the exported `/api/search` index.

Add flat, lowercase kebab-case `.md` or `.mdx` files to `content/blog`; the filename
is the post slug. Reserve `index` and `tags` for the blog and tag indexes. Relative
file links between posts are resolved through the blog loader. Prefer Markdown;
use MDX when a shared component is needed.

```yaml
---
title: My next post
description: What this post covers.
date: 2026-11-12
tags: [Writing]
authors: [sayak]
---
```

The CLI's `blogPageSchema` validates frontmatter. `title` is required; the other
fields above are optional. `date` accepts `YYYY-MM-DD` or a YAML date; undated
posts sort first. Authors resolve through `blogAuthors` in `lib/source.ts`.
Unknown author keys display as names. Tags use the CLI's lowercase,
whitespace-to-hyphen URL convention.

All files in this sample collection are published. The production Astro
frontmatter contract in `docs/authoring.md`, including `draft` and `pubDate`, does
not apply to this experiment. Do not copy production posts here without adapting
their metadata, routes, and asset handling.

`image` in post frontmatter and `image` on an author accept image URLs. Static
export uses `images.unoptimized`; images are served directly. Follow the root
asset attribution and provenance requirements whenever adding media.

The post and tag routes generate their parameters at build time. Rebuild the
export after adding or changing content. Unknown posts and tags return 404.

## Official references

- [Next.js blog integration](https://www.fumadocs.dev/docs/next/integrations/blog)
- [Fumadocs MDX Macro API](https://www.fumadocs.dev/docs/mdx/macro)
- [Next.js static build](https://www.fumadocs.dev/docs/next/deploying/static)
- [Built-in static search](https://www.fumadocs.dev/docs/headless/search/orama#static-mode)

The collection uses the Macro API already present in this scaffold, so it does
not need a `source.config.ts` file or a generated `.source` import.
