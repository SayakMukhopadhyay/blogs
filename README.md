# Blogs

Authoritative source monorepo for three Next.js/Fumadocs blogs:

- `apps/sayakm-me` publishes to [sayakm.me](https://sayakm.me).
- `apps/cmdrgarud-blog` publishes to [cmdrgarud.blog](https://cmdrgarud.blog).
- `apps/garudkarmadei-blog` publishes to [garudkarmadei.blog](https://garudkarmadei.blog).

Each application uses root-level `app/`, `lib/`, `content/`, and `public/` directories, without an application `src/` directory. Images live in `public/images/` and use `/images/...` URLs; downloadable documents live in `public/files/`. The private `@sayakm/blog-theme` workspace shares the layout, components, styling, content schema, and rendering helpers. Each application owns its writing, media, author, and branding and builds an independent Next.js static export in `out/`.

The sites provide the sample's post listing, articles, tag browsing, static search, table of contents and sharing controls, and generated LLM text. Only `content/blog/` is compiled; unfinished posts and retained standalone pages remain outside that collection. Fumadocs uses its default Markdown and MDX compiler.

GitHub Actions validates and builds the applications and dispatches their immutable artifacts to the corresponding Pages destination repositories. See [GitHub Pages deployment](docs/deployment.md) for the workflow and [Authoring posts](docs/authoring.md) for content and provenance guidance.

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
- Images, artwork, branding, downloadable documents, and third-party material are excluded from those grants. See the consolidated [third-party notices](THIRD-PARTY-NOTICES.md) and [asset credits](ASSET-CREDITS.md).
- Inter is distributed under the [SIL Open Font License](LICENSE-FONT.md).
