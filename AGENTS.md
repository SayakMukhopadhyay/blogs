## Repository architecture

This npm-workspaces monorepo is the only authoritative source for `sayakm.me`, `cmdrgarud.blog`, and `garudkarmadei.blog`. Preserve the full domain-derived application names; `me` and `blog` represent top-level domains and are not removable suffixes.

Keep site-specific content, assets, and identity within the corresponding directory under `apps/`. The three production applications use root-level `app/`, `lib/`, `content/`, and `public/` directories. Store all site images under `public/images/`, grouped into `blog/`, `site/`, and `pages/`, and reference them with root-relative `/images/...` URLs. Keep downloadable documents in `public/files/`. Do not add an application `src/` directory. Put common layout, components, styling, schemas, and content/rendering helpers in `packages/blog-theme`. Keep each application independently deployable. Maintain the consolidated content licence, media-rights notice, and provenance inventory at the repository root.

Keep application routes as thin framework entry points. Shared document setup, page composition, data lookup, and search/Markdown endpoint behavior belong in the theme package. Use the selected Umbra presentation with Inter typography and a neutral charcoal palette. Keep Fumadocs providers, supported layout slots, native MDX rendering, search, and contents tracking. Separate components, page composition, data helpers, and styles; keep identity configuration app-local. The ignored design-lab folder is a read-only visual reference, not production source. Do not port Astro functionality or add optional enhancements unless explicitly requested. See [Repository layout](README.md#repository-layout) for the current structure.

The sibling repositories `sayakm-me`, `cmdrgarud-blog`, and `garudkarmadei-blog` are GitHub Pages deployment endpoints. They do not store generated output. Change the source application here and let the source publishing workflow dispatch an immutable artifact to the matching destination workflow.

## Documentation

Keep enduring repository documentation in `README.md`. Do not create a separate `docs/` directory or add historical implementation and verification logs. Maintain licence text, third-party notices, and asset provenance in their existing root files.

## Development

Use npm for dependency management and scripts. Do not introduce pnpm or another workspace manager. Run application commands from the root with `--workspace`, for example:

```console
npm run dev --workspace=@sayakm/sayakm-me
npm run check --workspace=@sayakm/sayakm-me
npm run build --workspace=@sayakm/sayakm-me
```

Run development servers through the selected workspace, using a distinct port when running several applications. Stop servers started for automated work before handing work back. Production output is in each application's `out/` directory.

Root `check` and `build` commands cover the three production applications and the shared package as appropriate. `apps/sample-blog` is a reference workspace, outside those commands.

## Content authoring

Follow [Authoring](README.md#authoring) for frontmatter, asset placement, and provenance inventory rows, and [Local development](README.md#local-development) for checks. Publish posts only from `content/blog/`. Keep unfinished posts in uncompiled `content/drafts/`. Standalone documents compile separately from `content/pages/` and receive root routes through each application's shared `[slug]` entry point. App-local `blogSite.pages` navigation derives from that application's `pageSource`. Do not create one application route file per document. Use the sample's native Markdown/MDX support without compatibility renderers.

Use sample-based blog and tag routes, static search, and generated LLM text. Define the separate blog and standalone-page collections once in `packages/blog-theme/lib/source.ts` with Fumadocs' config-file API. Each application's `source.config.ts` re-exports those collections; its `lib/source.ts` binds app-local generated documents through the shared source factory. Standalone pages remain outside blog feeds, tags, article navigation, and the existing blog search/LLM endpoints. Follow the sample's `lib/layout.shared.tsx` and `lib/shared.ts` responsibilities. Do not duplicate collection options across applications.

## Asset provenance

Update the root `ASSET-CREDITS.md` whenever image media is added, replaced, or removed. Organize it by asset type using level-two sections and one shared table per type, with the site in the first column. Paths for site-owned assets are relative to the application identified by that column; use monorepo-relative paths only for assets outside an application directory. Record every image exactly once with its creator and source; do not infer missing provenance. Keep exact remote source URLs, where available, in the corresponding site configuration or Markdown frontmatter. Consult the root `THIRD-PARTY-NOTICES.md` for the media-rights policy.

## Deployment

Source publishing must build and validate every application before dispatching any destination. Keep the publishing workflow's push-path allowlist synchronized with every production build input; documentation, licence, provenance, lint, and formatting-only changes must not trigger deployment. Cross-repository dispatch and artifact access use the fine-grained personal access token stored as the `BLOGS_PUBLISHER_TOKEN` Actions secret. Destination repositories download the fixed artifact for their site, repackage it as a Pages artifact, and deploy it through official GitHub Pages actions without committing generated files.
