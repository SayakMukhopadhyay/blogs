# Blogs

Authoritative source monorepo for three Next.js/Fumadocs blogs:

| Site                                             | Application               | npm workspace                |
| ------------------------------------------------ | ------------------------- | ---------------------------- |
| [sayakm.me](https://sayakm.me)                   | `apps/sayakm-me`          | `@sayakm/sayakm-me`          |
| [cmdrgarud.blog](https://cmdrgarud.blog)         | `apps/cmdrgarud-blog`     | `@sayakm/cmdrgarud-blog`     |
| [garudkarmadei.blog](https://garudkarmadei.blog) | `apps/garudkarmadei-blog` | `@sayakm/garudkarmadei-blog` |

Keep enduring setup, authoring, architecture, and deployment documentation in this README. Implementation history and past verification records belong in Git history.

## Repository layout

Each application owns its writing, media, authors, and branding. Its root-level `app/`, `lib/`, `content/`, and `public/` directories contain the application; there is no application `src/` directory. Preserve the full domain-derived application names: `me` and `blog` represent top-level domains.

The private `@sayakm/blog-theme` workspace in `packages/blog-theme` owns the shared Umbra layout, components, styles, content schemas, rendering, and data helpers. Application routes are thin entry points into the shared package. The theme provides homepages, article and standalone-page reading layouts, tag browsing, static search, image captions and zoom, sharing controls, and generated LLM text.

The shared Fumadocs configuration defines separate `content/blog/` and `content/pages/` collections. Each application's `source.config.ts` re-exports that configuration; its `lib/source.ts` binds app-local `.source/server` output through the shared source factory. Fumadocs compiles Markdown and MDX with the shared callout and image-caption plugins. Generated `.source/`, `.next/`, and `out/` directories are not source files.

`apps/sample-blog` is a reference workspace outside the root production checks and builds. The sibling site repositories are legacy GitHub Pages endpoints. Keep application changes in this monorepo.

## Local development

Use npm and Node.js 26.3.0 or later, as required by the package manifests. From the repository root:

```console
npm ci
npm run dev --workspace=@sayakm/sayakm-me
```

Replace the workspace name with `@sayakm/cmdrgarud-blog` or `@sayakm/garudkarmadei-blog` as needed. Pass a different port to run multiple development servers, for example `npm run dev --workspace=@sayakm/cmdrgarud-blog -- --port 3001`.

Validate the three production applications and their shared package from the root:

```console
npm run check
npm run lint
npm run format:check
npm run build
```

To build and preview one site's static export:

```console
npm run build --workspace=@sayakm/sayakm-me
npm run preview --workspace=@sayakm/sayakm-me
```

Each application exports to its own `out/` directory. Review affected homepages, articles, standalone pages, tags, search, images, and links at desktop and mobile widths. Stop local servers when finished.

## Authoring

Paths in this section are relative to the chosen application. Use lowercase, kebab-case `.md` or `.mdx` filenames; the filename determines the root URL, such as `/my-new-post`. Use MDX for JSX, including authored HTML elements.

Put published posts in `content/blog/` and unfinished posts in `content/drafts/`. A `draft` frontmatter flag does not exclude a file in `content/blog/` from publication.

```yaml
---
title: My new post
description: A concise summary for cards and search.
date: 2026-11-17
authors:
  - sayak
tags:
  - Programming
image: /images/blog/my-new-post/cover.jpg
imageAlt: Describe the image.
imageCredit:
  creator: Sayak Mukhopadhyay
  creatorUrl: https://sayakm.me/
  licenseUrl: https://creativecommons.org/licenses/by/4.0/
---
```

Author keys come from `blogAuthors` in the application's `lib/source.ts`. Tag labels are displayed as written. Set `date` on every published post to keep its publication date stable, including in RSS.

Add `featured: true` to at most one post per blog to select the homepage's Featured block. Multiple selections fail the production build. The featured post is excluded only from the regular homepage list; it remains in tags, search, RSS, Markdown/LLM exports, and chronological article navigation.

### Standalone pages

Publish standalone documents from `content/pages/`. They use `title` and optional `description`, `updated`, `image`, `imageAlt`, `imageCredit`, and image-specific `imageCredits` frontmatter. A primary image uses the shared page hero and attribution; keep it in frontmatter instead of repeating it in the body. Pages without an image receive a text heading.

The shared `[slug]` entry point makes each document available at its filename-derived root URL, and navigation derives from `pageSource`. No per-document TSX route or route registry is needed. Standalone pages share article prose, image rendering, and contents navigation, while remaining outside blog feeds, tags, blog search, and LLM exports. Keep unfinished pages outside `content/pages/`.

Use unique, single-segment slugs that do not collide with posts or explicit application routes. Static generation validates slug shape, not naming collisions; check the exported result when adding a page.

### Callouts

Both posts and standalone pages support native Fumadocs callouts in `.md` and `.mdx`:

```markdown
:::note[Notice]

This guide uses the versions listed below.

:::
```

The bracketed text is the visible title. Callout bodies support ordinary Markdown. Use `note` for context, `tip` for suggestions, `warning` for precautions, and `danger` for destructive steps or risk of data loss. Ordinary `>` blockquotes remain quotations.

### Images and attribution

Keep assets within the owning application and reference images with root-relative `/images/...` URLs:

| Assets                                                 | Directory                       |
| ------------------------------------------------------ | ------------------------------- |
| Post covers and body images                            | `public/images/blog/<post-id>/` |
| Author portraits, branding, icons, and homepage covers | `public/images/site/`           |
| Standalone-page images                                 | `public/images/pages/`          |
| Downloadable documents                                 | `public/files/`                 |

Post covers and homepage post images use that post's `imageCredit`. A credit requires `creator`; include verified `kind`, `creatorUrl`, `provider`, `providerUrl`, `sourcePageUrl`, `originalAssetUrl`, and `licenseUrl` when applicable. Creator, provider, source, and licence links are separate. A creator without a supplied URL remains plain text; alt text or a descriptive caption does not replace attribution.

Each application's `lib/media.ts` supplies only its homepage-cover credit, and author portraits carry their own credit in `lib/source.ts`. Neither is a fallback for post images.

Place body images on their own line, followed by an emphasized paragraph containing the image-specific caption and credit:

```markdown
![Meaningful description](/images/blog/my-new-post/example.png)

_Screenshot by [Sayak Mukhopadhyay](https://sayakm.me/) · [🅭 🅯 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)._
```

The shared pipeline associates that paragraph with the image, preserving links and emphasis in both the semantic figure and the native Fumadocs lightbox. Without an associated paragraph, an optional Markdown image title supplies a plain-text lightbox caption.

Use the publishing identity specified in [LICENSE-MEDIA.md](LICENSE-MEDIA.md): CMDR Garud for Elite Dangerous captures, Garud Karmadei for Pax Dei captures, and Sayak Mukhopadhyay for other original photographs and software/development screenshots. Original photos and captures explicitly marked 🅭 🅯 use CC BY 4.0; third-party and community images retain their supplied terms. Do not invent creator, source, permission, or licence information.

Record every image exactly once in [ASSET-CREDITS.md](ASSET-CREDITS.md), grouped by asset type. Use the site domain in the first column and an application-relative asset path; use a monorepo-relative path only for assets outside an application. Preserve source links and permissions in the inventory and image metadata. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for the media policy. Commit writing, media, and provenance updates together.

## RSS feeds

Each site generates `/rss.xml` during its normal static build, with discovery metadata and a footer subscription link. The RSS 2.0 feed includes every published post, including the featured post, with titles, descriptions, publication dates, author names, tags, and absolute article URLs. Standalone pages and uncompiled drafts are excluded.

Descriptions remain summaries; `content:encoded` contains the full article body as HTML, including headings, code blocks, callouts, body images, captions, and credit links. Image and link URLs are absolute, including links to article sections. The frontmatter cover image is not added to the RSS item. Interactive website features such as image zoom are not included.

Shared generation lives in `packages/blog-theme/lib/rss.ts` and `rss-content.ts`, with thin static application routes. Undated posts use feed generation time as a fallback. Author names use Dublin Core's `creator` element because RSS's `author` element requires an email address. A content change updates the feed on the next build and deployment.

When cross-posting to DEV, enable **Mark the RSS source as canonical URL by default** and review imported drafts, including formatting, cover images, and publication dates, before publishing. See [DEV's RSS import guide](https://dev.to/p/publishing_from_rss_guide).

## Deployment

GitHub Actions validates each site, builds an image from the same source revision, and promotes the published image tag in Landscape. Argo CD reconciles the chart changes to the cluster.

[pipeline.yaml](.github/workflows/pipeline.yaml) starts on pushes to `main`, pull requests targeting `main`, and manual dispatches. [detect-delivery-changes.yaml](.github/workflows/detect-delivery-changes.yaml) checks the full push range, the PR changes from its merge base, or the selected commit against its first parent for a manual run. Delivery inputs include the entire `apps/` directory, the shared blog theme, and the root build and workflow inputs. The filter excludes app and package READMEs, `AGENTS.md`, and `docs/` directories, along with root documentation and other files outside those inputs.

[deliver-blogs.yaml](.github/workflows/deliver-blogs.yaml) runs formatting, lint, and TypeScript checks, then builds and validates all three static exports when delivery inputs match. Matching PRs and manual runs on other branches validate only. Matching pushes and manual runs on `main` in the Blogs source repository also publish and promote the images.

### Kubernetes delivery

[prepare-blogs.yaml](.github/workflows/prepare-blogs.yaml) uses [apps/Dockerfile](apps/Dockerfile) with `apps/` as the default context and the repository root as `workspace`. It builds each npm workspace into an unprivileged NGINX image that serves files on port `8080` and exposes `/healthz`.

Before landing these workflows on `main`, configure the single `blogs` GitHub Environment.

1. Create or select `blogs` under **Settings → Environments**.
2. Record the three `BLOGS_*_URL` values under **Settings → Secrets and variables → Actions → Variables**, then remove their repository entries.
3. Under **Settings → Environments → blogs → Environment variables**, set the variables below. Include the trailing slash in the GitOps prefix and use the ACR login server hostname as shown. [GitHub environment variable setup](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables#creating-configuration-variables-for-an-environment)

| Environment variable           | Value                                                    |
| ------------------------------ | -------------------------------------------------------- |
| `BLOGS_CMDRGARUD_BLOG_URL`     | `https://cmdrgarud.blog`                                 |
| `BLOGS_GARUDKARMADEI_BLOG_URL` | `https://garudkarmadei.blog`                             |
| `BLOGS_SAYAKM_ME_URL`          | `https://sayakm.me`                                      |
| `GITOPS_ENVIRONMENT_PREFIX`    | `hetzner-fsn1-dc4-prod/`                                 |
| `AZURE_CLIENT_ID`              | Client ID of the personal user-assigned managed identity |
| `AZURE_TENANT_ID`              | Microsoft Entra tenant ID of that identity               |
| `AZURE_SUBSCRIPTION_ID`        | Subscription ID of the personal registry                 |
| `AZURE_ACR_LOGIN_SERVER`       | `sayakm-gzgnczeparachshy.azurecr.io`                     |

The publish and deploy jobs use `vars[matrix.url-variable]` for their GitHub deployment links. Publishing also uses that value for the image's OCI URL label. GitHub creates a deployment record for each publish and GitOps job.

The three private images are tagged `sayakm-gzgnczeparachshy.azurecr.io/blogs/<app>:build-<source-sha>`. As in Andromeda Docs, the shared `azure-acr-token` action signs in to Azure with GitHub OIDC and supplies a short-lived ACR login to `image-build-push`. Once all three images are published, [deploy.yaml](.github/workflows/deploy.yaml) promotes their common tag by updating `staticSites.image.tag` one site at a time in `blogs/envs/hetzner-fsn1-dc4-prod/<app>/values.yaml`.

To build and run an image locally, use the same contexts and set `BLOG_APP` to the app directory name.

```sh
docker buildx build --build-context workspace=. --build-arg BLOG_APP=sayakm-me --load --tag blogs/sayakm-me:local apps
docker run --rm --read-only --tmpfs /tmp:rw,mode=1777 --publish 127.0.0.1:8080:8080 blogs/sayakm-me:local
```

### Private registry setup

Use a personal Azure Container Registry with anonymous pulls disabled. The GitHub-hosted runner and the Kubernetes nodes both need network access to its registry endpoints. All three blog hostnames serve anonymous requests.

1. Confirm that the personal ACR's **Overview → Login server** matches `sayakm-gzgnczeparachshy.azurecr.io`. The three Landscape wrappers use this hostname with their `blogs/<app>` paths.
2. In Azure **Managed Identities**, create a dedicated user-assigned managed identity in the personal subscription. On the identity, open **Settings → Federated credentials → Add Credential**. The **GitHub Actions deploying Azure resources** scenario uses owner `SayakMukhopadhyay`, repository `blogs`, entity type **Environment**, and environment `blogs`. Confirm issuer `https://token.actions.githubusercontent.com`, audience `api://AzureADTokenExchange`, and the exact subject below. Limit the GitHub `blogs` environment's deployment branches to `main`. [Microsoft managed identity federation setup](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation-create-trust-user-assigned-managed-identity#configure-a-federated-identity-credential-on-a-user-assigned-managed-identity) · [GitHub OIDC subjects](https://docs.github.com/en/actions/reference/security/oidc#example-subject-claims)

   | GitHub subject format | Azure federated credential subject                                    |
   | --------------------- | --------------------------------------------------------------------- |
   | Immutable default     | `repo:SayakMukhopadhyay@<owner-id>/blogs@<repo-id>:environment:blogs` |
   | Name-based default    | `repo:SayakMukhopadhyay/blogs:environment:blogs`                      |

   Confirm the repository's subject format before creating the credential. Repositories created after July 15, 2026 use the immutable default. If the GitHub preset supplies a different subject, use **Other issuer** to enter the exact subject for the `blogs` job. The following read-only checks show the repository creation date, IDs, and OIDC subject settings. [GitHub immutable OIDC subjects](https://docs.github.com/en/actions/reference/security/oidc#immutable-subject-claims) · [GitHub OIDC API](https://docs.github.com/en/rest/actions/oidc#get-the-customization-template-for-an-oidc-subject-claim-for-a-repository)

   ```sh
   gh api repos/SayakMukhopadhyay/blogs --jq '{created_at, owner_id: .owner.id, repo_id: .id}'
   gh api -H 'X-GitHub-Api-Version: 2026-03-10' repos/SayakMukhopadhyay/blogs/actions/oidc/customization/sub
   ```

3. Check the registry's permission mode under **Properties**. In the ACR resource's **Access control (IAM)**, assign the publisher role to the new managed identity.

   | ACR permission mode                         | Publisher role                                                                                                                                        |
   | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
   | RBAC Registry Permissions                   | `AcrPush` at registry scope                                                                                                                           |
   | RBAC Registry + ABAC Repository Permissions | `Container Registry Repository Writer` with a repository-name condition for `blogs/cmdrgarud-blog`, `blogs/garudkarmadei-blog`, and `blogs/sayakm-me` |

   These roles let the publisher push and inspect images by repository name. [Microsoft ACR role definitions](https://learn.microsoft.com/en-us/azure/container-registry/container-registry-rbac-built-in-roles-directory-reference) · [Microsoft ABAC repository role assignment](https://learn.microsoft.com/en-us/azure/container-registry/container-registry-rbac-abac-repository-permissions)

4. For cluster pulls, use the separate personal user-assigned managed identity `cluster-container-retriever`. Assign it `Container Registry Repository Reader` at the `sayakm` registry scope with no ABAC condition, as in the Greybody setup. [Microsoft ACR role definitions](https://learn.microsoft.com/en-us/azure/container-registry/container-registry-rbac-built-in-roles-directory-reference#container-registry-repository-reader)
5. On the pull identity, configure one federated credential per namespace. Each uses issuer `https://oidc.sayakm.me`, audience `api://AzureADTokenExchange`, and its exact subject below. The service account annotations in the Landscape wrappers must match the pull identity's Client ID and Tenant ID. [Microsoft managed identity federation setup](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation-create-trust-user-assigned-managed-identity#configure-a-federated-identity-credential-on-a-user-assigned-managed-identity)

   ```text
   system:serviceaccount:blogs-cmdrgarud-blog:cluster-container-retriever
   system:serviceaccount:blogs-garudkarmadei-blog:cluster-container-retriever
   system:serviceaccount:blogs-sayakm-me:cluster-container-retriever
   ```

The External Secrets `ACRAccessToken` generator uses the namespaced service accounts to generate and refresh `personal-acr-token` in the three blog namespaces. Each Deployment references that `kubernetes.io/dockerconfigjson` Secret through `imagePullSecrets`. [External Secrets ACR generator](https://external-secrets.io/v2.12.0/api/generator/acr/)

### Complete the cutover

1. Complete [private registry setup](#private-registry-setup) and configure the `blogs` variables under [Kubernetes delivery](#kubernetes-delivery). Set the GitOps App's `GITOPS_APP_CLIENT_ID` variable and `GITOPS_APP_PRIVATE_KEY` secret in the Blogs repository. The App needs Contents write access and permission to update `main` in `SayakMukhopadhyay/k8s-landscape-charts`. Review and land the three chart wrappers with the verified personal ACR hostname and the Traefik origin grants. Reconcile the production External Secrets release before activating the Blogs ApplicationSet.
2. Confirm the Cloudflare account, KFlared provider and accepted zones, edge certificates, and any aliases or redirect rules for each domain. The current personal provider covers `sayakm.me`. Confirm or configure provider coverage for both `.blog` zones before creating their bindings. KFlared checks the zone allowlist even with DNS automation disabled, and each binding's provider reference is immutable. Record the existing DNS targets and proxy settings, and confirm the production hostnames allow anonymous requests without Cloudflare Access login.
3. Land the Blogs workflow on `main` after the chart wrappers are in place. Confirm the personal ACR contains all three `blogs/<app>:build-<source-sha>` images and that all three Landscape wrappers pin that tag. Check each image's OCI URL label and each GitHub deployment link against its site URL.
4. Land `product/blogs.yaml` in `k8s-landscape-appsets` once all three wrapper tags are valid. Its merge starts Argo CD reconciliation. In each `blogs-<app>` namespace, wait for `ExternalSecret/personal-acr-token` to be Ready and confirm the generated Secret's type is `kubernetes.io/dockerconfigjson`. Verify each Deployment rollout completes and its Pod events show a successful node pull of the new tag. Check that the Services are healthy and the HTTPRoutes report `Accepted` and `ResolvedRefs`. Forward Traefik's ClusterIP in one terminal.

   ```sh
   kubectl -n traefik port-forward service/traefik-cloudflare 18080:80
   ```

   In another terminal, verify the correct anonymous response for each canonical hostname. Check `/healthz`, an article and its assets, RSS, search, and a missing route as well.

   ```sh
   for host in sayakm.me cmdrgarud.blog garudkarmadei.blog; do
     curl --fail --silent --show-error -H "Host: $host" http://127.0.0.1:18080/
   done
   ```

5. Set each wrapper's verified `cloudflareTunnel.providerName` and enable its `cloudflareTunnel`. Wait for all three bindings to become ready before switching public DNS. KFlared DNS automation remains disabled. Get the tunnel ID for each hostname.

   ```sh
   for app in sayakm-me cmdrgarud-blog garudkarmadei-blog; do
     kubectl -n "blogs-$app" wait --for=condition=Ready "cloudflaretunnelbinding/$app" --timeout=180s
     kubectl -n "blogs-$app" get "cloudflaretunnelbinding/$app" -o jsonpath='{.status.tunnelID}'
     printf '\n'
   done
   ```

6. Replace the three Pages origin records with proxied CNAMEs to their respective `<tunnelID>.cfargotunnel.com` targets. Preserve the verified behavior of any aliases and unrelated records. From a clean client, verify trusted HTTPS without a login redirect, a representative article and its assets, RSS links on the production hostname, search, redirects, and the 404 page for every domain. [Cloudflare Tunnel DNS records](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/routing-to-tunnel/dns/)

### Recover the deployment

- If promotion stops partway through, inspect all three tags and rerun the failed jobs only while that source revision is still the intended release. For an image rollback, pause the Blogs pipeline and cancel in-flight promotions before pinning a previous validated tag in the personal ACR for the affected site. Verify Argo CD reconciliation and public HTTPS before resuming delivery.
- Before retiring Pages, restore saved DNS and proxy settings only if the former origin still serves the correct site over trusted HTTPS. For `sayakm.me`, confirm the Pages origin certificate is valid for that hostname before relying on it. Check the saved origin with `curl --resolve "sayakm.me:443:$pages_origin_ip" --fail https://sayakm.me/`. If the origin fails, restore a verified cluster tag and tunnel configuration or use an approved healthy origin. Keep the tunnel running until the restored DNS path is healthy.

### Decommission GitHub Pages

1. Once all three sites are healthy on Kubernetes and the Pages fallback is no longer needed, confirm that apex and alias records no longer target Pages. Retain domain verification TXT records and unrelated DNS records.
2. Wait for in-flight legacy Pages runs to finish. Disable `.github/workflows/deploy-pages.yaml` in the [sayakm-me](https://github.com/SayakMukhopadhyay/sayakm-me), [cmdrgarud-blog](https://github.com/SayakMukhopadhyay/cmdrgarud-blog), and [garudkarmadei-blog](https://github.com/SayakMukhopadhyay/garudkarmadei-blog) repositories. Remove each custom domain in **Settings → Pages**, unpublish each site, and recheck the public cluster routes. [Remove a Pages custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#removing-a-custom-domain) · [Unpublish a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site)
3. Remove the Pages-only `BLOGS_PUBLISHER_TOKEN` Actions secret from the Blogs repo and the three destination repos. Revoke the underlying token after confirming it has no other consumers. Keep the repositories and their history, shared Actions, GitOps App credentials, private ACR images, Azure publisher and pull identities with their federated credentials, and the Landscape and Cloudflare infrastructure. Restoring Pages after decommissioning requires a working publication workflow, restored settings and domain bindings, and a fresh verified deploy.

## Licensing

- Shared and application software is available under the [MIT License](LICENSE-CODE.md).
- Original written content is available under [CC BY-NC-ND 4.0](LICENSE-CONTENT.md).
- Original photos and screenshots marked 🅭 🅯 are available under [CC BY 4.0](LICENSE-MEDIA.md), with attribution to the appropriate author identity.
- Third-party images retain their supplied rights and licences. Branding, artwork, and downloadable documents are excluded from the writing and original-media grants. See the consolidated [third-party notices](THIRD-PARTY-NOTICES.md) and [asset credits](ASSET-CREDITS.md).
- Each site's footer links to `/licensing`, with the writing/media distinction and that site's homepage-cover credit. Individual article covers and body images carry their own attribution.
- Inter is distributed under the [SIL Open Font License](LICENSE-FONT.md).
