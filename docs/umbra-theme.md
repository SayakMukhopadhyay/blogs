# Umbra shared theme

The production theme follows the selected fourth design in the ignored `design-lab/` reference. The prototype remains read-only and is not a build input. All three applications remain independently deployable static exports. Original article prose, image assets, dependency versions, and publishing destinations are preserved; image-specific attribution metadata and captions follow the owner's supplied licensing policy.

## Architecture

- App-local `blogSite` configuration supplies the real name, description, domain, existing logo, and site cover. All three site covers use the common crop positioning. The existing author records supply biographies and locations. Each app's routes only bind these values and its Fumadocs source to shared layouts/pages. Attribution and site-specific crop overrides are not stored in `blogSite`.
- `layouts/home.tsx` uses the supported Fumadocs `HomeLayout` header slot. `SiteHeader` retains native active links and search triggers. The large homepage logo hands off to the compact brand after it leaves view; equivalent hidden links are inert, and focus transfers with the handoff. The skip link lands after navigation.
- The shared root retains Inter and `RootProvider`, with the selected charcoal appearance forced consistently and the theme-switch shortcut disabled. Search and its keyboard shortcut retain the Fumadocs provider. No scaffold or package installation was needed: the installed Fumadocs Core/UI 16.18.4, MDX 15.5.3, and Next 16.4.5 source provided the API reference.
- `HomeHero`, `PostRow`, and `BlogFeed` separate presentation and interaction from page composition. The feed is at most 1600px wide, alternates image placement, has no row gaps/dividers, and fades images at their outside edge. `next/image` uses proportional `object-fit` rendering. Server HTML includes every published entry (10 Sayak, 20 CMDR Garud, 1 Garud Karmadei); JavaScript progressively reveals batches of three. Without JavaScript all entries remain available. Without IntersectionObserver the manual button remains available.
- Feed counts use a small external store with session storage and an in-memory fallback. Clicking a feed link saves its scroll position. Browser Back preserves hash navigation, while explicit return links restore saved feed positions or fall back to `/#writing` for direct article visits. An explicit author hash suspends automatic reveal so the requested section stays in place; manual reveal remains available.
- Article composition remains in `pages/article.tsx`, with separate cover, contents, return, date, and share components. The post's own cover stays fixed while the opaque reading surface moves over it. Phone and reduced-motion styles use a normal-flow cover. The left rail uses the existing Fumadocs `TOCProvider` and core `TOCItem`, with one active section. Pane scrolling stays local and instant. Native MDX components and relative-link resolution are unchanged. The ending remains plain, followed by existing newer/older navigation.
- Image metadata survives the shared schema and post lookup. An article's credit comes only from its own `imageCredit` frontmatter. There are no site-wide credit defaults, per-post configuration maps, or inferred credits. Missing credits leave the article credit block absent. Each homepage cover's own credit is defined in its app's `lib/media.ts` and passed explicitly to that cover and licensing page. No media was added, replaced, or removed. See `docs/authoring.md` for the credit locations.
- Image attributions link the creator only when a creator URL was supplied; provider, original-source, and licence links remain separate. Plain-name community credits remain valid. Original photos and screenshots carry Unicode 🅭 🅯 CC BY 4.0 marks under the designated identity. Unsplash and other third-party rights remain separate. Each footer links to `/licensing`, which explains the writing's existing CC BY-NC-ND 4.0 licence, the marked original-media licence, exclusions, and the current homepage cover's credit.
- Base tokens, navigation, homepage/feed, and article styles live in separate shared stylesheets. Feed rows and articles use the shared date renderer in `components/blog/index.tsx`.

## Local preview

Run these commands from the repository root, in separate terminals:

```console
npm run dev --workspace=@sayakm/sayakm-me -- --hostname 127.0.0.1 --port 3100
npm run dev --workspace=@sayakm/cmdrgarud-blog -- --hostname 127.0.0.1 --port 3101
npm run dev --workspace=@sayakm/garudkarmadei-blog -- --hostname 127.0.0.1 --port 3102
```

Open `http://127.0.0.1:3100`, `http://127.0.0.1:3101`, and `http://127.0.0.1:3102`. Development servers can generate app-local `AGENTS.md` files; these generated files are not part of this implementation.

After building, preview an exported site with the existing `serve` dependency:

```console
npm run preview --workspace=@sayakm/sayakm-me -- --listen tcp://127.0.0.1:3100 --no-clipboard
```

Replace the workspace/port for the other identities. Stop preview servers with Ctrl+C. Servers started for automated verification are stopped at handoff.

## Verification

The original theme was verified locally on SAYAK-PC on 14 November 2026. The visual checks below describe that theme review; credit defaults and the special Garud cover crop were subsequently removed on 15 November. No commit, push, pull request, deployment, or publication is part of this work.

The 15 November cleanup and subsequent attribution follow-up passed lint, formatting, shared/application type checks, and all three static builds. The owner-supplied policy applies per-image attribution and CC BY 4.0 to 64 original photos/captures in the inventory, including 22 published covers and 34 published body captions. An audit of the exported HTML confirmed the original-image cover links, eight Unsplash cover credits, one unlinked community cover credit, and licensing footers/pages on all three sites. All 89 inventory assets remain present and recorded exactly once. Homepage credits are passed as image-specific data rather than stored in `blogSite`. The shared licensing page identifies CMDR Garud and Garud Karmadei as publishing pseudonyms of Sayak Mukhopadhyay. The [image credit review](image-credit-review.md) records the Kapwing source captions and CC exclusions for both Marie Kondo crops, along with the valid unlinked community credits. The attribution follow-up did not add or run tests or launch a new browser review. No Git commands were run; the owner's staged baseline is preserved.

| Check                          | Result                                  | Evidence or limit                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------ | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                 | Passed                                  | Full repository ESLint check.                                                                                                                                                                                                                                                                                                                                                                      |
| `npm run format:check`         | Passed                                  | Full repository Prettier check; the final record is also formatted separately.                                                                                                                                                                                                                                                                                                                     |
| `npm run check`                | Passed                                  | Shared package and all three application type checks.                                                                                                                                                                                                                                                                                                                                              |
| `npm run build`                | Passed                                  | Final static exports for Sayak, CMDR Garud, and Garud Karmadei.                                                                                                                                                                                                                                                                                                                                    |
| Exported content and assets    | Passed                                  | All 31 article files, full server-rendered feeds without hidden entries, article covers/contents/credit markup, local article image paths, search endpoints, and LLM endpoints checked directly in the final output.                                                                                                                                                                               |
| Responsive visual review       | Passed                                  | Home and representative articles for all three identities reviewed in Edge at desktop, tablet (768px), and phone (390px) sizes. No horizontal overflow observed; cover/logo image proportions retained. Phone covers use normal flow.                                                                                                                                                              |
| Navigation and contents        | Passed                                  | Home/article navigation, native search results, tags, active contents/hash links, sticky left rail, manual keyboard reveal, automatic reveal, counts/end states, single-entry ending, direct-article return fallback, and restored feed counts checked. Browser Back from `/#writing` returned to the same 566px scroll position. The author anchor remains visible without automatic feed growth. |
| Keyboard accessibility         | Passed                                  | Skip link focused the content wrapper after navigation. Compact brand has an accessible name on phones. PageDown from the focused hero transferred focus to the visible compact home link. Hidden brand equivalents are inert.                                                                                                                                                                     |
| Fixed cover movement           | Passed                                  | Desktop cover stayed at 76px while the reading surface moved from 414px to -360px during scrolling.                                                                                                                                                                                                                                                                                                |
| Reduced motion                 | Source-verified; live emulation not run | CSS switches the cover to normal flow and removes transitions; the scroll button checks the motion preference and uses instant scrolling. Contents-pane updates are instant. The available browser API exposed viewport overrides but no media-emulation control.                                                                                                                                  |
| Observer-disabled browser      | Not run                                 | Manual reveal was exercised with the keyboard; the explicit IntersectionObserver-availability guard and server-rendered all-entry fallback were inspected.                                                                                                                                                                                                                                         |
| Deployment/hosted verification | Not run                                 | Local-only work; no publishing was authorized.                                                                                                                                                                                                                                                                                                                                                     |

The final static preview exposed a framework issue in the installed Next 16.4.5 Windows exporter: some background page-data prefetch requests return 404. `node_modules/next/dist/export/index.js` collects segment paths with `path.relative()` (line 807), then prepends `/` without normalizing Windows backslashes (line 757). The segment filename encoder only replaces forward slashes. For example, the output contains `out/__next.!KGhvbWUp/__PAGE__.txt`, while the browser requests the flat filename `__next.!KGhvbWUp.__PAGE__.txt`. The same mismatch was observed in all three apps and does not depend on theme code. Tree prefetch files work. Next can fall back to fetching the route's existing `.txt` data on navigation; a prefetch 404 alone does not imply a full document reload. Actual article navigation succeeded in the final preview. The dependency was not patched or upgraded; Linux/hosted behavior was not tested here.

All preview servers started for these checks were stopped. The temporary responsive viewport override was reset. No packages were installed and the dependency lockfile is unchanged.

## Original theme files

Paths are relative to this repository. This list records the original theme implementation. The attribution follow-up also adds app-local cover metadata and licensing routes, shared licensing components/styles, and the media-license document, and updates image metadata/captions and the provenance records. Staging and commits remain under the owner's control.

```text
AGENTS.md
README.md
apps/cmdrgarud-blog/app/(blogs)/[slug]/page.tsx
apps/cmdrgarud-blog/app/(blogs)/layout.tsx
apps/cmdrgarud-blog/app/(home)/layout.tsx
apps/cmdrgarud-blog/app/(home)/page.tsx
apps/cmdrgarud-blog/lib/shared.ts
apps/garudkarmadei-blog/app/(blogs)/[slug]/page.tsx
apps/garudkarmadei-blog/app/(blogs)/layout.tsx
apps/garudkarmadei-blog/app/(home)/layout.tsx
apps/garudkarmadei-blog/app/(home)/page.tsx
apps/garudkarmadei-blog/lib/shared.ts
apps/sayakm-me/app/(blogs)/[slug]/page.tsx
apps/sayakm-me/app/(blogs)/layout.tsx
apps/sayakm-me/app/(home)/layout.tsx
apps/sayakm-me/app/(home)/page.tsx
apps/sayakm-me/lib/shared.ts
docs/authoring.md
docs/image-credit-review.md
docs/umbra-theme.md
packages/blog-theme/components/blog/article-contents.tsx
packages/blog-theme/components/blog/article-cover.tsx
packages/blog-theme/components/blog/back-to-writing.tsx
packages/blog-theme/components/blog/feed.tsx
packages/blog-theme/components/blog/home-hero.tsx
packages/blog-theme/components/blog/post-row.tsx
packages/blog-theme/components/blog/share.tsx
packages/blog-theme/components/image-credit.tsx
packages/blog-theme/components/provider.tsx
packages/blog-theme/components/scroll-control.tsx
packages/blog-theme/components/site-footer.tsx
packages/blog-theme/components/site-header.tsx
packages/blog-theme/layouts/blog.tsx
packages/blog-theme/layouts/home.tsx
packages/blog-theme/layouts/layout.tsx
packages/blog-theme/lib/blog.ts
packages/blog-theme/lib/feed-state.ts
packages/blog-theme/lib/layout.shared.tsx
packages/blog-theme/lib/site.ts
packages/blog-theme/package.json
packages/blog-theme/pages/article.tsx
packages/blog-theme/pages/home.tsx
packages/blog-theme/styles/article.css
packages/blog-theme/styles/global.css
packages/blog-theme/styles/home.css
packages/blog-theme/styles/navigation.css
```
