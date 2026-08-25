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

`.github/workflows/publish.yml` runs for pushes to `main` that change a production build input, and for manual runs selected on `main`. Production inputs are the three application trees, the shared package tree, the publishing workflow, the Node.js version, the npm manifests and lockfile, and the shared TypeScript configuration. Repository-only documentation, licence, provenance, lint, and formatting changes do not start a production deployment. Manual runs remain available when a full redeployment is needed without a source change.

The build matrix installs the root lockfile, validates and builds each application through npm's workspace selector, and uploads each generated `dist` directory as a seven-day immutable workflow artifact. If any production input changes, all three applications are validated and released together so a shared-theme or dependency change cannot leave the sites on structurally different versions. Each application's production output is built exactly once per run.

The dispatch matrix starts only after the complete build matrix succeeds. Each dispatch job uses the `BLOGS_PUBLISHER_TOKEN` fine-grained personal access token to send a `deploy-pages` repository-dispatch event containing the source repository, workflow run ID, commit SHA, application name, and artifact name. It does not check out, modify, commit to, or push to a destination repository.

Each destination workflow validates the fixed source repository, application name, and artifact name. It uses the same fine-grained personal access token to download the artifact from the exact source workflow run, validates the output, repackages it with `actions/upload-pages-artifact`, and deploys it with `actions/deploy-pages`.

Production source runs are serialized without cancellation. Destination deployments are also serialized independently. The three deployments cannot form a distributed transaction, so a destination-specific authentication, repository, or Pages failure can still leave a partial release; rerun the failed destination workflow with the same source run ID after resolving the failure.

## Fine-grained personal access token

Create one fine-grained personal access token owned by `SayakMukhopadhyay` and grant it access to exactly these selected repositories:

- `SayakMukhopadhyay/blogs`
- `SayakMukhopadhyay/sayakm-me`
- `SayakMukhopadhyay/cmdrgarud-blog`
- `SayakMukhopadhyay/garudkarmadei-blog`

Grant only these repository permissions:

- Metadata: read, which GitHub grants implicitly
- Actions: read
- Contents: read and write

Contents write is required for the source workflow to create repository-dispatch events in the destinations. Actions read is required for destination workflows to download artifacts from the private source repository. Fine-grained personal access token permissions apply uniformly to every selected repository, so the token has both permissions on all four repositories even though each workflow uses only the capability it needs.

The token does not need Administration, Pages, or Workflows permission. Use an expiration date and rotate the token before it expires. Do not use a classic personal access token with the broad `repo` scope.

Configure the following Actions secret in the `blogs` repository and in each of the three destination repositories:

| GitHub setting            | Name                    | Value                                  |
| ------------------------- | ----------------------- | -------------------------------------- |
| Actions repository secret | `BLOGS_PUBLISHER_TOKEN` | The fine-grained personal access token |

GitHub personal accounts do not provide organization-level Actions secrets across these repositories, so the same token must be configured as a repository secret in all four repositories. Never include the token in the repository-dispatch payload.

## Initial GitHub setup

1. Create `SayakMukhopadhyay/blogs` as a private repository without initializing it with generated files.
2. Ensure the three destination repositories exist and are public: `sayakm-me`, `cmdrgarud-blog`, and `garudkarmadei-blog`.
3. Generate the fine-grained personal access token only after all four repositories exist so they can be selected explicitly. Set `Actions` to read-only and `Contents` to read and write.
4. Add the token to all four repositories under **Settings > Secrets and variables > Actions > New repository secret**, using the exact name `BLOGS_PUBLISHER_TOKEN`.
5. Push the three destination repositories before the source repository so their `repository_dispatch` workflows are available when the first source build completes.
6. In each destination repository, open **Settings > Pages** and select **GitHub Actions** as the publishing source.
7. Configure each destination's custom domain according to the mapping above. Preserve the full `.me` and `.blog` domains.
8. Add the private source repository as the `origin` remote for this monorepo and push `main`. The first push builds all three applications, uploads their artifacts, dispatches all three destinations, and starts their Pages deployments.
9. Verify the source `Publish sites` workflow and each destination `Deploy to GitHub Pages` workflow in the Actions tab. A destination can be retried manually with the successful source workflow run ID while its artifact is retained.

## Destination repository contract

Each destination repository contains only its deployment workflow and human-maintained repository metadata. It contains no Astro source, npm project, `dist/`, or `site/` directory. Generated output exists only as short-lived workflow artifacts.

The destination deployment workflow listens for its validated `deploy-pages` repository-dispatch event and supports a manual run that requires a source `blogs` workflow run ID. It does not check out the destination repository, install dependencies, build Astro, commit, or push.

It uses these GitHub-maintained actions:

```yaml
- uses: actions/download-artifact@v8
- uses: actions/configure-pages@v6
- uses: actions/upload-pages-artifact@v5
- uses: actions/deploy-pages@v5
```

The deployment job grants its automatic `GITHUB_TOKEN` only `pages: write` and `id-token: write` in addition to read-only contents. Cross-repository artifact access uses `BLOGS_PUBLISHER_TOKEN`; the personal access token does not perform the Pages deployment itself.

In each destination's Pages settings, select **GitHub Actions** as the publishing source and preserve the exact custom domain shown in the mapping table. With an Actions publishing source, GitHub stores the custom domain in repository Pages settings; a committed `CNAME` file is not required.

## Operations

- A failed source build uploads no complete release and dispatches no destination.
- A successful source run retains each build artifact for seven days.
- A destination deployment failure leaves the previous Pages release active.
- To retry during the retention window, manually run the destination workflow with the source workflow run ID and optional source commit SHA.
- After artifact expiry, rerun the source publishing workflow to create fresh artifacts and dispatch all three destinations.
- Pull-request validation has no event path to `BLOGS_PUBLISHER_TOKEN`.
