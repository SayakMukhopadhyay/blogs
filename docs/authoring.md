# Authoring posts and pages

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

## Callouts

Articles and standalone pages support native Fumadocs callouts in both `.md` and `.mdx`. Use a notice for context, a warning for something the reader needs to take care with, and danger for a destructive step or risk of data loss:

```markdown
:::note[Notice]

This guide uses the versions listed below.

:::

:::warning[Warning]

Replace the example hostnames with your own.

:::

:::danger[Danger]

Back up your existing configuration before overwriting it.

:::
```

The bracketed text is the visible title. Callout bodies support ordinary Markdown, including links, lists and code blocks. Use `:::tip[Tip]` for a suggestion. Ordinary `>` blockquotes remain quotations.

## Featured post

Add `featured: true` to one published post's frontmatter to select it for the homepage's separate **Featured** block. The block uses that post's title, description, tags, date, authors, image and image credit, with equal text/image columns on larger screens and the image above the text on phones.

Each blog may have zero or one featured post. Omitting the field, or setting `featured: false`, leaves a post in the regular homepage feed. More than one `featured: true` in a blog fails its production build with the conflicting post URLs. To change the selection, remove the flag from the previous post before adding it to another.

The selected post is excluded only from the regular homepage feed, so it appears once there. Its article, tags, search entry, Markdown/LLM exports and chronological article navigation remain available.

## RSS feeds

Each site publishes an RSS 2.0 feed at `/rss.xml`, following the [official Fumadocs RSS guide](https://www.fumadocs.dev/docs/guides/rss). The feed is generated during the normal static build and includes all posts from `content/blog/`, newest first, with titles, descriptions, publication dates, author names, tags, and absolute article links. Featured posts remain included; standalone pages and drafts stay outside RSS.

Set `date` in every published post's frontmatter to keep its feed publication date stable. Undated posts use the feed generation time as a fallback.

Feeds retain each post's description as the summary and include its full article body as HTML in `content:encoded`, so services such as DEV.to can import the complete article. The HTML preserves headings, code blocks, callouts, images, captions, and credit links. Image and link URLs are absolute, resolved against the original article URL, including links to sections within that article.

When importing into DEV.to, enable **Mark the RSS source as canonical URL by default** to identify the original blog article. Review the imported drafts before publishing; interactive website features such as image zoom are not part of the feed HTML. See [DEV's RSS import guide](https://dev.to/p/publishing_from_rss_guide).

Readers can subscribe through the shared footer's **RSS** link, and every page advertises the feed through alternate-link metadata. Adding or updating a published post updates the feed on the next build and deployment; no separate publishing command is needed.

## Standalone pages

Standalone documents in each application's `content/pages/` directory compile through a separate shared Fumadocs collection. They use `title` and optional `description`, `updated`, `image`, `imageAlt`, `imageCredit`, and image-specific `imageCredits` frontmatter. Their body is rendered with the same native Markdown/MDX components as posts, without article dates, authors, feed entries, tags, or newer/older navigation.

Set `image`, `imageAlt`, and `imageCredit` to give a standalone page the shared Umbra image hero and its visible attribution. The hero shows the page title; `description` remains metadata. Keep the primary image and its credit in frontmatter rather than repeating them in the body. Other body images retain their individual captions and optional `imageCredits` records. Pages without a primary image receive a text heading. About me uses the existing profile banner, Uses uses its workstation photograph, and Nebula Visit Log uses its nebula screenshot.

Articles and standalone pages share `ReadingLayout` for their centred reading column and prose styling. It uses the same responsive widths whether or not author and contents sidebars are supplied; below 768px, the body fills the content area. Standalone pages use the same native Fumadocs contents sidebar and mobile bar as articles, with links derived from their headings and a link to the start of the page content.

The existing page bindings are:

| Site             | Source                              | Route               |
| ---------------- | ----------------------------------- | ------------------- |
| `sayakm.me`      | `content/pages/about-me.md`         | `/about-me`         |
| `sayakm.me`      | `content/pages/uses.md`             | `/uses`             |
| `cmdrgarud.blog` | `content/pages/nebula-visit-log.md` | `/nebula-visit-log` |

Garud Karmadei currently has no standalone page documents. The existing `app/(blogs)/[slug]/page.tsx` entry point handles both collections through the shared dispatcher: standalone documents use the custom-page renderer, while posts retain the article renderer. A new document in `content/pages/` automatically receives its filename-derived root route and joins that application's `blogSite.pages` navigation, which derives from `pageSource`. No per-document TSX file or route registry is needed.

Static generation checks only the route shape: each document must produce exactly one nonempty slug segment, without dot/separator/query/fragment forms. Naming collisions are the author's responsibility. The route helper does not detect duplicate content slugs or maintain a reserved-name registry. These are build-time content checks, not filesystem access controls.

Keep document URLs distinct from other content and explicit application routes. If a standalone page and blog post share a slug, the shared entry renderer selects the standalone page first. Next.js 16.4.5 does not provide a general collision diagnostic here: with the current route grouping, an explicit page can silently take precedence over a generated content page, while a collision with a text endpoint can fail the build. Check the exported result when adding routes. See `umbra-theme.md` for the isolated collision verification.

Standalone pages remain separate from the existing blog search and LLM endpoints. Keep unfinished page material outside the compiled `content/pages/` directory: adding a file there makes it routable on the next build.

## Images and provenance

Put listing-card and body images in `public/images/blog/<post-id>/` and use root-relative `/images/blog/...` URLs. The shared theme uses the frontmatter `image` for feed images and the article cover. Add that image's credit to the same post's YAML frontmatter:

```yaml
image: /images/blog/my-new-post/cover.jpg
imageAlt: Describe the image.
imageCredit:
  creator: Sayak Mukhopadhyay
  creatorUrl: https://sayakm.me/
  licenseUrl: https://creativecommons.org/licenses/by/4.0/
```

`creator` is required when a credit is present. Include verified `kind`, `creatorUrl`, `provider`, `providerUrl`, `sourcePageUrl`, `originalAssetUrl`, and `licenseUrl` fields when applicable. Homepage post images, including the featured post, and the article display their own `imageCredit`; they do not inherit attribution from a site-wide default or URL map. Until a credit is supplied, the credit block is omitted. A caption or alt text does not replace an attribution. The layout links the creator only through `creatorUrl`; provider, source, and licence links are separate. A creator without a supplied URL remains plain text.

Original photos and screenshots captured by Sayak use 🅭 🅯 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with these per-image credits:

- Elite Dangerous captures: `CMDR Garud`, linked to `https://cmdrgarud.blog/`, including captures used on sayakm.me.
- Pax Dei captures: `Garud Karmadei`, linked to `https://garudkarmadei.blog/`.
- Other original photos and software/development screenshots: `Sayak Mukhopadhyay`, linked to `https://sayakm.me/`.

This applies to the creator's rights in the photo/capture, not rights in third-party material depicted. Keep Unsplash and community images under their supplied terms. Do not assign a licence, creator URL, or source URL that was not supplied or verified. Original writing retains the separate CC BY-NC-ND 4.0 licence. See `LICENSE-MEDIA.md` and `THIRD-PARTY-NOTICES.md`.

Use root-relative references for body images. Ordinary Markdown images use the shared zoomable renderer:

```markdown
![Meaningful description](/images/blog/my-new-post/example.png)
```

Store author images, branding and icons in `public/images/site/`, and standalone-page images in `public/images/pages/`. Use `/images/...` URL strings in author data and metadata. Maintain site-image provenance in the root `ASSET-CREDITS.md`; do not use site covers as attribution defaults for post images. Downloadable documents belong in `public/files/`.

Place a visible image-specific attribution directly beneath each body image, or append it to an existing descriptive caption. Keep the image on its own line and put the caption in an emphasized paragraph immediately after it:

```markdown
![Meaningful description](/images/blog/my-new-post/example.png)

_Screenshot by [Sayak Mukhopadhyay](https://sayakm.me/) · [🅭 🅯 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)._
```

The shared rendering pipeline associates this existing Markdown caption with its image. It appears once beneath the image in a semantic figure and is also supplied to the native Fumadocs lightbox, preserving links and emphasis in both places. This works in `.md` and `.mdx` without component imports or per-document changes. The shared reading layout supplies the lightbox for articles and standalone pages; images can be opened with the pointer or keyboard, and the viewer can browse the images in that document. When there is no associated caption paragraph, an optional Markdown image title supplies a plain-text lightbox caption.

For third-party body images, use the supplied creator name and link only a provided/verified creator or source URL. When no URL is supplied, a plain creator name is valid; do not invent a destination. Every image must also appear exactly once in the root `ASSET-CREDITS.md`, under the appropriate asset-type section. Use the site domain in the first column and an application-relative asset path. Preserve known creator, source, permission and licence details; do not invent missing provenance. See `THIRD-PARTY-NOTICES.md` for the media policy.

Each app's `lib/media.ts` records only that homepage cover's specific credit. It is passed explicitly to the homepage and licensing page, and is never a fallback for post images. Author portraits keep their own credit in `lib/source.ts`. Site-wide licence notices live in the shared footer and `/licensing` page.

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
