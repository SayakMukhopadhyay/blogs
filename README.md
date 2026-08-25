# Blogs

Authoritative source monorepo for the three Astro sites:

- `apps/sayakm-me` publishes to [sayakm.me](https://sayakm.me).
- `apps/cmdrgarud-blog` publishes to [cmdrgarud.blog](https://cmdrgarud.blog).
- `apps/garudkarmadei-blog` publishes to [garudkarmadei.blog](https://garudkarmadei.blog).

The applications share build-time Astro code through npm workspaces. Generated production output is committed by GitHub Actions to the corresponding destination repositories and deployed there with GitHub Pages.

## Local development

Use the installed npm executable from the repository root:

```console
npm ci
npm run dev --workspace=sayakm-me
```

Replace the workspace name with `cmdrgarud-blog` or `garudkarmadei-blog` as needed.

