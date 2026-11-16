# Blogs

Authoritative source monorepo for three Next.js/Fumadocs blogs:

- `apps/sayakm-me` publishes to [sayakm.me](https://sayakm.me).
- `apps/cmdrgarud-blog` publishes to [cmdrgarud.blog](https://cmdrgarud.blog).
- `apps/garudkarmadei-blog` publishes to [garudkarmadei.blog](https://garudkarmadei.blog).

Each application uses root-level `app/`, `lib/`, `content/`, and `public/` directories, without an application `src/` directory. Images live in `public/images/` and use `/images/...` URLs; downloadable documents live in `public/files/`. The private `@sayakm/blog-theme` workspace shares the layout, components, styling, content schema, and rendering helpers. Each application owns its writing, media, author, and branding and builds an independent Next.js static export in `out/`.

The shared Umbra theme provides image-led homepages, progressively revealed writing, articles with a fixed cover and active contents, tag browsing, static search, sharing controls, and generated LLM text. Each site retains its own identity, images, and published collection. Only `content/blog/` is compiled; unfinished posts and retained standalone pages remain outside that collection. Fumadocs uses its default Markdown and MDX compiler. See the [Umbra implementation record](docs/umbra-theme.md) for architecture, preview commands, changed files, and verification limits.

GitHub Actions validates and builds the applications and dispatches their immutable artifacts to the corresponding Pages destination repositories. See [GitHub Pages deployment](docs/deployment.md) for the workflow and [Authoring posts](docs/authoring.md) for content and provenance guidance.

Each site also generates an RSS feed at `/rss.xml`, linked from its footer and page metadata. See [RSS feeds](docs/rss.md) for the feed contents and implementation.

## Local development

From the repository root:

```console
npm ci
npm run dev --workspace=@sayakm/sayakm-me
```

Replace the workspace name with `@sayakm/cmdrgarud-blog` or `@sayakm/garudkarmadei-blog` as needed. Pass a different port to run multiple development servers, for example `npm run dev --workspace=@sayakm/cmdrgarud-blog -- --port 3001`.

The sample workspace is a separate reference; production commands target the three sites and their shared package. Validate all production applications from the root:

```console
npm run check
npm run lint
npm run format:check
npm run build
```

For one site, use `npm run build --workspace=@sayakm/sayakm-me`. See the [refresh record](docs/fumadocs-refresh.md) for decisions and verification evidence.

## Licensing

- Shared and application software is available under the [MIT License](LICENSE-CODE.md).
- Original written content is available under [CC BY-NC-ND 4.0](LICENSE-CONTENT.md).
- Original photos and screenshots marked 🅭 🅯 are available under [CC BY 4.0](LICENSE-MEDIA.md), with attribution to the appropriate author identity.
- Third-party images retain their supplied rights and licences. Branding, artwork, and downloadable documents are excluded from the writing and original-media grants. See the consolidated [third-party notices](THIRD-PARTY-NOTICES.md) and [asset credits](ASSET-CREDITS.md).
- Each site's footer links to `/licensing`, with the writing/media distinction and that site's homepage-cover credit. Individual article covers and body images carry their own attribution.
- Inter is distributed under the [SIL Open Font License](LICENSE-FONT.md).
