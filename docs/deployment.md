# GitHub Pages deployment

This repository is the authoritative source for three independently deployed GitHub Pages sites:

| Source application | Destination repository | Custom domain |
| --- | --- | --- |
| `apps/sayakm-me` | `SayakMukhopadhyay/sayakm-me` | `sayakm.me` |
| `apps/cmdrgarud-blog` | `SayakMukhopadhyay/cmdrgarud-blog` | `cmdrgarud.blog` |
| `apps/garudkarmadei-blog` | `SayakMukhopadhyay/garudkarmadei-blog` | `garudkarmadei.blog` |

`me` and `blog` are top-level domains. They are part of the application and repository identities, not removable descriptive suffixes. All three Astro applications build for the root of their custom domain, without a repository-name base path.

## Workflow model

`.github/workflows/validate.yml` builds all three applications for every pull request targeting `main`. It has read-only repository permissions and never references publishing credentials.

`.github/workflows/publish.yml` runs for pushes to `main` and for manual runs selected on `main`. Its build matrix installs the root lockfile, validates and builds each application through npm's workspace selector, and uploads each generated `dist` directory as a short-lived workflow artifact. Each application's production output is built exactly once per run. The publish matrix depends on the complete build matrix, so no destination is modified unless all three builds succeed.

Each publish job mints a GitHub App installation token scoped to one destination repository, checks out that repository, and synchronizes the downloaded output only into `site/`. It creates a normal, non-forced commit containing the complete source repository and source commit SHA. If `site/` is unchanged, it does not create a commit or trigger another deployment.

Production workflow runs are serialized without cancellation. This prevents a newer run from cancelling an older run after only some destinations have been updated. The three destination pushes cannot form a distributed transaction, so a network or repository-rule failure can still leave a partial release; rerun the failed source workflow after resolving the failure.

## GitHub App

Create a private GitHub App, such as `blogs-publisher`, and install it on exactly these selected repositories:

- `SayakMukhopadhyay/sayakm-me`
- `SayakMukhopadhyay/cmdrgarud-blog`
- `SayakMukhopadhyay/garudkarmadei-blog`

Grant only these repository permissions:

- Metadata: read, which GitHub grants implicitly
- Contents: read and write

The App does not need Actions, Administration, Pages, or Workflows permission and does not need webhook subscriptions. In particular, withholding Workflows permission prevents the publisher from changing files under `.github/workflows/` in a destination repository.

Configure the following in the `blogs` repository:

| GitHub setting | Name | Value |
| --- | --- | --- |
| Actions repository variable | `BLOGS_PUBLISHER_CLIENT_ID` | The GitHub App client ID |
| Actions repository secret | `BLOGS_PUBLISHER_PRIVATE_KEY` | The complete PEM private key generated for the App |

Do not configure these credentials in the destination repositories. They use only their automatic, repository-scoped `GITHUB_TOKEN` to deploy Pages artifacts.

If a destination's `main` branch requires pull requests, add the publishing App to that ruleset's direct-push bypass list. Do not grant the App Workflows permission as a workaround. A push made with this dedicated App token triggers the destination workflow; the source repository's automatic `GITHUB_TOKEN` cannot write to the destination repositories and must not be used for this purpose.

## Destination repository contract

Each destination repository keeps human-maintained files such as its README and `.github/workflows/deploy-pages.yml` outside `site/`. Its source-side Astro project and old build workflow are removed during cutover. Generated files under `site/` are never edited manually.

The destination deployment workflow must run on pushes to `main` that change `site/**`, and it should also support `workflow_dispatch`. It checks out the destination commit, verifies `site/index.html`, and uses these GitHub-maintained actions:

```yaml
- uses: actions/checkout@v7
- uses: actions/configure-pages@v6
- uses: actions/upload-pages-artifact@v5
  with:
    path: ./site
    include-hidden-files: true
- uses: actions/deploy-pages@v5
```

The deployment job needs only:

```yaml
permissions:
  pages: write
  id-token: write
environment:
  name: github-pages
```

Use `pages` as the concurrency group with `cancel-in-progress: false`. In each destination's Pages settings, select **GitHub Actions** as the publishing source and preserve the exact custom domain shown in the mapping table. With an Actions publishing source, GitHub stores the custom domain in repository Pages settings; a committed `CNAME` file is ignored and is not required.

The destination workflow never commits or pushes. Consequently, a source publish produces one destination push and one Pages deployment without a feedback loop.

## Operations

- A failed build modifies no destination repository.
- A non-fast-forward destination push fails safely; the publisher never force-pushes.
- A destination deployment failure leaves the previous Pages release active. Rerun that destination workflow, or invoke its manual workflow on `main`; rerunning the source workflow with byte-identical output deliberately creates no new destination commit.
- The private key is used only by the trusted production workflow. Pull-request validation has no event path to the App credentials.
