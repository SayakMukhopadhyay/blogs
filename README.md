# Blogs

Authoritative source monorepo for the three Astro sites:

- `apps/sayakm-me` publishes to [sayakm.me](https://sayakm.me).
- `apps/cmdrgarud-blog` publishes to [cmdrgarud.blog](https://cmdrgarud.blog).
- `apps/garudkarmadei-blog` publishes to [garudkarmadei.blog](https://garudkarmadei.blog).

The applications share build-time, server-rendered Astro code through the private `@blogs/blog-theme` workspace. Generated production output is committed by GitHub Actions to the corresponding destination repositories and deployed there with GitHub Pages.

See [GitHub Pages deployment](docs/deployment.md) for the publishing architecture, GitHub App permissions, repository configuration, and destination contract.

## Local development

Use the installed npm executable from the repository root:

```console
npm ci
npm run dev --workspace=sayakm-me
```

Replace the workspace name with `cmdrgarud-blog` or `garudkarmadei-blog` as needed.

Run all diagnostics or production builds with `npm run check` and `npm run build`. The application manifests retain their exact Astro dependency contracts, while the repository root owns the single npm lockfile.

## Licensing

- Shared and application software is available under the [MIT License](LICENSE-CODE.md).
- Each application keeps its own written-content licence, media-rights notice, and asset-provenance inventory.
- The bundled Atkinson Hyperlegible font is distributed under the [SIL Open Font License](LICENSE-FONT.md).
