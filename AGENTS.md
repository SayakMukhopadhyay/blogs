## Repository architecture

This npm-workspaces monorepo is the only authoritative source for `sayakm.me`, `cmdrgarud.blog`, and `garudkarmadei.blog`. Preserve the full domain-derived application names; `me` and `blog` represent top-level domains and are not removable suffixes.

Keep site-specific content, assets, identity, credits, notices, and content licences within the corresponding directory under `apps/`. Put genuinely shared Astro implementation in `packages/blog-theme` and keep it server-rendered with no hydration directives or client scripts.

The sibling repositories `sayakm-me`, `cmdrgarud-blog`, and `garudkarmadei-blog` are generated-output GitHub Pages destinations. Do not edit their `site/` directories manually; change the source application and let the source publishing workflow update them.

## Development

Use npm for dependency management and scripts. Do not introduce pnpm or another workspace manager. Run application commands from the root with `--workspace`, for example:

```console
npm run dev --workspace=sayakm-me
npm run check --workspace=sayakm-me
npm run build --workspace=sayakm-me
```

When starting a development server for automated work, use Astro's background mode through the selected workspace and stop it before handing work back.

## Asset provenance

Update the application's `ASSET-CREDITS.md` whenever image media is added, replaced, or removed. Record every image exactly once with its creator and source; do not infer missing provenance. Keep exact remote source URLs, where available, in the corresponding site configuration or Markdown frontmatter. Consult the application's `THIRD-PARTY-NOTICES.md` for its media-rights policy.

## Deployment

Source publishing must build and validate every application before modifying any destination. Cross-repository writes use a least-privilege GitHub App that can write repository contents but cannot modify workflows. Destination repositories deploy only their committed `site/` directory through official GitHub Pages actions.

