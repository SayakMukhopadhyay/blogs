## Repository architecture

This repository is the authoritative source for `sayakm.me`, `cmdrgarud.blog`, and `garudkarmadei.blog`. One root Next.js/Fumadocs app builds each site by profile. Preserve the full domain-derived profile IDs.

Keep each site's writing and assets under `content/<profile>/` and its identity in `lib/profiles.ts`. Store images in the profile's `public/images/`, grouped into `blog/`, `site/`, and `pages/`. Use root-relative `/images/...` URLs. Keep downloads in the profile's `public/files/`. Development serves assets from the selected profile's `public/` directory. For static exports, Next links the Git-ignored root `public/` to that directory. Keep independent static builds and deployment targets per site. Maintain the consolidated content licence, media-rights notice, and provenance inventory at the repository root.

Use the root `app/` for Next routes and page composition, `components/` for reusable UI, and `lib/` for schemas and data helpers. Import app-wide CSS from `app/global.css` and keep component-specific styles beside their components. Use the Umbra presentation with Inter typography and a neutral charcoal palette. Keep Fumadocs providers, supported layout slots, native MDX rendering, search, and contents tracking. Do not port Astro functionality or add optional enhancements unless explicitly requested. See [Repository layout](README.md#repository-layout).

The sibling repositories `sayakm-me`, `cmdrgarud-blog`, and `garudkarmadei-blog` are legacy GitHub Pages endpoints. Keep all application changes in this monorepo and follow the [cutover and decommissioning instructions](README.md#complete-the-cutover) to retire the old deployments.

## Documentation

Keep enduring repository documentation in `README.md`. Do not create a separate `docs/` directory or add historical implementation and verification logs. Maintain licence text, third-party notices, and asset provenance in their existing root files.

## Development

Use npm for dependency management. Set `BLOG_SITE` to an explicit profile in the shell, IDE run configuration, or root `.env.local`.

```console
npm run dev
npm run types:check
npm run build
```

Run each development profile in its own terminal with a distinct `BLOG_SITE`. Next chooses an available port and writes profile-specific Next and Fumadocs output. Run static exports and type checks for one profile at a time. Stop servers started for automated work before handing work back. Each production build exports the selected site to the root `out/`.

## Content authoring

Follow [Authoring](README.md#authoring) for frontmatter, asset placement, and provenance. Store posts in the profile's `blog/` and standalone pages in `pages/`. Mark unfinished documents with `draft: true` at their eventual path. Production collection generation excludes drafts. Standalone documents receive root routes through the shared `[slug]` entry point and navigation derives from the selected `pageSource`.

Use native Fumadocs Markdown/MDX support, blog and tag routes, static search, and generated LLM text. Define the two profile-selected collections in `source.config.ts` and bind their generated documents in `lib/source.ts`. Standalone pages have their own source and navigation. Blog feeds, tags, article navigation, search, and LLM endpoints use the post collection.

## Asset provenance

Update the root `ASSET-CREDITS.md` whenever image media is added, replaced, or removed. Organize it by asset type using level-two sections and one shared table per type, with the site in the first column. Paths for site-owned assets are relative to the profile directory identified by that column. Use repository-relative paths for shared assets. Record every image exactly once with its verified creator and source. Keep exact remote source URLs, where available, in the corresponding site configuration or Markdown frontmatter. Consult the root `THIRD-PARTY-NOTICES.md` for the media-rights policy.

## Deployment

Build and validate each selected profile before publishing its private image to the personal Azure Container Registry. Promote each published tag to Landscape independently and serialize the GitOps writes. Verify that Kubernetes pulls the images and completes their rollouts before switching DNS. Keep all three sites accessible anonymously. Keep delivery change detection aligned with production build inputs.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
