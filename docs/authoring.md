# Authoring posts

This repository is the only content source for all three sites:

| Site                 | npm workspace                | Post directory                              |
| -------------------- | ---------------------------- | ------------------------------------------- |
| `sayakm.me`          | `@sayakm/sayakm-me`          | `apps/sayakm-me/src/content/blog/`          |
| `cmdrgarud.blog`     | `@sayakm/cmdrgarud-blog`     | `apps/cmdrgarud-blog/src/content/blog/`     |
| `garudkarmadei.blog` | `@sayakm/garudkarmadei-blog` | `apps/garudkarmadei-blog/src/content/blog/` |

## Create the post

Create a flat, lowercase, kebab-case `.md` file in the selected post directory. The filename is the post ID and public slug: `my-new-post.md` publishes at `/my-new-post/`. Do not add a frontmatter slug. Avoid IDs that collide with direct pages or reserved routes such as `404`, `author`, `rss.xml`, and `tag`.

Plain Markdown is preferred. Use `.mdx` only when the post genuinely needs build-time component composition that Markdown cannot express. MDX must remain statically rendered: do not add hydration directives, browser scripts, or active embeds.

A published post uses this frontmatter:

```yaml
---
title: My new post
description: A concise plain-text summary suitable for search results and link previews.
pubDate: 2026-08-25T12:00:00.000Z
draft: false
tags:
  - example-tag
---
```

Use a complete ISO 8601 timestamp with a timezone. Add `updatedDate` only after a legitimate content update and only when it differs from `pubDate`. Tags must be unique URL-safe slugs. If a tag needs capitalization or punctuation beyond the generated title case, add its display value to `tagLabels` in the selected application's `src/site.ts`.

A draft must omit `pubDate`:

```yaml
---
title: My unfinished post
description: A working summary for the draft.
draft: true
tags: []
---
```

The content schema rejects a published post without `pubDate`, a draft with `pubDate`, duplicate tags, unknown frontmatter fields, and malformed hero or credit objects. Drafts remain in the collection but receive no route and are excluded from homepages, tag and author indexes, RSS, and the sitemap.

## Add images

Put post-specific images under the application directory (for example, `sayakm-me`):

```text
apps/<app-directory>/src/assets/blog/<post-id>/
```

Preserve exact filename casing. Prefer descriptive filenames for new material. Do not hotlink a remote image when a licensed local copy is appropriate.

Reference a body image relative to the Markdown file:

```markdown
![Meaningful description of the image](../../assets/blog/my-new-post/example.png)
```

Add an optional hero through frontmatter:

```yaml
hero:
  image: ../../assets/blog/my-new-post/hero.jpg
  alt: Meaningful description of the hero image.
  focalPoint:
    x: 50
    y: 40
  caption: Photograph by Example Creator
  credit:
    kind: photo
    creator: Example Creator
    creatorUrl: https://example.com/creator
    provider: Example Provider
    providerUrl: https://example.com/
    sourcePageUrl: https://example.com/original-work
    originalAssetUrl: https://cdn.example.com/exact-downloaded-file.jpg
    licenseUrl: https://example.com/license
```

Hero images use a responsive cinematic crop. When the centred default clips an
important subject, add `focalPoint` with percentage coordinates from `0` to
`100`: `x` moves the focus from left to right and `y` moves it from top to
bottom. Omit `focalPoint` when `{ x: 50, y: 50 }` is appropriate.

`credit.kind` must be `photo`, `screenshot`, or `artwork`. Only `creator` is required inside `credit`; include every other field that is known and applicable. Never invent a creator, source page, provider, or licence. An intentionally decorative hero may use an empty `alt`, but content-bearing images require meaningful alternative text.

The shared theme renders hero credits visibly. For third-party body images, add a visible linked credit in the post body as well as the inventory record.

## Record provenance

Every added image must appear exactly once in the root `ASSET-CREDITS.md`. Select the existing level-two asset-type section and add a row to its shared table. The first column is the public site domain; the asset path is relative to that site's directory under `apps/`:

```markdown
| `sayakm.me` | `src/assets/blog/my-new-post/hero.jpg` | Example Creator | Licensed photograph; original source linked here |
```

Record your own photographs, artwork, and screenshots too. For community-provided media, name the contributor and describe the permission or source. For Unsplash photographs, preserve the creator profile, canonical photograph page, provider, licence, and exact downloaded asset URL in frontmatter when available; the inventory row should link the creator and canonical photograph page.

Do not edit a licence file for each new asset. `THIRD-PARTY-NOTICES.md` defines the category-level rights policy, while `ASSET-CREDITS.md` is the maintained per-asset provenance inventory.

## Check locally

From the repository root, replace `<workspace>` with the selected npm workspace:

```console
npm ci
npm run dev --workspace=<workspace>
```

Review the homepage card, post route, hero and body images, visible attribution, tags, internal links, code blocks, and responsive layout. Stop the development server when finished, then run:

```console
npm run check --workspace=<workspace>
npm run build --workspace=<workspace>
npm run lint
npm run format:check
```

Migrated posts and standalone Markdown pages are intentionally excluded from automatic Prettier rewriting. Review prose changes directly rather than applying bulk formatting to published content.

## Publish

Commit the post, its assets, the asset-credit row, and any intentional tag-label change together. Open a pull request if review is desired. A push to `main` containing an application or shared build-input change triggers the production workflow, which validates and deploys all three sites from one source run.

After deployment, verify the canonical custom-domain route, image and attribution rendering, tags, RSS entry, sitemap entry, and social metadata. Browser and CDN caches may briefly retain a previous representation.
