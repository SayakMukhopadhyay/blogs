# Blogs

One Next.js/Fumadocs app builds a separate site for each profile.

| Site                                             | Profile              | Writing and assets            |
| ------------------------------------------------ | -------------------- | ----------------------------- |
| [sayakm.me](https://sayakm.me)                   | `sayakm-me`          | `content/sayakm-me/`          |
| [cmdrgarud.blog](https://cmdrgarud.blog)         | `cmdrgarud-blog`     | `content/cmdrgarud-blog/`     |
| [garudkarmadei.blog](https://garudkarmadei.blog) | `garudkarmadei-blog` | `content/garudkarmadei-blog/` |

Keep enduring setup, authoring, architecture, and deployment documentation in this README. Implementation history and past verification records belong in Git history.

## Repository layout

The root `app/` defines the routes and uses `app/global.css` for app-wide styles. Reusable UI lives in `components/` and the site identity, schemas, and content helpers live in `lib/`. Each profile supplies its domain, branding, authors, and credits through `lib/profiles.ts`.

`source.config.ts` compiles the selected profile's `blog/` and `pages/` directories with the shared callout and image-caption plugins. `lib/source.ts` exposes the generated Fumadocs collections to the routes. Development serves assets from the selected profile's `public/` directory. For static exports, Next links the Git-ignored root `public/` to that directory and exports to `out/`.

## Local development

Use npm and Node.js 26.3.0 or later. Set `BLOG_SITE` in your shell, IDE run configuration, or a root `.env.local` file. For example, put `BLOG_SITE=sayakm-me` in `.env.local`.

```console
npm ci
npm run dev
```

Open the local URL printed by Next. To run several profiles at once, set a different `BLOG_SITE` in each terminal and run `npm run dev`. With no port configured, Next chooses an available port starting at 3000. Each profile has its own Next and Fumadocs output under `.next-local/<profile>/` and `.source/<profile>/`. Edits to shared code update all active profiles.

If your checkout still has the launcher’s generated root `public/` directory, move it aside once so the static build can create the link. Make asset edits within the selected profile's `public/` directory.

Run repository-wide formatting and lint checks. Run the static export and type check for one profile at a time.

```console
npm run lint
npm run format:check
npm run types:check
npm run build
```

`npm start` serves the latest static export from the root `out/`. Each successful build replaces that export. Review affected homepages, articles, standalone pages, tags, search, images, and links at desktop and mobile widths. Stop local servers when finished.

## Authoring

Paths in this section are relative to the chosen `content/<profile>/` directory. Use lowercase, kebab-case `.md` or `.mdx` filenames. The filename determines the root URL, such as `/my-new-post`. Use MDX for JSX, including authored HTML elements.

Put posts in `blog/` and set `draft: true` while a post is unfinished. Open **Drafts** beside **Tags** in dev to preview drafts. The homepage, tags, search, RSS, and LLM exports show published content in both modes. Production builds exclude the Drafts menu and routes.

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

Author keys come from the profile's `authors` in `lib/profiles.ts`. Tag labels are displayed as written. Set `date` on every published post to keep its publication date stable, including in RSS.

Add `featured: true` to at most one post per blog to select the homepage's Featured block. Multiple selections fail the production build. The featured post is excluded only from the regular homepage list; it remains in tags, search, RSS, Markdown/LLM exports, and chronological article navigation.

### Standalone pages

Put standalone documents in `pages/`. They use `title` and optional `description`, `updated`, `image`, `imageAlt`, `imageCredit`, and image-specific `imageCredits` frontmatter. Set `draft: true` to preview an unfinished page from the Drafts list in dev. The primary image in frontmatter supplies the page hero and attribution. Pages without an image receive a text heading.

The shared `[slug]` entry point makes each published document available at its filename-derived root URL, and navigation derives from `pageSource`. Standalone pages share article prose, image rendering, and contents navigation. Blog feeds, tags, search, and LLM exports use the post collection.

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

Keep assets within the owning profile and reference images with root-relative `/images/...` URLs.

| Assets                                                 | Directory                       |
| ------------------------------------------------------ | ------------------------------- |
| Post covers and body images                            | `public/images/blog/<post-id>/` |
| Author portraits, branding, icons, and homepage covers | `public/images/site/`           |
| Standalone-page images                                 | `public/images/pages/`          |
| Downloadable documents                                 | `public/files/`                 |

Each site generates full-bleed 1200 × 630 Open Graph cards using its logo and domain. A post or page uses its cover when the cover credit lists a licence. Other cards use the profile cover.

Post covers and homepage post images use that post's `imageCredit`. A credit requires `creator`; include verified `kind`, `creatorUrl`, `provider`, `providerUrl`, `sourcePageUrl`, `originalAssetUrl`, and `licenseUrl` when applicable. Creator, provider, source, and licence links are separate. A creator without a supplied URL remains plain text; alt text or a descriptive caption does not replace attribution.

The profile in `lib/profiles.ts` supplies the homepage-cover and author portrait credits. Set each post's cover credit in its own frontmatter.

Place body images on their own line, followed by an emphasized paragraph containing the image-specific caption and credit:

```markdown
![Meaningful description](/images/blog/my-new-post/example.png)

_Screenshot by [Sayak Mukhopadhyay](https://sayakm.me/) · [🅭 🅯 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)._
```

The shared pipeline associates that paragraph with the image, preserving links and emphasis in both the semantic figure and the native Fumadocs lightbox. Without an associated paragraph, an optional Markdown image title supplies a plain-text lightbox caption.

Use the publishing identity specified in [LICENSE-MEDIA.md](LICENSE-MEDIA.md): CMDR Garud for Elite Dangerous captures, Garud Karmadei for Pax Dei captures, and Sayak Mukhopadhyay for other original photographs and software/development screenshots. Original photos and captures explicitly marked 🅭 🅯 use CC BY 4.0; third-party and community images retain their supplied terms. Do not invent creator, source, permission, or licence information.

Record every image exactly once in [ASSET-CREDITS.md](ASSET-CREDITS.md), grouped by asset type. Use the site domain in the first column and a path relative to the profile directory. Use repository-relative paths for shared assets. Preserve source links and permissions in the inventory and image metadata. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for the media policy. Commit writing, media, and provenance updates together.

## RSS feeds

Each site generates `/rss.xml` during its normal static build, with discovery metadata and a footer subscription link. The RSS 2.0 feed includes every published post, including the featured post, with titles, descriptions, publication dates, author names, tags, and absolute article URLs. Standalone pages and uncompiled drafts are excluded.

Descriptions remain summaries; `content:encoded` contains the full article body as HTML, including headings, code blocks, callouts, body images, captions, and credit links. Image and link URLs are absolute, including links to article sections. The frontmatter cover image is not added to the RSS item. Interactive website features such as image zoom are not included.

Feed generation lives in `lib/rss.ts` and `lib/rss-content.ts`. Undated posts use feed generation time as a fallback. Author names use Dublin Core's `creator` element because RSS's `author` element requires an email address. A content change updates the feed on the next build and deployment.

When cross-posting to DEV, enable **Mark the RSS source as canonical URL by default** and review imported drafts, including formatting, cover images, and publication dates, before publishing. See [DEV's RSS import guide](https://dev.to/p/publishing_from_rss_guide).

## Deployment

GitHub Actions validates each selected site, builds an image from the same source revision, and commits the published image tag to Landscape. Argo CD reconciles the chart changes to the cluster.

[pipeline.yaml](.github/workflows/pipeline.yaml) starts on pushes to `main`, pull requests targeting `main`, and manual dispatches. [detect-delivery-changes.yaml](.github/workflows/detect-delivery-changes.yaml) checks the full push range or the PR changes from its merge base. Changes under `content/<profile>/` select that profile. Shared app, build, or delivery changes select all three. For a manual run, choose one environment or `all` to deliver that selection directly.

[deliver-blogs.yaml](.github/workflows/deliver-blogs.yaml) runs formatting, lint, and TypeScript checks and validates each selected profile's static export in the build stage. Pushes and manual runs on `main` publish after all selected builds pass, then update Landscape after all selected images publish successfully.

### Kubernetes delivery

[prepare-blogs.yaml](.github/workflows/prepare-blogs.yaml) builds one image per profile using the root [Containerfile](Containerfile). The image packages that profile's static export and serves it with unprivileged NGINX on port `8080`, with a health probe at `/healthz`.

Set the shared Azure variables once under **Settings → Secrets and variables → Actions → Variables**. If a variable is missing at repository scope, use its current value from the `blogs` environment.

| Repository variable      | Value                                                    |
| ------------------------ | -------------------------------------------------------- |
| `AZURE_CLIENT_ID`        | Client ID of the personal user-assigned managed identity |
| `AZURE_TENANT_ID`        | Microsoft Entra tenant ID of that identity               |
| `AZURE_SUBSCRIPTION_ID`  | Subscription ID of the personal registry                 |
| `AZURE_ACR_LOGIN_SERVER` | `sayakm-gzgnczeparachshy.azurecr.io`                     |

Publish and Deploy use the same GitHub Environment for each site. In **Settings → Environments**, restrict each site environment to the `main` branch. The publish job uses `SITE_TITLE`, `SITE_DESCRIPTION`, and `SITE_URL` for the OCI image metadata. [GitHub environment variable setup](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables#creating-configuration-variables-for-an-environment)

| GitHub Environment   | `SITE_URL`                   | `SITE_TITLE`   | `SITE_DESCRIPTION`         |
| -------------------- | ---------------------------- | -------------- | -------------------------- |
| `cmdrgarud-blog`     | `https://cmdrgarud.blog`     | CMDR Garud     | Into the Black             |
| `garudkarmadei-blog` | `https://garudkarmadei.blog` | Garud Karmadei | The diary of Garud         |
| `sayakm-me`          | `https://sayakm.me`          | Sayak's Blog   | Overengineering everything |

Set the repository variables `GITOPS_CHART_NAME` to `blogs` and `GITOPS_ENVIRONMENT_PREFIX` to `hetzner-fsn1-dc4-prod`. Deploy appends `/<profile>` to the prefix to select the Landscape environment.

The deploy workflow uses the repository variable `GITOPS_APP_CLIENT_ID` and repository secret `GITOPS_APP_PRIVATE_KEY`. The GitHub App needs Contents write access to `SayakMukhopadhyay/k8s-landscape-charts` and permission to update `main`.

The private images use `sayakm-gzgnczeparachshy.azurecr.io/blogs/<profile>:build-<source-sha>`. The shared `azure-acr-token` action signs in to Azure with GitHub OIDC and supplies a short-lived ACR login to `image-build-push`. Once a site image is published, [deploy.yaml](.github/workflows/deploy.yaml) updates `staticSites.image.tag` in `blogs/envs/hetzner-fsn1-dc4-prod/<profile>/values.yaml`.

Publishing queues by site. Landscape writes share a queue across Blogs runs. The queues order jobs by when they arrive, so an older run can reach Deploy after a newer one. Other repositories have their own GitHub Actions queues.

To build and run an image locally, set `BLOG_SITE` to the profile ID.

```sh
docker buildx build --file Containerfile --build-arg BLOG_SITE=sayakm-me --load --tag blogs/sayakm-me:local .
docker run --rm --read-only --tmpfs /tmp:rw,mode=1777 --publish 127.0.0.1:8080:8080 blogs/sayakm-me:local
```

### Private registry setup

Use a personal Azure Container Registry with anonymous pulls disabled. The GitHub-hosted runner and the Kubernetes nodes both need network access to its registry endpoints. All three blog hostnames serve anonymous requests.

1. Confirm that the personal ACR's **Overview → Login server** matches `sayakm-gzgnczeparachshy.azurecr.io`. The three Landscape wrappers use this hostname with their `blogs/<app>` paths.
2. In Azure **Managed Identities**, open the existing user-assigned publisher identity. Under **Settings → Federated credentials → Add Credential**, add one credential for each site. In **GitHub Actions deploying Azure resources**, use owner `SayakMukhopadhyay`, repository `blogs`, entity type **Environment**, and the site environment from the table. All three use issuer `https://token.actions.githubusercontent.com` and audience `api://AzureADTokenExchange`. [Microsoft managed identity federation setup](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation-create-trust-user-assigned-managed-identity#configure-a-federated-identity-credential-on-a-user-assigned-managed-identity) · [GitHub OIDC subjects](https://docs.github.com/en/actions/reference/security/oidc#example-subject-claims)

   | GitHub Environment   | Name-based OIDC subject                                       |
   | -------------------- | ------------------------------------------------------------- |
   | `cmdrgarud-blog`     | `repo:SayakMukhopadhyay/blogs:environment:cmdrgarud-blog`     |
   | `garudkarmadei-blog` | `repo:SayakMukhopadhyay/blogs:environment:garudkarmadei-blog` |
   | `sayakm-me`          | `repo:SayakMukhopadhyay/blogs:environment:sayakm-me`          |

   Confirm the repository's subject format before creating the credentials. For immutable subjects, use `repo:SayakMukhopadhyay@<owner-id>/blogs@<repo-id>:environment:<environment>` for each site. If the Azure preset supplies a different subject, use **Other issuer** to enter the exact subject for that site. The following read-only checks show the repository creation date, IDs, and OIDC subject settings. [GitHub immutable OIDC subjects](https://docs.github.com/en/actions/reference/security/oidc#immutable-subject-claims) · [GitHub OIDC API](https://docs.github.com/en/rest/actions/oidc#get-the-customization-template-for-an-oidc-subject-claim-for-a-repository)

   ```sh
   gh api repos/SayakMukhopadhyay/blogs --jq '{created_at, owner_id: .owner.id, repo_id: .id}'
   gh api -H 'X-GitHub-Api-Version: 2026-03-10' repos/SayakMukhopadhyay/blogs/actions/oidc/customization/sub
   ```

3. Check the registry's permission mode under **Properties**. In the ACR resource's **Access control (IAM)**, confirm the publisher role on the existing managed identity.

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

1. Complete [private registry setup](#private-registry-setup) and configure the repository variables, site environments, and GitOps App credentials under [Kubernetes delivery](#kubernetes-delivery). Review and land the three chart wrappers with the verified personal ACR hostname and the Traefik origin grants. Reconcile the production External Secrets release before activating the Blogs ApplicationSet.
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
