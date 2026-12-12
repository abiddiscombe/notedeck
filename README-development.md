# NoteDeck - Development

NoteDeck is a React SPA, built with Vite, and deployed to Cloudflare Workers.

Deployment uses the GitHub Actions to handle versioning and releases; the Cloudflare Dashboard or GitHub connectors are not used. A "redeploy only" mode is provided to facilitate migration to a new Workers project or for scenarios where a new code release is not required.

## Commands

- `pnpm dev`\
  Runs the SPA in Vite's dev mode.

- `pnpm fmt`\
  Runs the Oxfmt checks.

- `pnpm lint`\
  Runs the Oxlint checks.

- `pnpm build`\
  Creates a production-ready SPA bundle.

There is no deploy script. Use the "_Release & Deploy_" GitHub Actions pipeline for versioning and deployments.

## Development Process

- Create a new branch, and commit changes.
- When applicable, add the changeset file(s) with `pnpm changeset`.
- Raise a Pull Request - and when checks pass - complete with squash merge.
- When ready for release, manually trigger the "_Release & Deploy_" pipeline in GitHub.
