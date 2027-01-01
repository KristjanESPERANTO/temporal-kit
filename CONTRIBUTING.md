# Contributing to Temporal Kit

Thank you for your interest in contributing! We welcome contributions from the community.

## Development Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/KristjanESPERANTO/temporal-kit.git
    cd temporal-kit
    ```

2.  **Install dependencies:**

    ```bash
    npm ci
    ```

3.  **Start development mode:**

    ```bash
    node --run dev          # Watch mode for development
    ```

## Quality Checks

Run the full validation pipeline before submitting a PR:

```bash
node --run test
```

This runs both typechecks, linting, the documentation check, tests with
coverage, and the build. To run only the tests once, use `node --run test:run`.

`node --run check:docs` verifies that every exported function is listed in
`docs/API.md` and that the TypeScript snippets in the docs compile. It does not
verify output comments.

## Testing

We use [Vitest](https://vitest.dev/) for testing.

```bash
node --run test:run     # Run tests once
node --run test:ui      # Open Vitest UI
```

## Release Management (Maintainers Only)

We use [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) to automate releases.

```bash
node --run release        # Auto-bump patch version (0.0.1 → 0.0.2)
node --run release:minor  # Bump minor version (0.0.2 → 0.1.0)
node --run release:major  # Bump major version (0.0.2 → 1.0.0)
```

This process automatically:

- Generates/updates `CHANGELOG.md` from conventional commits
- Bumps version in `package.json`
- Creates git commit and tag
- Updates the version in `docs/index.html`

### Publish Channels

- **Stable (`latest`)** is published via [.github/workflows/release.yml](./.github/workflows/release.yml) from GitHub Releases with tag `vX.Y.Z`.
- **Pre-release (`next`)** is published via [.github/workflows/release-next.yml](./.github/workflows/release-next.yml) from GitHub pre-releases (`vX.Y.Z-rc.N`, `-beta.N`, etc.).
- **Smoke mode:** `release-next.yml` supports manual `workflow_dispatch` with `dry_run: true`.

### Maintainer Release Flow

1. Run `node --run test` locally and ensure branch CI is green.
2. Bump and tag using `node --run release` / `release:minor` / `release:major`.
   This updates `CHANGELOG.md`, `package.json`, `docs/index.html`, and creates a local git tag.
3.  Push the release commit and tag, then create the GitHub Release:

    ```bash
     node --run release:publish
    ```

        This pushes `main` and its tags to `origin`, then creates the stable GitHub Release for the version in `package.json`. The release event triggers the npm publish workflow. The script requires the `gh` CLI to be authenticated.

4. Verify workflow success and npm package visibility.

For security requirements (Trusted Publishing/OIDC, provenance, incident response), see [SECURITY.md](./SECURITY.md).

## Project Standards

- **Modern exports:** Proper `exports` field with type/import/default conditions.
- **Source maps:** Full debugging support in development.
- **100% coverage:** All PRs must maintain the strict coverage threshold.
- **Conventional commits:** Used to auto-generate `CHANGELOG.md` on release.

## Repository Structure

```
src/
├── types/          # Core type definitions (DateLike, TimeLike unions)
├── guards/         # Type guards (isPlainDate, isZonedDateTime, etc.)
├── compare/        # Comparison functions (isBefore, isAfter, min, max)
├── convert/        # Creation & conversion (now, fromISO, explicit conversions)
├── format/         # Intl-based formatting (format, formatTime, formatDateTime, formatRelative)
├── math/           # Arithmetic (add, subtract, startOf, endOf)
├── utils/          # Utilities (pipe)
├── index.ts        # Main entry (expects native Temporal)
└── polyfilled.ts   # Auto-loads polyfill for legacy environments
```

**Entry points:**

- `temporal-kit` — Expects native Temporal, throws a clear error if missing.
- `temporal-kit/polyfilled` — Auto-loads the optional `temporal-polyfill` peer for Node.js 24/25 and older browsers.

**Tooling:**

- **Biome** — Linting and formatting
- **Vitest** — Type-checked tests with 100% coverage threshold
- **TypeScript** — ESM modules and declarations
- **esbuild** — Standalone browser IIFEs
- **TypeScript** — Strict mode, latest compiler features
