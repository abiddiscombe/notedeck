# NoteDeck - Development

NoteDeck is a React SPA built with Vite and Tailwind CSS, deployed to Cloudflare Workers.

Deployment uses GitHub Actions to handle versioning and releases; the Cloudflare Dashboard and GitHub connectors are not used. A “redeploy only” mode is provided for disaster recovery scenarios or for cases where a new code release is not required.

## Commands

- `pnpm dev`  
  Runs the SPA in Vite’s development mode.

- `pnpm fmt`  
  Runs the Oxfmt checks.

- `pnpm lint`  
  Runs the Oxlint checks.

- `pnpm build`  
  Creates a production-ready SPA bundle.

- **There is no deploy script...**\
  Use the “_Release & Deploy_” GitHub Actions pipeline for versioning and deployment.

## Development Flow

- Create a new branch and commit changes.
- When applicable, add changeset file(s) with `pnpm changeset`.
- Raise a pull request and, when checks pass, complete it with a squash merge.
- When ready for release, manually trigger the “_Release & Deploy_” pipeline in GitHub.
