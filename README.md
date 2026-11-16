# Blogs

Authoritative source monorepo for three Next.js/Fumadocs blogs:

| Site                                             | Application               | npm workspace                |
| ------------------------------------------------ | ------------------------- | ---------------------------- |
| [sayakm.me](https://sayakm.me)                   | `apps/sayakm-me`          | `@sayakm/sayakm-me`          |
| [cmdrgarud.blog](https://cmdrgarud.blog)         | `apps/cmdrgarud-blog`     | `@sayakm/cmdrgarud-blog`     |
| [garudkarmadei.blog](https://garudkarmadei.blog) | `apps/garudkarmadei-blog` | `@sayakm/garudkarmadei-blog` |

Keep enduring setup, authoring, architecture, and deployment documentation in this README. Implementation history and past verification records belong in Git history.

## Repository layout

Each application owns its writing, media, authors, and branding. Its root-level `app/`, `lib/`, `content/`, and `public/` directories contain the application; there is no application `src/` directory. Preserve the full domain-derived application names: `me` and `blog` represent top-level domains.

The private `@sayakm/blog-theme` workspace in `packages/blog-theme` owns the shared Umbra layout, components, styles, content schemas, rendering, and data helpers. Application routes are thin entry points into the shared package. The theme provides homepages, article and standalone-page reading layouts, tag browsing, static search, image captions and zoom, sharing controls, and generated LLM text.

The shared Fumadocs configuration defines separate `content/blog/` and `content/pages/` collections. Each application's `source.config.ts` re-exports that configuration; its `lib/source.ts` binds app-local `.source/server` output through the shared source factory. Fumadocs compiles Markdown and MDX with the shared callout and image-caption plugins. Generated `.source/`, `.next/`, and `out/` directories are not source files.

`apps/sample-blog` is a reference workspace outside the root production checks and builds. The sibling site repositories are GitHub Pages deployment endpoints; application changes belong in this monorepo.

## Local development

Use npm and Node.js 26.3.0 or later, as required by the package manifests. From the repository root:

```console
npm ci
npm run dev --workspace=@sayakm/sayakm-me
```

Replace the workspace name with `@sayakm/cmdrgarud-blog` or `@sayakm/garudkarmadei-blog` as needed. Pass a different port to run multiple development servers, for example `npm run dev --workspace=@sayakm/cmdrgarud-blog -- --port 3001`.

Validate the three production applications and their shared package from the root:

```console
npm run check
npm run lint
npm run format:check
npm run build
```

To build and preview one site's static export:

```console
npm run build --workspace=@sayakm/sayakm-me
npm run preview --workspace=@sayakm/sayakm-me
```

Each application exports to its own `out/` directory. Review affected homepages, articles, standalone pages, tags, search, images, and links at desktop and mobile widths. Stop local servers when finished.

## Authoring

Paths in this section are relative to the chosen application. Use lowercase, kebab-case `.md` or `.mdx` filenames; the filename determines the root URL, such as `/my-new-post`. Use MDX for JSX, including authored HTML elements.

Put published posts in `content/blog/` and unfinished posts in `content/drafts/`. A `draft` frontmatter flag does not exclude a file in `content/blog/` from publication.

```yaml
---
title: My new post
description: A concise summary for cards and search.
date: 2026-11-17
authors:
  - sayak
tags:
  - Programming
image: /images/blog/my-new-post/cover.jpg
imageAlt: Describe the image.
imageCredit:
  creator: Sayak Mukhopadhyay
  creatorUrl: https://sayakm.me/
  licenseUrl: https://creativecommons.org/licenses/by/4.0/
---
```

Author keys come from `blogAuthors` in the application's `lib/source.ts`. Tag labels are displayed as written. Set `date` on every published post to keep its publication date stable, including in RSS.

Add `featured: true` to at most one post per blog to select the homepage's Featured block. Multiple selections fail the production build. The featured post is excluded only from the regular homepage list; it remains in tags, search, RSS, Markdown/LLM exports, and chronological article navigation.

### Standalone pages

Publish standalone documents from `content/pages/`. They use `title` and optional `description`, `updated`, `image`, `imageAlt`, `imageCredit`, and image-specific `imageCredits` frontmatter. A primary image uses the shared page hero and attribution; keep it in frontmatter instead of repeating it in the body. Pages without an image receive a text heading.

The shared `[slug]` entry point makes each document available at its filename-derived root URL, and navigation derives from `pageSource`. No per-document TSX route or route registry is needed. Standalone pages share article prose, image rendering, and contents navigation, while remaining outside blog feeds, tags, blog search, and LLM exports. Keep unfinished pages outside `content/pages/`.

Use unique, single-segment slugs that do not collide with posts or explicit application routes. Static generation validates slug shape, not naming collisions; check the exported result when adding a page.

### Callouts

Both posts and standalone pages support native Fumadocs callouts in `.md` and `.mdx`:

```markdown
:::note[Notice]

This guide uses the versions listed below.

:::
```

The bracketed text is the visible title. Callout bodies support ordinary Markdown. Use `note` for context, `tip` for suggestions, `warning` for precautions, and `danger` for destructive steps or risk of data loss. Ordinary `>` blockquotes remain quotations.

### Images and attribution

Keep assets within the owning application and reference images with root-relative `/images/...` URLs:

| Assets                                                 | Directory                       |
| ------------------------------------------------------ | ------------------------------- |
| Post covers and body images                            | `public/images/blog/<post-id>/` |
| Author portraits, branding, icons, and homepage covers | `public/images/site/`           |
| Standalone-page images                                 | `public/images/pages/`          |
| Downloadable documents                                 | `public/files/`                 |

Post covers and homepage post images use that post's `imageCredit`. A credit requires `creator`; include verified `kind`, `creatorUrl`, `provider`, `providerUrl`, `sourcePageUrl`, `originalAssetUrl`, and `licenseUrl` when applicable. Creator, provider, source, and licence links are separate. A creator without a supplied URL remains plain text; alt text or a descriptive caption does not replace attribution.

Each application's `lib/media.ts` supplies only its homepage-cover credit, and author portraits carry their own credit in `lib/source.ts`. Neither is a fallback for post images.

Place body images on their own line, followed by an emphasized paragraph containing the image-specific caption and credit:

```markdown
![Meaningful description](/images/blog/my-new-post/example.png)

_Screenshot by [Sayak Mukhopadhyay](https://sayakm.me/) · [🅭 🅯 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)._
```

The shared pipeline associates that paragraph with the image, preserving links and emphasis in both the semantic figure and the native Fumadocs lightbox. Without an associated paragraph, an optional Markdown image title supplies a plain-text lightbox caption.

Use the publishing identity specified in [LICENSE-MEDIA.md](LICENSE-MEDIA.md): CMDR Garud for Elite Dangerous captures, Garud Karmadei for Pax Dei captures, and Sayak Mukhopadhyay for other original photographs and software/development screenshots. Original photos and captures explicitly marked 🅭 🅯 use CC BY 4.0; third-party and community images retain their supplied terms. Do not invent creator, source, permission, or licence information.

Record every image exactly once in [ASSET-CREDITS.md](ASSET-CREDITS.md), grouped by asset type. Use the site domain in the first column and an application-relative asset path; use a monorepo-relative path only for assets outside an application. Preserve source links and permissions in the inventory and image metadata. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for the media policy. Commit writing, media, and provenance updates together.

## RSS feeds

Each site generates `/rss.xml` during its normal static build, with discovery metadata and a footer subscription link. The RSS 2.0 feed includes every published post, including the featured post, with titles, descriptions, publication dates, author names, tags, and absolute article URLs. Standalone pages and uncompiled drafts are excluded.

Descriptions remain summaries; `content:encoded` contains the full article body as HTML, including headings, code blocks, callouts, body images, captions, and credit links. Image and link URLs are absolute, including links to article sections. The frontmatter cover image is not added to the RSS item. Interactive website features such as image zoom are not included.

Shared generation lives in `packages/blog-theme/lib/rss.ts` and `rss-content.ts`, with thin static application routes. Undated posts use feed generation time as a fallback. Author names use Dublin Core's `creator` element because RSS's `author` element requires an email address. A content change updates the feed on the next build and deployment.

When cross-posting to DEV, enable **Mark the RSS source as canonical URL by default** and review imported drafts, including formatting, cover images, and publication dates, before publishing. See [DEV's RSS import guide](https://dev.to/p/publishing_from_rss_guide).

## Deployment

GitHub Actions builds each site for the root of its custom domain and deploys its static export without a Node.js server:

| Site                 | Destination repository                                                                          | Source artifact           |
| -------------------- | ----------------------------------------------------------------------------------------------- | ------------------------- |
| `sayakm.me`          | [SayakMukhopadhyay/sayakm-me](https://github.com/SayakMukhopadhyay/sayakm-me)                   | `site-sayakm-me`          |
| `cmdrgarud.blog`     | [SayakMukhopadhyay/cmdrgarud-blog](https://github.com/SayakMukhopadhyay/cmdrgarud-blog)         | `site-cmdrgarud-blog`     |
| `garudkarmadei.blog` | [SayakMukhopadhyay/garudkarmadei-blog](https://github.com/SayakMukhopadhyay/garudkarmadei-blog) | `site-garudkarmadei-blog` |

[pipeline.yaml](.github/workflows/pipeline.yaml) owns workflow events: every pull request targeting `main`, pushes to `main` that change production build inputs, and manual runs. A manual run on another ref validates without publishing. Sample-app, documentation, licence, provenance, lint, and formatting-only changes do not trigger production deployment.

The pipeline calls [ci.yaml](.github/workflows/ci.yaml) for formatting, lint, and TypeScript checks, followed by builds and static-output validation for all three sites. Each site's `out/` is built once per run. All checks and builds must succeed before [trigger-deploy-pages.yaml](.github/workflows/trigger-deploy-pages.yaml) dispatches any destination. Eligible `main` runs retain the immutable site artifacts for seven days.

The `deploy-pages` repository-dispatch payload identifies the source repository, workflow run ID, commit SHA, and artifact. Each destination validates the fixed source and artifact name, downloads that exact source-run artifact, and deploys it with GitHub Pages. Destination repositories contain their deployment workflow and human-maintained metadata; no application source or generated output is committed there.

### GitHub configuration

Configure a fine-grained personal access token owned by `SayakMukhopadhyay`, scoped to `SayakMukhopadhyay/blogs` and the three destination repositories. It needs **Actions: read** for cross-repository artifact downloads and **Contents: read and write** for repository-dispatch events, plus implicitly granted Metadata read access. It does not need Administration, Pages, or Workflows permission. Use an expiration date and rotate the token before expiry.

Store the token as the Actions repository secret `BLOGS_PUBLISHER_TOKEN` in all four repositories. Never include it in dispatch payloads. The destination's automatic `GITHUB_TOKEN` performs Pages configuration and deployment with its workflow-declared permissions; the personal token is used only for cross-repository dispatch and artifact access. Pull-request validation has no event path to this secret.

In each destination repository, select **GitHub Actions** as the Pages publishing source and configure the exact custom domain from the table. There is no repository-name base path. With Actions publishing, the custom domain lives in Pages settings and does not require a committed `CNAME` file.

### Deployment recovery

Production source runs serialize without cancellation, and each destination serializes its own deployments. A destination failure can leave a partial release across the three sites; its previous Pages release remains active.

To retry a failed destination within artifact retention, manually run its deployment workflow with the successful source run's required `source_run_id`. After the seven-day artifacts expire, rerun source publishing on `main` to generate new artifacts and dispatch all three destinations. A failed source build dispatches no destination.

## Licensing

- Shared and application software is available under the [MIT License](LICENSE-CODE.md).
- Original written content is available under [CC BY-NC-ND 4.0](LICENSE-CONTENT.md).
- Original photos and screenshots marked 🅭 🅯 are available under [CC BY 4.0](LICENSE-MEDIA.md), with attribution to the appropriate author identity.
- Third-party images retain their supplied rights and licences. Branding, artwork, and downloadable documents are excluded from the writing and original-media grants. See the consolidated [third-party notices](THIRD-PARTY-NOTICES.md) and [asset credits](ASSET-CREDITS.md).
- Each site's footer links to `/licensing`, with the writing/media distinction and that site's homepage-cover credit. Individual article covers and body images carry their own attribution.
- Inter is distributed under the [SIL Open Font License](LICENSE-FONT.md).
