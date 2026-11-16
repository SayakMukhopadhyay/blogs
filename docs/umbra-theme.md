# Umbra shared theme

The production theme follows the selected fourth design in the ignored `design-lab/` reference. The prototype remains read-only and is not a build input. All three applications remain independently deployable static exports. Original article prose, image assets, dependency versions, and publishing destinations are preserved; image-specific attribution metadata and captions follow the owner's supplied licensing policy.

## Architecture

- Homepages and articles compose two shared shells. `Hero` owns the image backdrop, copy frame, credit and scroll refs/controller; `HomeHero` supplies site branding and its responsive logo/text arrangement, while `ArticleHero` supplies the article introduction and retains its image-less fallback. `ContentShell` owns the shared 1600px content width, responsive margins, stacking and optional hero overlap. Its homepage surface is transparent; the article uses an opaque full-width surface around the constrained reading region. Feed, contents, MDX body and article navigation remain page-specific children. The footer stays once in the existing Fumadocs outer layout, and route groups are unchanged.
- App-local `blogSite` configuration supplies the real name, description, domain, existing logo, site cover, and standalone-page navigation entries. All three site covers use the common crop positioning. The existing author records supply biographies and locations. Each app's routes only bind these values and its Fumadocs sources to shared layouts/pages. Attribution and site-specific crop overrides are not stored in `blogSite`.
- `layouts/home.tsx` uses the supported Fumadocs `HomeLayout` header slot. `SiteHeader` keeps each site's configured page links beside search on the right at every scroll position, including over the transparent homepage top. Scrolling eases in an acrylic-like tinted and blurred surface, with a nearly opaque fallback when backdrop filtering is unsupported. The compact image-only home logo eases in on the left after the large hero logo leaves view, and is present immediately on other routes. Hidden logo equivalents are inert, with focus transferred between them; page links remain accessible throughout. The generic Writing/Author/Tags links, domain badge, and website-name text are absent. The skip link lands after navigation.
- The shared root retains Inter and `RootProvider`, with the selected charcoal appearance forced consistently and the theme-switch shortcut disabled. Search and its keyboard shortcut retain the Fumadocs provider. No scaffold or package installation was needed: the installed Fumadocs Core/UI 16.18.4, MDX 15.5.3, and Next 16.4.5 source provided the API reference.
- `HomeHero`, `FeaturedPost`, `PostRow`, and `BlogFeed` separate presentation and interaction from page composition. The writing region is at most 1600px wide. An optional `featured: true` post appears in a separate framed block after the site hero, with equal text/image columns and a visible Featured label; phones stack the image above the text. The selected post is omitted from the regular homepage feed, while other content consumers retain the full post list. The shared homepage validates the complete per-blog list during prerender, so multiple featured posts fail the production build with their URLs.
- With motion enabled, the homepage fixes its image/shade layer and logo/title/bio/location at their original measured positions while the writing scrolls over them. Scrolling changes only their opacity. The copy's fade uses 1.5 times the initial gap to the first post, capped to finish before the cover; the cover finishes fading when that post reaches the toolbar. Measurements follow actual content and toolbar geometry. The hero and copy retain their flow space, and attribution links remain in normal flow. Short viewports that cannot contain the copy, reduced-motion, print and no-JavaScript views retain the ordinary unfaded hero. The header's existing logo focus handoff also responds to the hero-copy fade completing.
- The regular feed alternates image placement, has no row gaps/dividers, and fades images at their outside edge. `next/image` uses proportional `object-fit` rendering. Server HTML includes every published entry, including the separately rendered feature when selected (10 Sayak, 20 CMDR Garud, 1 Garud Karmadei); JavaScript progressively reveals regular entries in batches of three. Without JavaScript all entries remain available. Without IntersectionObserver the manual button remains available.
- Feed counts use a small external store with session storage and an in-memory fallback, preserving how many entries have been revealed. Browser Back retains native scroll restoration. Article return links and their custom scroll-coordinate saving/restoration have been removed. Manual reveal remains available when entries remain; its controls disappear when the feed is exhausted. Post titles are level-two headings beneath the homepage title, and the writing region has a nonvisual accessible label.
- Article composition remains in `pages/article.tsx`, with separate hero, contents and share components. `ArticleHero` places the post's title, description, tags, author/date and icon-only Share control over its image. It shares the homepage's crop, gradients, fixed layers, independent copy/image fades and inside-image credit placement. Both the article introduction and reading region use the homepage's 1600px content width and responsive margins; the centred reading body sits between the author rail and the contents rail. Short viewports that cannot contain the copy, reduced-motion, print and no-JavaScript views retain normal flow. Image-less articles retain their introduction without a cover or overlap. The right rail uses the existing Fumadocs `TOCProvider` and core `TOCItem`, with one active section. Pane scrolling stays local and instant. Native MDX components and relative-link resolution are unchanged. The ending remains plain, followed by existing newer/older navigation.
- Image metadata survives the shared schema and post lookup. Article, featured and regular homepage post-image credits come only from that post's own `imageCredit` frontmatter. Featured and regular images share the same responsive attribution overlay, with independent image/article and creator/source/licence links. There are no site-wide credit defaults, per-post configuration maps, or inferred credits. Missing credits leave the credit block absent. Each homepage cover's own credit is defined in its app's `lib/media.ts` and passed explicitly to that cover and licensing page. No media was added, replaced, or removed. See `docs/authoring.md` for the credit locations.
- Image attributions link the creator only when a creator URL was supplied; provider, original-source, and licence links remain separate. Plain-name community credits remain valid. Original photos and screenshots carry Unicode 🅭 🅯 CC BY 4.0 marks under the designated identity. Unsplash and other third-party rights remain separate. Each footer links to `/licensing`, which explains the writing's existing CC BY-NC-ND 4.0 licence, the marked original-media licence, exclusions, and the current homepage cover's credit.
- Element styling uses Tailwind utilities in the shared components and pages. Reused utility compositions live in `lib/styles.ts`. All custom CSS stays under `styles/`: `global.css` holds theme tokens, Tailwind configuration, and global accessibility/browser rules; `hero.css` uses native nesting for the shared hero crop, gradients and pinned copy/backdrop layers. Feed rows and articles use the shared date renderer in `components/blog/index.tsx`.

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

## Tailwind styling refactor — 15 November 2026

The styling refactor replaces element-specific CSS for the header/footer, homepage/feed, articles/contents, image credits, licensing page, and scroll controls with Tailwind utilities. Component boundaries, content, and `BlogDate` in `components/blog/index.tsx` are preserved. The scroll control locates the header through `data-site-header` rather than a styling class.

The remaining hero CSS uses native nesting inside `styles/home.css`; there are no CSS Modules or component-local stylesheets. Keeping the shared crop calculations and layered gradients together makes their relationship readable. Global exceptions cover the charcoal theme, responsive header-height variable, focus/selection/link defaults, reduced-motion rules, and the search dialog's body-scroll compensation. The initial conversion preserved the original inclusive 1100, 900, 700, 600, and 460px boundaries; the standard-breakpoint follow-up below supersedes those custom variants. The symbol font is a Tailwind theme token.

| Check                          | Result          | Evidence or limit                                                                                                                                                                                                                                                                                                                 |
| ------------------------------ | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lint, formatting, and types    | Passed          | Root `npm run lint`, `npm run format:check`, and `npm run check`.                                                                                                                                                                                                                                                                 |
| Production builds              | Passed          | Root `npm run build` exported all three production sites.                                                                                                                                                                                                                                                                         |
| Before/after layout comparison | Passed          | 44 viewport/page cases: home, article, licensing, and tags for all three identities at 1440px and 390px, plus Sayak home/article at each breakpoint and one pixel above it. Sampled visible-element geometry and computed styles matched; no horizontal overflow was measured. This is not a pixel-by-pixel screenshot assertion. |
| Interactions and keyboard      | Passed          | Automatic/manual feed reveal, the 20-entry and single-entry endings, restored feed positions via return links and browser Back, hero/header brand handoff, skip-link focus, mobile scroll controls, contents disclosure/tracking and pane scrolling, search results/dismissal, and tags navigation.                               |
| Reduced motion and print       | Source-verified | Tailwind variants and remaining motion rules were inspected. Live media emulation was unavailable in the browser API.                                                                                                                                                                                                             |
| Automated tests                | Not run         | No existing test suite was present; no tests were added for this styling refactor.                                                                                                                                                                                                                                                |
| Deployment/hosted verification | Not run         | Local previews only.                                                                                                                                                                                                                                                                                                              |

No packages were installed. The dependency lockfile is unchanged. Refactor changes are left uncommitted for review; no commit, amendment, history rewrite, push, or publication was performed during this refactor. Local preview servers and the isolated comparison export were cleaned up after verification.

## Standard responsive breakpoints — 15 November 2026

The follow-up replaces every custom viewport cutoff in the shared theme with Tailwind's default responsive variants. The layout stages remain distinct:

| Previous cutoff | Standard replacement           | Layout stage                                                     |
| --------------- | ------------------------------ | ---------------------------------------------------------------- |
| 1100px          | `max-xl`, below 80rem / 1280px | Intermediate hero size and article rail.                         |
| 900px           | `max-lg`, below 64rem / 1024px | Compact header, gutters, hero/feed styling, and article columns. |
| 700px           | `max-md`, below 48rem / 768px  | Normal-flow article cover and stacked contents/body.             |
| 600px and 460px | `max-sm`, below 40rem / 640px  | Phone layout and compact header.                                 |

Pixel equivalents assume the default 16px font size. Standard `max-*` variants exclude their boundary; the corresponding minimum-width variant begins at it. The header name remains `hidden sm:block`, so it is shown from 640px. The merged phone header has one 10px outer-gap rule. Helper constants in `lib/styles.ts` remain in place with updated variant references, and `BlogDate` remains in `components/blog/index.tsx`.

Nested `@variant max-lg` and `@variant max-sm` rules in `styles/global.css` and `styles/home.css` use the same Tailwind definitions as the utilities. No custom viewport breakpoint exceptions remain. Reduced-motion and print conditions remain media-feature states; fixed content caps, fluid typography, observer margins, and measured scroll thresholds are not viewport breakpoints.

The feed image's `sizes` hint uses the standard small-screen condition and `min(800px, 50vw)`, replacing its separate 1712px viewport cutoff with a capped size expression. Existing standard 768px/1280px hints in the generic blog cards are retained. The separately approved article-surface substitution changes `pt-[32px]` to `pt-8` (2rem, normally 32px), following the spacing/root-font scale. Other spacing values are preserved.

The follow-up passed root lint, formatting, type checks, and all three production builds, plus an independent source review. Browser verification compared 96 before and 96 after cases: all three identities' home/article views at 390, 639, 640, 767, 768, 1023, 1024, 1279, 1280, and 1440px; licensing/tags views at 390, 639, 640, 1023, 1024, and 1440px. No horizontal overflow, clipped headings, or header collisions were measured. All 18 home/article endpoint cases at 390, 1280, and 1440px retained their sampled geometry and computed styling. Intermediate widths intentionally enter the compact or stacked stages at the new standard boundaries. Selected before/after screenshots cover each identity.

Keyboard search/navigation and bidirectional hero/header focus transfer passed across the new header boundaries. The long article's contents disclosure and heading jump passed at 767px; at 768px the sticky pane tracked one active section, kept it visible while scrolling, and retained the fixed cover. Manual and automatic feed reveal passed at 639px; returning from an article restored six entries to the same 2329px position. The floating control respected the new header offset and returned to the top. The article surface computed to 32px padding at `md` and above, while the existing 25px narrow-layout override remained effective.

This was local Chromium verification at the default font settings. Reduced-motion and print rules were source-reviewed; live media emulation was unavailable. No automated test suite was present and no tests were added. No packages, commits, pushes, deployments, or changes to existing user development servers were made. Task-owned static previews were stopped after verification; the source changes remain uncommitted for review.

## Canonical Tailwind utilities — 15 November 2026

The canonical-class follow-up audits all shared-theme source against the installed Tailwind 4.3.5 compiler and the actual imported theme. The compiler's rem-aware canonicalizer supplied 202 individual replacements across 20 source files, with additional equivalent fraction/typography forms checked separately. Helper constants, component boundaries, behavior, and standard breakpoints are preserved.

| Existing spelling        | Canonical spelling   |
| ------------------------ | -------------------- |
| `pb-[35px]`              | `pb-8.75`            |
| `max-md:pt-[25px]`       | `max-md:pt-6.25`     |
| `z-[1]`                  | `z-1`                |
| `size-[49px]`            | `size-12.25`         |
| `max-w-[950px]`          | `max-w-237.5`        |
| `duration-[250ms]`       | `duration-250`       |
| `backdrop-blur-[12px]`   | `backdrop-blur-md`   |
| `underline-offset-[3px]` | `underline-offset-3` |
| `aspect-[1.6]`           | `aspect-8/5`         |
| `-translate-y-[160%]`    | `-translate-y-8/5`   |
| `scale-[1.02]`           | `scale-102`          |

No values are rounded. Numeric spacing and size utilities use the existing `--spacing: 0.25rem` token: for example, `pb-8.75` is 2.1875rem, exactly 35px at the current 16px root. These utilities follow the spacing/root-font scale rather than remaining fixed CSS pixels when that scale changes. The explicitly paired article-navigation typography becomes `text-lg/normal`, preserving 18px text and unitless 1.5 leading at the current root size. Class ordering across reusable helpers and `cn` arguments is retained.

Necessary arbitrary values remain. Standalone `text-[12px]` does not become `text-xs`, because that token also supplies a line-height. Exact weights such as `font-[450]`, `font-[550]`, and `font-[650]`, unitless leading such as `leading-[1.7]`, custom tracking, the 25px corner radius, and the literal `ease` timing function have no matching standard token in this theme. Fluid `clamp()`/`calc()` expressions, mixed grid tracks, custom properties, image crop positions, selectors, transition-property lists, charcoal colors, gradients, and shadows retain their required arbitrary values. Canonical shorthand is used where equivalent, including CSS-variable shorthands and scrollbar utilities. Residual CSS remains under `styles/`.

Root lint, formatting, shared/application type checks, and all three production builds passed. The final compiler audit found no further canonical suggestions for arbitrary utilities with the 16px rem setting and confirmed the separately selected fraction/typography forms compile. Independent source review found no correctness issues. Comparing all 49 shared-theme source files against the pre-cleanup snapshot confirmed exactly 20 changed files; the date renderer, six reusable helper constants, and both residual stylesheets were preserved.

Browser comparison covered 85 before/after pairs: home and representative articles for all three identities at 390, 639, 640, 767, 768, 1023, 1024, 1279, 1280, and 1440px; licensing and tags at 390, 640, 1024, and 1440px; and the Sayak article ending at 768px. Sampled visible-element geometry and 64 computed properties matched at the default 16px root and 0.25rem spacing token. Hidden-row display, document height, and horizontal overflow also matched. Article-ending links retained 18px text and 27px line-height. Three paired screenshots were visually reviewed; these checks do not assert pixel-identical screenshots.

Focused interaction checks passed: the Garud article's phone skip link focused the main content; desktop image hover retained 1.02 scale, 250ms duration, and `ease`; hovered credit links retained the important 3px underline offset. At 639px, keyboard navigation reached search in the expected order, the `dots` query returned its article, and Escape restored focus to the search trigger. Keyboard manual reveal changed three visible feed entries to six, kept the remaining four hidden, and focused the first newly revealed title. The temporary viewport override was reset.

Verification was local Chromium at the default font settings. Spacing/root-font scaling is the deliberate difference described above. Reduced-motion and print rules were source-reviewed, without live media emulation. No automated tests were added or run. No packages, commits, history rewrites, pushes, or deployments were made for this cleanup. Task-owned previews were stopped; this task did not stop user development servers. Source changes remain uncommitted for review.

## Homepage toolbar and standalone pages — 15 November 2026

This section records the checkpoint committed as `ac458c2`. The toolbar follow-up below supersedes its search-only homepage-top state and page-link hiding/focus-transfer behavior.

The homepage cover extends behind the transparent toolbar. A negative top margin and matching header-height padding/minimum-height compensation preserve the hero text, logo, and feed positions. The toolbar's at-top state is separate from page content: it applies only to `/` with a zero scroll offset; other routes retain an opaque toolbar. The compact logo retains the previous hero/header visibility and focus handoff, without website-name text. Page links stay on the right next to search, including while the hero logo is still visible.

While the toolbar has focus, the root scroll-padding exception prevents native Tab traversal from scrolling its sticky controls toward the page's padded content region. The normal header/heading offset remains active outside the toolbar. The logo and page-link focus handoffs run before hidden equivalents become inert.

Each application's `blogSite.pages` derives its toolbar links from its own `pageSource`, rendered through Fumadocs `LinkItem`. Standalone documents compile through a separate `pages` collection and render through `pages/standalone.tsx`. The existing generic root `[slug]` route dispatches to either the blog article or standalone page renderer and generates static parameters from both collections:

| Site             | Page             | Route               |
| ---------------- | ---------------- | ------------------- |
| `sayakm.me`      | About me         | `/about-me`         |
| `sayakm.me`      | Uses             | `/uses`             |
| `cmdrgarud.blog` | Nebula Visit Log | `/nebula-visit-log` |

Garud Karmadei has no standalone-page documents and therefore retains only search in its toolbar. Existing Markdown, captions, images, and downloadable documents are preserved. Pages remain outside blog feeds, tags, article navigation, and the existing blog-only search/LLM endpoints. Adding a valid standalone document creates its route and toolbar entry through the collection, without another route file. Root slugs must be single segments; generation validates only their shape. Naming collisions are the author's responsibility; no duplicate detection or reserved-name registry is maintained. See `docs/authoring.md` for authoring details.

The final generic-routing implementation passed root lint, formatting, shared/application type checks, and all three production builds. Export manifests confirm the three custom pages use `/[slug]`; all 31 existing post URLs remain present and feed totals remain 10, 20, and 1. The rejected per-page route files and directories are absent. Targeted in-memory route-validation checks and independent source review passed. No persistent tests were added.

Browser verification covered 12 homepage-top cases across all identities at 1440, 768, 390, and 320px, plus the 639/640 and 1023/1024 boundaries. Nine before/after comparisons retained the logo, title, writing section, and feed geometry. Six desktop/phone scroll transitions retained header geometry and its opaque styling while showing only the intended page links and search. Nine standalone-page cases preserved the two résumé links, two Uses images and their captions, and the Nebula screenshot credit and 19 table entries. Eighteen existing article/tags/licensing cases retained the correct full toolbar. No horizontal overflow was observed.

Real toolbar navigation reached all three restored pages; browser Back restored a toolbar mode consistent with its scroll position. Keyboard checks covered the homepage skip/search/hero order, standalone-page links, search results and dismissal on each identity, focus transfer before homepage links disappear, the global search shortcut, and the floating back-to-top control. The viewport override was reset and task-owned previews were stopped.

Verification used local Chromium at default font settings, without pixel-identity assertions or live reduced-motion/print/no-JavaScript emulation. Toolbar state requires JavaScript: without it, homepage page links remain in their initial hidden state, while the standalone-page URLs still serve static HTML. No packages, commits, pushes, or deployments were made for this work; the changes remain uncommitted for review.

The logo/alignment follow-up restores the image-only compact home logo on the left and keeps page links beside search on the right. It passed lint, formatting, shared/application type checks, and all three builds. Twelve homepage-top comparisons preserved body geometry and the transparent search-only state; twelve page layouts covered all identities at 1440, 768, 390, and 320px. Six desktop/phone cases verified both logo-focus handoffs, inert hidden equivalents, toolbar Tab order without upward scrolling, and page-link focus returning to search before hiding. Four exact breakpoint cases covered 639/640 and 1023/1024px. Logo home navigation passed for all three identities. Native search activation/dismissal retained the scrolled position, and heading-search/contents targets remained below the header. Scrolled keyboard checks used native Tab/Enter rather than locator activation, which can center a sticky control in the test driver. This correction edited the header, root toolbar-focus scroll-padding exception, and this record; prior routing/content work was preserved. A closing hash comparison also found separate changes in all three app-local `lib/shared.ts` files from `./source` to the equivalent `@/lib/source` import. Those changes were preserved; their authorship was not verified. Task previews were stopped and the viewport override reset. No packages, commits, pushes, or deployments were made.

## Schema ownership and route validation — 15 November 2026

`lib/page.ts` owns the standalone-page Zod schema and `CustomPageData`; `lib/blog.ts` owns the blog schema and `BlogPageData`. The new `./page` package export follows the existing `./blog` convention. `lib/source.ts` configures collections and the content-source factory, retaining the loader aliases inferred from that factory. The existing schema fields, collection options, source behavior, and rendering are preserved.

`lib/root-routes.ts` combines the two content collections for the shared `[slug]` route. It requires one nonempty segment and rejects dot/separator/query/fragment forms. Its separate file is organizational. Both the manually maintained reserved-slug registry and duplicate/collision detection have been removed without replacements; naming collisions are the author's responsibility. If a standalone page and blog post share a slug, the existing entry renderer selects the standalone page first. The remaining checks validate author-written route shape at build time; they are not an access-control boundary or a request-to-filesystem lookup. Removing name checks does not expose source directories or enable directory browsing. Public assets remain deliberately exported from `public/`.

An isolated app built with the installed Next.js 16.4.5 and the same route grouping confirmed that explicit `/licensing` and `/tags` pages replace generated `[slug]` candidates at those URLs without a collision error. Consequently, colliding content can be shadowed. A generated `/llms.txt` candidate colliding with an explicit text endpoint instead failed the build with `Expected an HTML size for prerendered app route "/llms.txt"`. Next.js therefore does not supply a general replacement collision validator. A generated `/images` page successfully coexisted with an exported `public/images/probe.txt` asset. These results describe the tested paths and route structure, not every framework collision or hosting policy.

Root lint, formatting, shared/application type checks, and all three production builds passed. The exported route sets are unchanged: 47 Sayak, 66 CMDR Garud, and 11 Garud Karmadei routes, including endpoints and tag routes. The isolated fixture was removed after recording its results. Existing toolbar fixes, dynamic routes, content, and other source edits were preserved. No persistent tests or dependencies were added, no browser review was repeated, and no Git writes, pushes, or deployments were performed.

## Toolbar easing, acrylic surface, and native search — 15 November 2026

This follow-up starts from checkpoint `ac458c2` and supersedes the earlier search-only homepage-top behavior. Site-specific page links and search remain visible and keyboard-accessible on the right throughout scrolling. There is no shared controls wrapper, page-link inert state, or page-link-to-search focus transfer. Only the compact logo becomes inert when hidden; it has initial server-rendered `inert`/`aria-hidden` attributes and retains the bidirectional hero/logo focus handoff.

The active surface uses a 72% charcoal tint, 24px backdrop blur, 150% saturation, and a subtle white border. Browsers without backdrop-filter support retain the nearly opaque 96% charcoal fallback. The homepage top resets the background, border, and entire backdrop filter to transparent/none. Surface colors/filter and compact-logo opacity use 250ms ease-in-out transitions; dimensions and position are not animated. Focused compact logos become immediately visible, and reduced-motion disables the added transitions. Navigation focus outlines use a 2px offset to fit within the shorter toolbar.

The reference is the live [Fumadocs homepage](https://www.fumadocs.dev/) and its [native HomeLayout header](https://github.com/fuma-nama/fumadocs/blob/dev/packages/base-ui/src/layouts/home/slots/header.tsx). Both the public reference and installed Fumadocs UI 16.18.4 use `h-14`: 56px at the default spacing/root size, on desktop and phone. The existing `--site-header-height` now uses `--spacing(14)` at all widths, so hero compensation, article covers, contents positioning, and heading-scroll offsets continue to follow the same token.

Search uses the native `slots.searchTrigger.full` at `lg` and above, with a 240px rounded capsule, Search label, icon, and platform shortcut keys. Below `lg`, the native small trigger uses `p-2`, matching the reference's 34px icon button. The measured desktop reference control is 240px by 36px. The existing search provider, dialog, keyboard shortcuts, content sources, and routes are preserved; no dependencies or native Windows APIs were added.

Final verification passed root lint/formatting, shared/application type checks, and all three production builds. Browser checks covered 18 homepage-top, scrolled-home, and standalone/article states across all identities at 1440px and 390px, plus 320px and both sides of the 1024px search breakpoint. Header/search dimensions matched the reference, links remained accessible, and no overflow or overlap was observed. The hero/feed geometry moved only by the intended header-height difference. Six keyboard sequences verified both logo-focus handoffs, visible focus, stable toolbar Tab traversal, persistent page-link focus at the top, full/icon search activation, Escape focus restoration, and Ctrl+K. Three real search queries returned the expected posts; all three standalone-page links navigated correctly. Contents and search heading targets remained below the 56px header, with the normal 80px root offset restored outside toolbar focus.

Sampled frames confirmed intermediate surface/filter and logo-opacity values in both directions, while links/search remained fully opaque and header/search geometry stayed fixed. Exported HTML retains the initial hidden-logo inert/ARIA state. Compiled CSS confirms the backdrop-support fallback, complete top-state filter reset, and reduced-motion transition suppression. Verification used Chromium/default fonts; unsupported-backdrop and reduced-motion branches were source-reviewed without live emulation. Independent source review found no remaining correctness issues. The viewport override was reset and task-owned previews were stopped. Only the shared header, its height token in the existing global stylesheet, and this record changed for the toolbar follow-up. No persistent tests or packages were added.

## Scroll-control transitions — 15 November 2026

The floating scroll control now transitions its background and foreground colors over 250ms with ease-in-out timing. A single persistent down-arrow SVG rotates 180 degrees for the back-to-top state and returns to zero for the down state, using the same timing. Reduced-motion disables both added transitions. Scroll thresholds, hysteresis, hidden-state behavior, destinations, accessible labels, and button dimensions are unchanged.

Focused lint/formatting, the shared type check, and the Sayak production build passed. Chromium checks at 1440px and 390px measured intermediate hover-in/hover-out colors and arrow angles in both directions, verified homepage/article jumps and return-to-top clicks, and confirmed keyboard activation retains focus. Desktop and phone button sizes remain 49px and 46px. The reduced-motion CSS branch was source-reviewed without live emulation. The viewport override was reset and the task-owned preview stopped. Existing toolbar work was preserved. No persistent tests or dependencies were added.

## Homepage removal cleanup — 15 November 2026

The homepage eyebrow, writing heading/count, duplicated author section, feed status text, and footer's identity/navigation row were removed. The follow-up keeps those removals, gives the writing region a nonvisual label, and makes post titles level-two headings with matching keyboard-reveal focus targets. The obsolete author-hash reveal guard is gone. The mounted feed-controls wrapper is hidden when exhausted, and the remaining footer licence content shares one top border instead of retaining the removed row's separator.

Focused lint/formatting and shared/all-application type checks passed. Sayak and Garud Karmadei production builds passed, covering the multi-entry and single-entry cases. Chromium checks at 1440px and 390px verified headings, manual reveal through the final entry, focus on newly revealed titles, exhausted controls, and footer wrapping without horizontal overflow. An automatic-reveal check at 1280px confirmed that an obsolete author hash no longer suspends loading. Independent source review found no remaining issues. The toolbar, scroll-control component, and global stylesheet were preserved byte-for-byte. Temporary browser overrides were reset, task tabs were closed, and both task-owned previews were stopped. No persistent tests or dependencies were added.

## Footer alignment — 15 November 2026

The shared footer uses the homepage's 1600px width cap and existing responsive content margins. The licence/credits group is centered, including text that wraps on narrow screens; wording and links are unchanged. Focused lint/formatting, the shared type check, and the Sayak production build passed. Local Chromium measurements at 1920px, 1440px, 768px, 390px, and 320px confirmed matching footer/feed border edges, a centered group, and no horizontal overflow. All three sites use this shared footer; the other two applications were not rebuilt or reviewed in the browser for this adjustment. The temporary viewport override was reset, the task tab was closed, and the task-owned preview was stopped.

## Homepage post-row cleanup — 15 November 2026

Post rows no longer display decorative sequence numbers or a separate “Read the entry” link. Their image and title remain article links, and image links now participate in the normal Tab order with the existing visible focus outline. The obsolete number-layout wrapper and unused local `readLink` import were removed; article return links and the shared helper retain their existing behavior. The footer alignment change is preserved.

Focused lint/formatting, the shared type check, and the Sayak production build passed. Local Chromium checks at 1440px, 390px, and 320px found no post numbers, redundant reading links, mismatched image/title destinations, or horizontal overflow. Desktop Tab/Enter activated both link types with visible focus. Native pointer activation of both phone links opened the expected article and restored the same feed position and six revealed entries on return. All three blogs use this shared post-row component; the other two applications and physical touch devices were not separately tested for this adjustment. The temporary viewport override was reset, the task tab was closed, and the task-owned preview was stopped. No persistent tests or dependencies were added.

## Homepage tag labels — 15 November 2026

Every homepage row now displays all of its tag names in their existing order, separated by `·`, using the current label style and normal text wrapping. The newest row follows the same rule instead of showing “Latest entry”. Untagged rows retain “From the notebook”. Focused lint/formatting, the shared type check, and the Sayak and CMDR Garud production builds passed. Chromium checks at 1440px, 390px, and 320px covered the newest three-tag post and real four- and eight-tag posts without overflow. All 31 published source posts have tags, so the empty-tag fallback was source-reviewed. Garud Karmadei was not separately rebuilt or browser-tested. The footer was preserved byte-for-byte, temporary browser settings were reset, and both task-owned previews were stopped.

## Featured homepage post — 15 November 2026

The shared homepage implements approved concept A as a separate framed Featured block between the existing site hero and regular feed. Its text and post-image columns have equal widths above the phone breakpoint; phones place the image first. The post retains all tags, description, date, authors and its own image credit. Image/title links use the existing return-position storage. Posts without an image use the full block width for text.

Optional boolean `featured` frontmatter selects the post. Zero selections retain the ordinary homepage; more than one selection in a blog throws during homepage prerender and fails its production build, naming the conflicting URLs. Selection removes the post only from the regular homepage feed. No published post was permanently selected as part of this implementation.

Focused ESLint/Prettier, shared/all-application type checks and all three production builds passed. Isolated copies of real content verified one selected post among ten entries and a single-entry blog with its only post selected, including the explicitly false/unset cases. Exported HTML/CSS confirmed one Featured block, the remaining feed counts, image/credit output, all selected-post tags, image-first markup and equal-column rules. The selected articles remained in tag listings, search, Markdown and LLM exports. A separate real Next.js build with two selected posts exited with code 1 and identified both conflicting URLs. Independent source review found no substantive issues.

Verification inspected source and generated output; responsive rendering and scroll restoration were not browser-tested for this change. The copied build fixtures were removed afterward. No authored content, media, packages or persistent tests were added or changed.

## Homepage cover fade — 15–16 November 2026

The featured-post work was committed separately as `0f7fcb8`, including the owner's selections of Dots and Change of course. The homepage image/shade layer stays fixed at its original measured size and crop. Logo, title, biography and location also stay fixed in their original positions and only fade during scrolling. Their fade spans 1.5 times the initial gap between the copy's lower edge and the first post, keeping the text visible longer while finishing before the cover. The cover fades over the longer distance to the toolbar. The same first-article anchor handles featured, image-less and ordinary feed entries, without depending on an image's presence.

Scroll updates are frame-batched; resize, content-size and font changes remeasure the boundaries in the natural layout before fixing the layers again. An outer copy slot preserves its measured height, so pinning the visible grid does not move the writing section or require duplicate content. If the viewport cannot contain the meaningful copy, enhancement stays off so readers can scroll to every line. The existing header logo handoff also observes copy-fade completion, preserving focus transfer and removing the invisible large logo from keyboard navigation. Attribution links remain outside both fading layers. Reduced-motion and print CSS restore the unfaded normal-flow hero, and fixed/fading styles are enabled only after client measurement, retaining the same no-JavaScript fallback.

Focused ESLint/Prettier, shared/all-application type checks and all three production builds passed; the Sayak build was repeated after adding the final short-viewport guard. Generated markup/CSS inspection confirmed a single hero heading, the preserved copy slot, enhanced fixed/opacity rules, static overrides and the two selected features. Independent source review found no remaining substantive issues, including the short-viewport fallback. Actual browser rendering, scroll timing and focus restoration were not exercised for this follow-up. No packages or persistent tests were added.

The subsequent text-fade timing adjustment extends the measured scroll range by 50%, capped before the cover's endpoint. Focused lint, formatting and the shared type check passed; builds and browser checks were not repeated for this timing-only change.

## Homepage post-image credits — 16 November 2026

Regular homepage feed images now display their post-specific credits using the same responsive overlay as Featured images. Both use one shared Tailwind composition. The image remains an article link, while creator, provider, source and licence links are separate siblings above it. Plain-name credits remain unlinked, and absent credits produce no overlay. Alternating image placement, image gradients, hover zoom and phone image proportions are preserved; image-link focus outlines are inset inside the clipping wrapper.

The shared type check, focused ESLint/Prettier and all three production builds passed. Exported homepage inspection verified all 31 post-image credits against their authored frontmatter, including the unlinked community credit, with exactly one overlay per image and no nested anchors or invented destinations. Independent source review found no substantive issues. Browser rendering and painted focus appearance were not checked. No content, media, dependencies or persistent tests were added or changed.

## Scoped scroll restoration — 16 November 2026

This historical record predates the removal of the article return links and their custom restoration code in the cleanup below.

The homepage previously restored its saved session coordinate on every mount. After opening a post at 80px and returning, scrolling to the top and refreshing could therefore jump back to 80px. All three blogs shared the behavior; whether it appeared depended on the tab's saved session value.

Custom restoration is now requested only by the article return link's supported Next.js `onNavigate` callback. It snapshots the saved coordinate into memory, so a document reload cannot retain a request. The homepage consumes the request after its scheduled scroll, preserving React StrictMode's effect cleanup/replay. Navigation to another page cancels an unfinished return, and a homepage hash discards it in favor of the hash target. Saved feed counts and coordinates retain their existing persistence; ordinary visits and reloads leave scrolling to the browser. Modified clicks, new tabs and external navigation do not set a request.

Shared/application type checks, focused ESLint/Prettier and all three production builds passed. Chromium verification used the existing CMDR development server with StrictMode and the Sayak/Garud static exports. The featured-post return restored 80px; subsequent refreshes from the top remained at 0px without clearing the saved coordinate. A regular-post browser Back restored 1680px and six revealed feed entries. Explicit return after reloading that article restored 1926px and the same six entries. A fresh direct article retained the `/#writing` fallback and reached 566px, and both other blogs' fresh refreshes remained at 0px. Independent source review confirmed the interrupted-return cleanup and Next's modified-click exclusions; these two paths were not separately exercised in the browser.

Task browser tabs were closed. The existing development server was reused without stopping its process. No dependencies or persistent tests were added.

## Article hero and content width — 16 November 2026

Articles share the homepage's image backdrop, crop, gradients, responsive frame, and scroll controller. `ArticleHero` places the existing server-rendered title, description, linked tags, author and date over the image. Both the image and introduction stay fixed and fade independently while the opaque reading surface approaches the toolbar. The image's own credit uses the homepage's bottom-right overlay and remains in normal flow, preserving usable creator/source/licence links and plain-name credits. The body overlap matches the cover's reserved overlap so it does not obscure the credit.

The hero introduction, reading region and post navigation use the homepage's `contentWidth` composition and 1600px cap. The body fills the remaining space beside the contents rail; there is no separate 700px prose cap. The existing phone stack, contents, native MDX rendering and article navigation remain. The hero and ending omit the “Back to the writing” and “Back to the notebook” links. Image-less articles keep a normal-flow introduction. Long introductions can expand the hero, and a viewport that cannot contain the meaningful copy uses the unfaded normal-flow fallback. Fully faded introduction links leave the tab order and regain their original tab indices when visible or in fallback; the title remains in the document's heading structure. Print and reduced-motion layouts keep the introduction in flow.

Focused lint/format checks, shared/application type checks and all three production builds passed. Chromium previews checked article introductions across all three identities at 1280px, 768px and 390px widths, including a long Kubernetes title and a community cover credit without a supplied link. Header and reading-region widths matched at 1153px, 689px and 335px respectively; a 1920px desktop reached the shared 1600px cap, with 1350px available for the body beside the rail. No horizontal overflow or credit clipping was observed. A 390×500 viewport kept the introduction in normal flow and made its remaining text and credit reachable by scrolling. Fixed-layer geometry, partial/end fades, reverse scrolling, tab indices and article-to-article navigation were checked. Print, reduced motion, image-less content and disabled-JavaScript behavior were source-reviewed rather than live-emulated.

The concurrent refresh-initialization change was preserved and checked with the combined layout: the homepage retained its 42px scroll coordinate and the article retained 56px across reloads. Before measurement, the pending image/copy layers were hidden; after readiness, their fixed positions and opacities matched the pre-refresh state. Failed/slow hydration fallback was verified separately by the initialization task's source/runtime checks, not by browser network throttling here. No authored content, image assets, dependencies or persistent tests were added. Article changes remain uncommitted.

## Article return links cleanup — 16 November 2026

The hero, contents sidebar and ending no longer show “Back to the writing”, “All writing” or “Back to the notebook”. The unused `BackToWriting` component and `backLink` style were deleted, along with their scroll-position map, storage helpers, feed restoration effect and post-click handlers. Feed state now retains only revealed-entry counts and their subscriptions; browser Back uses native scroll restoration. The featured-post component no longer needs a client boundary after removal of its sole click handler. Both homepage and article heroes continue to use the same `useHeroScroll` hook.

Focused lint/format checks, shared/application type checks and all three production builds passed. Browser verification was not repeated for this cleanup.

## Shared page shells — 16 November 2026

The completed article/cover work and return-link cleanup were committed as `471e2fb` before this extraction. `components/blog/hero.tsx` now owns the shared hero markup, refs, scroll-controller setup, copy slot and credit placement. The homepage and article components supply their existing content and arrangement; the article wrapper retains its keyed client lifetime and normal-flow image-less header. The scroll controller, readiness behavior and hero CSS were preserved.

`components/blog/content-shell.tsx` owns a full-width stacking/surface wrapper and an inner width-constrained container. `wideContentWidth` and `heroContentOverlap` in `lib/styles.ts` centralize the shared width/margins and overlap. Both pages use this shell around their own content. Homepage transparency, article background and padding, the writing/surface scroll targets, the article grid and post navigation are preserved. Footer ownership and Fumadocs route layouts are unchanged.

Focused ESLint/Prettier, shared/all-application type checks and all three production builds passed. Independent source review found no substantive issues. Before/after Chromium measurements matched across all 18 combinations of home/article, three identities and 1280px/768px/390px widths: hero/copy/image/credit geometry, content start, crop, gradients and opacity were unchanged, with no horizontal overflow. The constrained widths remained 1153px, 689px and 335px; homepage surfaces were transparent, article surfaces opaque, and each view contained one footer. Browser checks covered fade endpoints/reversal, header-logo handoff, article transitions, hidden-link tab indices, and the short-screen normal-flow fallback. Native Back after both direct navigation and article-link navigation restored 519px with three revealed entries, and a homepage reload at 519px retained its positions and opacity.

An earlier automated pointer-navigation Back sample differed from its pre-click coordinate; subsequent direct-navigation and keyboard-link Back checks matched 519px. The earlier sample was not isolated as a refactor regression. One article reload sampled during an active smooth scroll was also inconclusive for coordinate comparison; no navigation fix was added. Print, reduced motion, disabled JavaScript and image-less rendering were source-reviewed rather than live-emulated. No packages, authored content, media or persistent tests were added.

## Hero copy midpoint — 16 November 2026

`Hero` constrains its measured foreground to the left half of the shared content container, matching the homepage post-column seam. Below 640px, copy uses the full content width alongside the stacked post layout. The shared `heroCopyColumn` also applies to image-less article introductions. The cover backdrop, crop, credits and article reading-body width are preserved.

`HomeHero` owns its logo/text grid inside its children; the shared shell no longer exposes `copyClassName` or `className`. The shared hero frame owns the print margin reset, and the unused homepage class is removed. Its heading scales with the available text-container width, and the logo stacks above the text below 1024px. Article tags, title, description and author/date wrap within the same left-half boundary. The scroll hook and its meaningful-content measurement are unchanged.

Focused ESLint/Prettier, shared/all-application type checks and all three production builds passed. Browser checks covered home and article pages on all three identities at 1920×1080, 1280×900, 768×900 and 390×900: 24 cases with no horizontal overflow. Copy widths were 800px, 576.5px, 344.5px and 335px respectively; reading-body widths remained 1350px, 903px, 514px and 335px. Moving the home grid into its child wrapper preserved measured copy geometry within 0.02px in all 24 cases. Eight additional checks around the 639/640px and 1023/1024px breakpoints passed.

Home/article scrolling on all three identities retained fixed layers, fading and return to the top. The single-post Garud homepage reaches its page end before the fade completes at 1280×900; at 1280×500 it reaches zero opacity for both layers. The long Kubernetes article at 390×500 retained the normal-flow fallback and remained accessible when scrolled. Print, reduced motion, disabled JavaScript and image-less rendering were source-reviewed rather than live-emulated. No packages or persistent tests were added.

## Article ending spacing — 16 November 2026

The repeated “Words by…” block and its wrapper were removed from article endings. Newer/older navigation uses a 32px top margin (24px below 640px), 32px padding above its links and 12px vertical link padding. Articles with navigation have no additional bottom padding; the existing footer margin supplies the matching 32px below the click-target group. This redistributes 16px from below to above without changing total page height. Articles without navigation retain their 16px bottom padding. Link destinations, title wrapping, hero alignment, reading-body widths and footer styles are preserved.

Focused lint/format checks and all three production builds passed. Browser checks measured 32px from the upper divider's inner edge to the first link box and 32px from the last link box to the footer divider for newer-only, older-only and two-link endings at 1280px, 768px and 390px, plus the 639/640px stacking boundary. Link padding remained 12px and click targets stayed at least 71px tall. Desktop hover paint matched the measured anchor box; the phone geometry passed, though its final hover screenshot could not be captured after the browser became unavailable. Two no-navigation checks retained the previous 48px body-to-footer gap. All checked pages retained one footer without horizontal overflow, and both navigation directions opened their expected articles.

The older-post label and title use end alignment at every width, including wrapped titles when navigation stacks. Nine browser checks covered newer-only, older-only and two-link endings at 390px, 600px and 1280px: newer links stayed left-aligned, older links stayed right-aligned, the 32px spacing was preserved and no horizontal overflow appeared. The older-post link opened its expected article.

## Centred article body and justification — 16 November 2026

The article grid reserves matching rail widths and gaps on both sides of the reading column. The contents sidebar occupies the left rail; the empty right CSS track centres the body independently of it. Existing 190px/170px/150px rail widths and the below-768px stacked contents layout are retained. This interprets the annotations as a request for equal body margins within the viewport's content area, rather than fixed screenshot coordinates.

Article paragraphs and list items are justified through the native typography variants. Headings, non-prose components and preformatted code remain start-aligned. Existing code whitespace, image sizing and horizontal-overflow rules are retained. Hero layout and article navigation are unchanged.

Focused lint/format checks, shared/all-application type checks and all three production builds passed; independent source review found no substantive issues. Twelve browser comparisons covered three identities at 1920px, 1280px, 768px and 390px. Body widths were 1100px, 653px, 339px and 335px, with equal left/right margins of 402.5px, 306px, 207px and 20px respectively. Hero widths were preserved, navigation retained 32px above and below its click-target group, and no page had horizontal overflow. The long Kubernetes article's 40 code blocks retained preformatted whitespace and start alignment at all four sizes. Keyboard scrolling moved overflowing code by 40px on desktop and phone without moving the page horizontally. Sticky contents, active hash links and the mobile contents panel's collapse/reopen behavior were also checked.

## Homepage author avatars — 16 November 2026

Featured and regular homepage entries now show each author's existing image as a 24px circular avatar beside their name. Authors appear before the date, with separators between metadata groups and natural wrapping on narrow screens. Missing images retain the author's name without a placeholder; multiple authors retain their individual names and optional images. Avatars are decorative because the adjacent text already names the author.

Focused ESLint/Prettier, shared/all-application type checks and all three production builds passed. Eight temporary render checks covered both components with an avatar, a missing avatar, multiple authors without a date, and a date without authors. Independent source review found no substantive issues. Fifteen browser checks covered all three identities at 1920px, 1280px, 768px, 390px and 320px: avatars loaded at 24px, author groups stayed within the metadata container, authors preceded the date, separators appeared correctly, and no horizontal overflow occurred. The browser viewport override was reset and the task tab closed. No author data, media, dependencies or persistent tests were added.

The preceding article-layout work was committed separately as `d78b522`.

## Split article sidebars and author avatar — 16 November 2026

The article's author occupies the left rail; “In this entry” occupies the right rail. Both retain independently scrollable sticky inner panes through the shared `articleRailPane` composition. Their outer asides stretch alongside the article, preserving the sticky containment boundary. The existing equal 190px/170px/150px tracks, gaps and centred reading-body widths are unchanged.

The existing author's optional image appears as a decorative 96px circular avatar, 16px above their name. Avatar, name and biography are centred across the author rail. Missing images leave the name without a placeholder; a missing author omits the rail. Below 768px, author/avatar, collapsible contents and reading text stack in that DOM order; only the biography hides to keep the phone block compact. Both rails remain hidden in print. The TOC provider, active-section handling, scoped scroll adjustment and targets are unchanged.

Share is an icon-only 44px button beside the date in the article hero, with the pair kept together when metadata wraps. It has a stable accessible name, tooltip and separate hidden status announcement. The shared hero controller includes this button alongside links when managing faded-copy keyboard focus. Sharing is absent from both sidebars and hidden in print; the existing native-sharing and clipboard-fallback logic is retained.

Focused lint/format checks, shared/application type checks and all three production builds passed. Independent source review found no substantive issues, including missing-author/image handling. Fifteen browser layouts covered the three identities at 1920px, 1280px, 768px, 390px and 320px. Reading-body widths stayed at 1100px, 653px, 339px, 335px and 265px, with equal side margins and no horizontal overflow. Avatars loaded at 96px with the intended crop and spacing. Desktop/tablet sticky positioning and active contents links, a 300px contents pane scrolling without moving the page, and keyboard focus between Share and contents were checked. The phone contents list collapsed and reopened at 390px and 320px while the avatar and author name remained visible. Print behavior and missing metadata were source-reviewed rather than browser-emulated.

The final centring and Share-placement follow-up passed focused lint/formatting, shared/application type checks, all three builds and another fifteen responsive browser layouts at the same widths. Avatar centres matched their author columns; names and biographies were centred; each article had exactly one icon-only Share button beside its date and none in either sidebar. The button retained its 44px target and hidden live status. At complete hero fade it had zero opacity, no pointer events and `tabindex=-1`; returning restored its original tab order. A 390×500 viewport retained normal flow, reachable Share focus and no horizontal overflow. The Share click produced no completion or error feedback in the preview, so native-sharing/clipboard completion remains unverified.

The subsequent live-development check used the owner's existing `localhost:3002/getting-started-with-developing-kubernetes-on-windows` server. Its HTTP response and hydrated page both contained exactly one icon-only Share button in the hero and none in either sidebar. At 1280px, 768px, 390px and 320px, the icon and date had matching vertical centres, the button had no visible text or top margin, and its target remained 44px. Workspace resolution and manifest-referenced client/SSR modules matched the current checkout. Older compiled chunks also existed, but were not referenced by the current route.

The already-open Firefox tab was retaining the earlier rendered version. The owner confirmed that an ordinary Ctrl+R reload removed the duplicate and visible Share text. The exact reason that tab missed live updates was not established; the window controller could identify Firefox but failed to attach for direct inspection. Live-server browser verification therefore used the connected Edge browser, followed by the owner's Firefox confirmation. This investigation required no application-code change. The temporary Edge tab was closed and its viewport override reset; the owner's development servers remained running.

Author-specific links await the owner's distinct URLs. All three existing author records currently supply only `https://sayakm.me`; no new link destinations were inferred or added.

Task previews were stopped, the viewport override reset and the task tab closed. No authored content, media, dependencies or persistent tests were added. These article-layout changes remain uncommitted.

## Original theme files

Paths are relative to this repository. This historical list records the original theme implementation before the Tailwind refactor removed `styles/article.css`, `styles/navigation.css`, and `styles/licensing.css`. The attribution follow-up also adds app-local cover metadata and licensing routes, shared licensing components/styles, and the media-license document, and updates image metadata/captions and the provenance records. Staging and commits remain under the owner's control.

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
