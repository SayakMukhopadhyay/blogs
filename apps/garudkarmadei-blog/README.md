# garudkarmadei.blog

Astro-native static successor to the former Ghost site. Content is validated Markdown, and the production build contains no client-side JavaScript.

## Commands

- `npm ci` (from the monorepo root) — install the exact workspace dependency versions
- `npm run dev --workspace=garudkarmadei-blog` — start the local development server
- `npm run check --workspace=garudkarmadei-blog` — run Astro and TypeScript diagnostics
- `npm run build --workspace=garudkarmadei-blog` — run diagnostics and create the static production build

Canonical URLs, RSS, and sitemap generation remain configured for the complete production domain. Publishing is orchestrated by the monorepo workflows.

## Licensing

This repository deliberately separates software, written content, and media rights:

- Original software and configuration are available under the monorepo [MIT License](../../LICENSE-CODE.md).
- Original written content is available under [CC BY-NC-ND 4.0](LICENSE-CONTENT.md).
- Images, artwork, branding, game screenshots, and third-party material are excluded from those grants. Legal boundaries are documented in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md), with per-asset provenance in [ASSET-CREDITS.md](ASSET-CREDITS.md).
