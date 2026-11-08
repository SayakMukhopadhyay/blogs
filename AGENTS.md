## Repository architecture

This npm-workspaces monorepo is the only authoritative source for `sayakm.me`, `cmdrgarud.blog`, and `garudkarmadei.blog`. Preserve the full domain-derived application names; `me` and `blog` represent top-level domains and are not removable suffixes.

Keep site-specific content, assets, and identity within the corresponding directory under `apps/`. Maintain the consolidated content licence, media-rights notice, and provenance inventory at the repository root. Put genuinely shared Astro implementation in `packages/blog-theme` and keep it server-rendered with no hydration directives or client scripts.

The sibling repositories `sayakm-me`, `cmdrgarud-blog`, and `garudkarmadei-blog` are GitHub Pages deployment endpoints. They do not store generated output. Change the source application here and let the source publishing workflow dispatch an immutable artifact to the matching destination workflow.

## Development

Use npm for dependency management and scripts. Do not introduce pnpm or another workspace manager. Run application commands from the root with `--workspace`, for example:

```console
npm run dev --workspace=@sayakm/sayakm-me
npm run check --workspace=@sayakm/sayakm-me
npm run build --workspace=@sayakm/sayakm-me
```

When starting a development server for automated work, use Astro's background mode through the selected workspace and stop it before handing work back.

## Content authoring

Follow `docs/authoring.md` for post filenames and routes, strict frontmatter, draft handling, asset placement, visible attribution, provenance inventory rows, local checks, and publication verification. Prefer Markdown; use MDX only for necessary build-time component composition, and preserve the zero-client-JavaScript contract.

## Asset provenance

Update the root `ASSET-CREDITS.md` whenever image media is added, replaced, or removed. Organize it by asset type using level-two sections and one shared table per type, with the site in the first column. Paths for site-owned assets are relative to the application identified by that column; use monorepo-relative paths only for assets outside an application directory. Record every image exactly once with its creator and source; do not infer missing provenance. Keep exact remote source URLs, where available, in the corresponding site configuration or Markdown frontmatter. Consult the root `THIRD-PARTY-NOTICES.md` for the media-rights policy.

## Deployment

Source publishing must build and validate every application before dispatching any destination. Keep the publishing workflow's push-path allowlist synchronized with every production build input; documentation, licence, provenance, lint, and formatting-only changes must not trigger deployment. Cross-repository dispatch and artifact access use the fine-grained personal access token stored as the `BLOGS_PUBLISHER_TOKEN` Actions secret. Destination repositories download the fixed artifact for their site, repackage it as a Pages artifact, and deploy it through official GitHub Pages actions without committing generated files.
