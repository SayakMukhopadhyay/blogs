# Blogs

Authoritative source monorepo for the three Astro sites:

- `apps/sayakm-me` publishes to [sayakm.me](https://sayakm.me).
- `apps/cmdrgarud-blog` publishes to [cmdrgarud.blog](https://cmdrgarud.blog).
- `apps/garudkarmadei-blog` publishes to [garudkarmadei.blog](https://garudkarmadei.blog).

The applications share build-time, server-rendered Astro code through the private `@sayakm/blog-theme` workspace. GitHub Actions builds each application once, sends its immutable artifact to the corresponding destination repository, and deploys it there with GitHub Pages. Generated output is never committed.

See [GitHub Pages deployment](docs/deployment.md) for the publishing architecture, fine-grained personal access token permissions, repository configuration, and destination contract.

See [Authoring posts](docs/authoring.md) for the content schema, asset placement and attribution rules, draft workflow, local checks, and publication process.

## Local development

Use the installed npm executable from the repository root:

```console
npm ci
npm run dev --workspace=@sayakm/sayakm-me
```

Replace the workspace name with `@sayakm/cmdrgarud-blog` or `@sayakm/garudkarmadei-blog` as needed.

`apps/sample-blog` is a Next.js and Fumadocs static-export experiment in the
`@sayakm/sample-blog` workspace. Run it with
`npm run dev --workspace=@sayakm/sample-blog` from this root. See its
[README](apps/sample-blog/README.md) for checks and a static preview. It is not part
of the three production sites' deployment workflows.

Run all diagnostics or production builds with `npm run check` and `npm run build`. The application manifests retain their exact Astro dependency contracts, while the repository root owns the single npm lockfile.

Run the repository-wide code-quality tools from the root:

```console
npm run lint
npm run lint:fix
npm run format:check
npm run format
```

ESLint checks JavaScript, TypeScript, and Astro components. Prettier formats the repository's code and configuration files with the Astro plugin. Migrated blog posts and standalone Markdown pages are intentionally excluded so formatting cannot rewrite published prose.

## Licensing

- Shared and application software is available under the [MIT License](LICENSE-CODE.md).
- Original written content is available under [CC BY-NC-ND 4.0](LICENSE-CONTENT.md).
- Images, artwork, branding, downloadable documents, and third-party material are excluded from those grants. See the consolidated [third-party notices](THIRD-PARTY-NOTICES.md) and [asset credits](ASSET-CREDITS.md).
- The bundled Atkinson Hyperlegible font is distributed under the [SIL Open Font License](LICENSE-FONT.md).
