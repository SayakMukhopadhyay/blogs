# Sample blog

Next.js static-export experiment using Fumadocs Core/UI 16.18.4 and Fumadocs MDX
15.5.3. The site contains the blog and its tag archives, using the installed CLI
blog components. This workspace is separate from the three production Astro sites.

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
navigation falls back to a full page load. Direct HTML routes and the exported
search index work.

## Routes and content

- `/` lists posts, newest first.
- `/<slug>` renders a post with author, date, tags, table of contents, sharing,
  and newer/older navigation.
- `/tags` lists tags with post counts; `/tags/<tag>` lists matching posts.
- Search covers blog posts through the exported `/api/search` index.

The listing lives in `app/(home)/page.tsx` and uses the home layout. Article and
tag pages live in the `app/(blogs)` route group and use its own layout.

## LLM text endpoints

- `/llms.txt` indexes the blog posts and links directly to their Markdown versions.
- `/llms.mdx/blog/<slug>/content.md` serves one processed Markdown article.
- `/llms-full.txt` combines the articles into one text file. This convenience is
  included for the current small collection; clients can use individual articles
  as the blog grows.

These files are generated during the static build. The Markdown route enumerates
the blog's slugs, and unknown posts return 404. It does not depend on a running
Next.js server, a proxy, or request-header negotiation.

Fumadocs MDX exports processed Markdown with `includeProcessedMarkdown: true`.
Callouts retain their JSX in text exports. Author internal
links using root-relative public URLs, such as `/writing-posts` and `/tags`; those
links are preserved in HTML and text exports.

Add flat, lowercase kebab-case `.md` or `.mdx` files to `content/blog`; the filename
is the post slug. Root article slugs share a namespace with static endpoints:
reserve `index`, `tags`, `llms.txt`, and `llms-full.txt`, and avoid the `api` and
`llms.mdx` namespaces for future routing. Prefer Markdown; use MDX when a shared
component is needed.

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
- [AI and LLM text output](https://www.fumadocs.dev/docs/next/integrations/llms)
- [Markdown rendering](https://www.fumadocs.dev/docs/headless/utils/markdown)

The collection uses the Macro API already present in this scaffold, so it does
not need a `source.config.ts` file or a generated `.source` import.
