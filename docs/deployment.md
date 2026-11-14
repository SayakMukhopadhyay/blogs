# GitHub Pages deployment

This repository is the authoritative source for three independently deployed GitHub Pages sites:

| Source application        | Destination repository                 | Artifact                  | Custom domain        |
| ------------------------- | -------------------------------------- | ------------------------- | -------------------- |
| `apps/sayakm-me`          | `SayakMukhopadhyay/sayakm-me`          | `site-sayakm-me`          | `sayakm.me`          |
| `apps/cmdrgarud-blog`     | `SayakMukhopadhyay/cmdrgarud-blog`     | `site-cmdrgarud-blog`     | `cmdrgarud.blog`     |
| `apps/garudkarmadei-blog` | `SayakMukhopadhyay/garudkarmadei-blog` | `site-garudkarmadei-blog` | `garudkarmadei.blog` |

`me` and `blog` are top-level domains. They are part of the application and repository identities, not removable descriptive suffixes. All three Next.js applications build for the root of their custom domain, without a repository-name base path. Each produces a static export in `out/`; deployment does not require a Node.js server.

## Workflow model

`.github/workflows/pipeline.yaml` is the only event-owning workflow. It runs CI for every pull request targeting `main`, for pushes to `main` that change a production build input, and for manual runs. Production inputs are the three production application trees, the shared theme package, all three pipeline workflow files, the Node.js version, the npm manifests and lockfile, and the shared TypeScript configuration. The sample application and repository-only documentation, licence, provenance, lint, and formatting changes do not start a production deployment. A manual run performs CI from any selected ref, but it publishes artifacts and dispatches deployment only when selected on `main`.

The pipeline calls `.github/workflows/ci.yaml` and `.github/workflows/trigger-deploy-pages.yaml` as reusable workflows. CI installs the root lockfile through `checkout-dependencies@v1`, runs formatting, lint, and TypeScript checks, then builds each application through npm's workspace selector. Each matrix job validates the final `out/` directory with `validate-static-site@v1`. If any production input changes, all three applications are validated and released together so a shared-theme or dependency change cannot leave the sites on structurally different versions. Each application's production output is built exactly once per run.

CI uploads each generated `out/` directory as a seven-day ordinary workflow artifact only for an eligible `main` deployment. Artifact names remain `site-sayakm-me`, `site-cmdrgarud-blog`, and `site-garudkarmadei-blog`. The dispatch workflow starts only after the complete CI workflow succeeds. Each matrix job uses `dispatch-pages-deployment@v1` and the `BLOGS_PUBLISHER_TOKEN` fine-grained personal access token to send a fixed `deploy-pages` repository-dispatch event containing the source repository, workflow run ID, commit SHA, and artifact name. It does not check out, modify, commit to, or push to a destination repository.

Each destination workflow validates the fixed source repository and artifact name before calling `deploy-pages-artifact@v1` with the exact source workflow run ID. The action uses `BLOGS_PUBLISHER_TOKEN` only to download the artifact from the private source repository. It validates and repackages that artifact, then configures and deploys Pages with the destination job's repository-scoped `github.token`.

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
9. Verify the source `CI/CD Pipeline` workflow and each destination `Deploy to GitHub Pages` workflow in the Actions tab. A destination can be retried manually with the successful source workflow run ID while its artifact is retained.

## Destination repository contract

Each destination repository contains only its `.github/workflows/deploy-pages.yaml` workflow and human-maintained repository metadata. It contains no application source, npm project, `out/`, `dist/`, or `site/` directory. Generated output exists only as short-lived workflow artifacts.

The destination deployment workflow listens for its validated `deploy-pages` repository-dispatch event and supports a manual run that requires a source `blogs` workflow run ID. It does not check out the destination repository, install dependencies, build the application, commit, or push. Its artifact contract is independent of the source framework, so the Next.js migration requires no destination workflow change.

It delegates the artifact mechanics to the released personal action:

```yaml
- uses: SayakMukhopadhyay/github-actions/deploy-pages-artifact@v1
  with:
    github-token: ${{ secrets.BLOGS_PUBLISHER_TOKEN }}
    source-repository: SayakMukhopadhyay/blogs
    source-run-id: ${{ inputs.source_run_id }}
    artifact-name: site-sayakm-me
```

The deployment job grants its automatic `GITHUB_TOKEN` `actions: read`, `contents: read`, `pages: write`, and `id-token: write`. Cross-repository artifact access uses `BLOGS_PUBLISHER_TOKEN`; Pages configuration and deployment use the destination job's `github.token`, so the personal access token does not perform the Pages deployment itself.

In each destination's Pages settings, select **GitHub Actions** as the publishing source and preserve the exact custom domain shown in the mapping table. With an Actions publishing source, GitHub stores the custom domain in repository Pages settings; a committed `CNAME` file is not required.

## Operations

- A failed source build uploads no complete release and dispatches no destination.
- A successful source run retains each build artifact for seven days.
- A destination deployment failure leaves the previous Pages release active.
- To retry during the retention window, manually run the destination workflow with the source workflow run ID and optional source commit SHA.
- After artifact expiry, rerun the source publishing workflow to create fresh artifacts and dispatch all three destinations.
- Pull-request validation has no event path to `BLOGS_PUBLISHER_TOKEN`.
