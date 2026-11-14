# Authoring posts

The three production blogs use the Fumadocs sample's content schema and default Markdown/MDX compiler.

| Site                 | npm workspace                | Published posts                         |
| -------------------- | ---------------------------- | --------------------------------------- |
| `sayakm.me`          | `@sayakm/sayakm-me`          | `apps/sayakm-me/content/blog/`          |
| `cmdrgarud.blog`     | `@sayakm/cmdrgarud-blog`     | `apps/cmdrgarud-blog/content/blog/`     |
| `garudkarmadei.blog` | `@sayakm/garudkarmadei-blog` | `apps/garudkarmadei-blog/content/blog/` |

## Create content

Use a lowercase, kebab-case `.md` or `.mdx` filename. The filename determines the article slug. Use MDX for JSX, including authored HTML elements.

```yaml
---
title: My new post
description: A concise summary for cards and search.
date: 2026-08-25
authors:
  - sayak
tags:
  - Programming
image: /images/blog/my-new-post/cover.jpg
---
```

Author keys come from `blogAuthors` in the application's `lib/source.ts`. Tag labels are displayed as written. Keep unfinished posts in `content/drafts/`, outside the compiled collection. A frontmatter flag does not prevent a file in `content/blog/` from being published.

The retained `content/pages/` files are not currently routed or compiled.

## Images and provenance

Put listing-card and body images in `public/images/blog/<post-id>/` and use root-relative `/images/blog/...` URLs. The sample displays frontmatter images in listing cards; it has no article-cover or frontmatter-caption renderer.

Use root-relative Markdown references for body images:

```markdown
![Meaningful description](/images/blog/my-new-post/example.png)
```

Store author images, branding and icons in `public/images/site/`, and retained standalone-page images in `public/images/pages/`. Use `/images/...` URL strings in author data and metadata. Downloadable documents belong in `public/files/`.

Give third-party body images a visible linked credit in the prose. Every image must also appear exactly once in the root `ASSET-CREDITS.md`, under the appropriate asset-type section. Use the site domain in the first column and an application-relative asset path. Preserve known creator, source, permission and licence details; do not invent missing provenance. See `THIRD-PARTY-NOTICES.md` for the media policy.

## Check locally

From the repository root:

```console
npm run dev --workspace=@sayakm/sayakm-me
```

Review the sample's listing, article, tags, search, images, links and responsive layout. Stop the server when finished, then run the existing checks and build:

```console
npm run check
npm run lint
npm run format:check
npm run build
```

## Publish

Commit the writing, assets and provenance updates together. The existing pipeline builds the three applications and dispatches their artifacts to the corresponding GitHub Pages repositories.
