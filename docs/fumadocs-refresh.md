# Fumadocs blog migration

The three production blogs follow the unchanged `apps/sample-blog` behavior. Shared components, page composition, content helpers and styling live in `packages/blog-theme`; application routes bind their local sources and identity.

The baseline includes blog listings, articles, tag browsing, static search, the sample's table of contents and sharing panel, newer/older navigation, and generated LLM text. Astro-specific UI, custom sharing states, article-cover/caption/credit rendering, standalone-page routing, custom metadata fallbacks and Markdown compatibility plugins are removed.

## Shared setup

`lib/blog.ts`, `lib/cn.ts`, `lib/merge-refs.ts` and the blog/MDX components use the sample implementation. Each shared page composition has its own file under `pages/`: `home.tsx`, `article.tsx`, `tags.tsx` and `tag.tsx`. Like the sample, these modules export a default `Page` and their corresponding `metadata`, `generateMetadata` or `generateStaticParams`. Application routes bind local sources and authors to those exports. Search and text handlers live under `routes/`.

`layouts/layout.tsx` contains the root document layout. `layouts/home.tsx` and `layouts/blog.tsx` wrap Fumadocs' `HomeLayout` separately for the `(home)` and `(blogs)` route groups, so either layout can be customized independently across all three sites. `lib/layout.shared.tsx` holds the sample's layout options, accepting each application's `appName`. `lib/shared.ts` contains the sample-shaped `gitConfig` and Markdown URL helper. Each application's `lib/shared.ts` holds its name, description and URL, and its `lib/source.ts` exports `blogSource`, `blogAuthors` and `blogLlms`.

Each app re-exports the shared blog collection from `source.config.ts`, then binds its generated documents through the source factory in the theme's `lib/source.ts`. The collection uses Fumadocs' config-file API and default compiler options. Only `content/blog/` is compiled.

The theme's one-line `app/layout.ts` entry supports package-local `next typegen`. Its local `next.config.ts` limits route discovery to `.ts` files so the shared `.tsx` page compositions are excluded. The shared root layout uses `LayoutProps<'/'>` directly. Production apps re-export that layout and supply site metadata. Inter, neutral Fumadocs CSS and system-theme behavior follow the sample. The CSS is shared at `styles/global.css`.

## Why content is imported from a generated file

Each application's `lib/source.ts` imports `blog` from `@/.source/server` because the collection is defined once in the shared theme with `fumadocs-mdx/config`. The application's `source.config.ts` re-exports that definition. During Next setup, Fumadocs' `createMDX()` scans the application's `content/blog/` directory and generates `.source/server.ts` with explicit content imports and collection entries. The application passes those entries to the shared `createContentSources()` factory. Generation runs before application compilation; `.source/` is Git-ignored, while configuration and content files are maintained inputs.

Fumadocs MDX 15.5.3 prevents replacing this with a single shared Macro API declaration:

- The macro collector rejects declarations outside the consuming application's root. A declaration in `packages/blog-theme` therefore fails even when the bundler transforms that package. `macro.include` and `transpilePackages` do not override this check.
- The macro transformer requires an inline options object and literal structural options such as `type`, `dir`, `files` and `async`. It rejects both `defineCollections(importedOptions)` and spreading imported options into the argument. Imported values for `schema` and `postprocess` are supported, but the complete options object cannot be centralized that way.

App-local macro declarations work, as in the sample, but repeat the collection declaration across all three applications. We retain the Config API and generated imports to keep the full collection definition shared. Revisit this choice if a future Fumadocs version supports shared macro declarations or imported options objects.

## Retained inputs

All 33 post bodies, three standalone page bodies and existing media remain in the repository. The two unpublished posts are under uncompiled `content/drafts/`; retained standalone pages remain under uncompiled `content/pages/`.

The 31 published dates use the sample's `YYYY-MM-DD` format. All site images live under `public/images/`, grouped into `blog/`, `site/`, and `pages/`, with root-relative `/images/...` URLs in content, author data and metadata. Image bytes and provenance are retained. The Kubernetes article uses native MDX; its unsupported `configuration` fence label is now `text`, with code contents unchanged. A link to the deferred Nebula Visit Log is now plain text.

Site names, descriptions, author identities and repository links remain local data. Navigation follows the sample's Blog/Tags layout.

## Static routes

All three applications include `tags/page.tsx` and `tags/[tag]/page.tsx`. Archive parameters come from the published posts' tags. Garud currently has no tags, so its archive returns an empty parameter set; Next 16.4.5 rejects that during static export. The route remains in source, and its production build is blocked until it has a tag path or that framework limitation is addressed.

App builds run plain `next build`. There are no custom verification scripts or test suite. The sample workspace is excluded from production commands and remains unchanged by this cleanup. No commit, push, pull request or deployment is performed.
