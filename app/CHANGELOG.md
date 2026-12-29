# @notedeck/app

## 2.3.0

### Minor Changes

- 9792b5e: Refactors codebase structure and database models
- bd42210: Updates deployment mechanisms to target Cloudflare Workers

### Patch Changes

- 07ce41b: Migrates formatting from Prettier to [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html).
- 62da3d4: Updates internal code style to follow NodeJS' [subpath imports](https://nodejs.org/api/packages.html#subpath-imports) alias syntax.
- 07ce41b: Migrates linting from ESLint to [Oxlint](https://oxc.rs/docs/guide/usage/linter.html).
- 07ce41b: Updates application dependencies (1/2)
- 9792b5e: Updates application dependencies (2/2)

## 2.2.0

### Minor Changes

- d24c30d: Removes the theme heading from the settings panel and improves internal code structure

### Patch Changes

- d24c30d: Resolves an issue where note theme selection did not use a pointer-style cursor
- d24c30d: Resolves an issue where the note menu did not respect a minimum width

## 2.1.4

### Patch Changes

- 7e08aef: Internal-only changes to support containerised deployments

## 2.1.3

### Patch Changes

- b52771a: Internal-only changes to support containerised deployments
- 50f9007: Updates project dependencies

## 2.1.2

### Patch Changes

- e2d91b7: Updates project dependencies

## 2.1.1

### Patch Changes

- f1d46d6: Refactors the Button component to remove `duration` class. This resolves an issue where UI components would appear to "flash" in the previous theme color when toggling dark/light mode.
- 23da6aa: Refactors internal code to remove the use of custom Tailwind CSS selectors.

## 2.1.0

### Minor Changes

- b3e05a2: Implements the Changesets tool for semver management

### Patch Changes

- 0655ae2: Upgrades core dependencies and fixes newly identified linting errors.
