# NoteDeck - Development

NoteDeck is a React SPA in the `@notedeck/app` PNPM workspace, built with Vite and Tailwind CSS and deployed to Cloudflare Workers.

The `@notedeck/app` app consumes the built TSX package and stylesheet from `@notedeck/components`. Tailwind runs in the app and scans the component sources; runtime dependencies are declared by the component package and React is supplied by the app.

Deployment uses GitHub Actions to handle versioning and releases; the Cloudflare Dashboard and GitHub connectors are not used. A “redeploy only” mode is provided for disaster recovery scenarios or for cases where a new code release is not required.

## Commands

- `pnpm dev`  
  Runs `@notedeck/app` and its packages.

- `pnpm fmt`  
  Runs the Oxfmt checks.

- `pnpm lint`  
  Runs the Oxlint checks.

- `pnpm build`  
  Builds `@notedeck/app` as a production-ready SPA bundle.

- **There is no deploy script...**\
  Use the “_Release & Deploy_” GitHub Actions pipeline for versioning and deployment.

## Development Flow

- Create a new branch and commit changes.
- Add changesets with `pnpm changeset`. Use the _imperative_ grammatical mood.
- Raise a pull request and, when checks pass, complete it with a squash merge.
- When ready for release, manually trigger the “_Release & Deploy_” pipeline in GitHub.
