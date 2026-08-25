# GitHub Pages deployment

This repository is the authoritative source for three independently deployed GitHub Pages sites:

| Source application        | Destination repository                 | Artifact                  | Custom domain        |
| ------------------------- | -------------------------------------- | ------------------------- | -------------------- |
| `apps/sayakm-me`          | `SayakMukhopadhyay/sayakm-me`          | `site-sayakm-me`          | `sayakm.me`          |
| `apps/cmdrgarud-blog`     | `SayakMukhopadhyay/cmdrgarud-blog`     | `site-cmdrgarud-blog`     | `cmdrgarud.blog`     |
| `apps/garudkarmadei-blog` | `SayakMukhopadhyay/garudkarmadei-blog` | `site-garudkarmadei-blog` | `garudkarmadei.blog` |

`me` and `blog` are top-level domains. They are part of the application and repository identities, not removable descriptive suffixes. All three Astro applications build for the root of their custom domain, without a repository-name base path.

## Workflow model

`.github/workflows/validate.yml` builds all three applications for every pull request targeting `main`. It has read-only repository permissions and never references publishing credentials.

`.github/workflows/publish.yml` runs for pushes to `main` and for manual runs selected on `main`. Its build matrix installs the root lockfile, validates and builds each application through npm's workspace selector, and uploads each generated `dist` directory as a seven-day immutable workflow artifact. Each application's production output is built exactly once per run.

The dispatch matrix starts only after the complete build matrix succeeds. Each dispatch job mints a short-lived GitHub App token scoped to one destination repository and sends a `deploy-pages` repository-dispatch event containing the source repository, workflow run ID, commit SHA, application name, and artifact name. It does not check out, modify, commit to, or push to a destination repository.

Each destination workflow validates the fixed source repository, application name, and artifact name. It creates a separate short-lived GitHub App token scoped to the `blogs` source repository with Actions read permission, downloads the artifact from the exact source workflow run, validates the output, repackages it with `actions/upload-pages-artifact`, and deploys it with `actions/deploy-pages`.

Production source runs are serialized without cancellation. Destination deployments are also serialized independently. The three deployments cannot form a distributed transaction, so a destination-specific authentication, repository, or Pages failure can still leave a partial release; rerun the failed destination workflow with the same source run ID after resolving the failure.

## GitHub App

Create a private GitHub App, such as `blogs-publisher`, and install it on exactly these selected repositories:

- `SayakMukhopadhyay/blogs`
- `SayakMukhopadhyay/sayakm-me`
- `SayakMukhopadhyay/cmdrgarud-blog`
- `SayakMukhopadhyay/garudkarmadei-blog`

Grant only these repository permissions:

- Metadata: read, which GitHub grants implicitly
- Actions: read
- Contents: read and write

Contents write is required only for the source workflow to create repository-dispatch events in the destinations. Actions read is required only for destination workflows to download artifacts from the source repository. Each workflow explicitly narrows its installation token to the single repository and permission required for that step.

The App does not need Administration, Pages, or Workflows permission and does not need webhook subscriptions. In particular, withholding Workflows permission prevents it from modifying files under `.github/workflows/`.

Configure the following setting in the `blogs` repository and in each of the three destination repositories:

| GitHub setting              | Name                          | Value                                              |
| --------------------------- | ----------------------------- | -------------------------------------------------- |
| Actions repository variable | `BLOGS_PUBLISHER_CLIENT_ID`   | The GitHub App client ID                           |
| Actions repository secret   | `BLOGS_PUBLISHER_PRIVATE_KEY` | The complete PEM private key generated for the App |

GitHub personal accounts do not provide organization-level Actions secrets across these repositories, so the App credentials must be configured in all four repositories. Never include an installation token or private key in the repository-dispatch payload.

## Destination repository contract

Each destination repository contains only its deployment workflow and human-maintained repository metadata. It contains no Astro source, npm project, `dist/`, or `site/` directory. Generated output exists only as short-lived workflow artifacts.

The destination deployment workflow listens for its validated `deploy-pages` repository-dispatch event and supports a manual run that requires a source `blogs` workflow run ID. It does not check out the destination repository, install dependencies, build Astro, commit, or push.

It uses these GitHub-maintained actions:

```yaml
- uses: actions/create-github-app-token@v3
- uses: actions/download-artifact@v8
- uses: actions/configure-pages@v6
- uses: actions/upload-pages-artifact@v5
- uses: actions/deploy-pages@v5
```

The deployment job grants its automatic `GITHUB_TOKEN` only `pages: write` and `id-token: write` in addition to read-only contents. Cross-repository artifact access uses the separately scoped GitHub App installation token.

In each destination's Pages settings, select **GitHub Actions** as the publishing source and preserve the exact custom domain shown in the mapping table. With an Actions publishing source, GitHub stores the custom domain in repository Pages settings; a committed `CNAME` file is not required.

## Operations

- A failed source build uploads no complete release and dispatches no destination.
- A successful source run retains each build artifact for seven days.
- A destination deployment failure leaves the previous Pages release active.
- To retry during the retention window, manually run the destination workflow with the source workflow run ID and optional source commit SHA.
- After artifact expiry, rerun the source publishing workflow to create fresh artifacts and dispatch all three destinations.
- Pull-request validation has no event path to the App credentials.
