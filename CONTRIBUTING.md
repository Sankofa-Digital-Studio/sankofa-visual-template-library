# Contributing to Sankofa Visual Template Library

Thank you for contributing to the **Sankofa Visual Template Library**, the shared component design system, native web-platform primitive catalog, and project foundation for Sankofa Digital applications.

## Code of Conduct

All contributors must uphold our [Code of Conduct](CODE_OF_CONDUCT.md).

## Branching & Promotion Workflow

- `dev`: Active integration branch; integrate accepted work here first.
- `preview`: Last verified integration snapshot and release-candidate UAT.
- `main`: Owner-approved deliverable, always paired with an annotated SemVer tag.
- Temporary branches exist only for active work. Review oldest PRs first, integrate verified changes, then close and prune reconciled branches (including Dependabot). No force-push to shared branches. A full release aligns all three to the very same commit.

See [release governance](docs/github-governance.md) and the [PR checklist](.github/PULL_REQUEST_TEMPLATE.md).

### Upstream-First Component Promotion Trail

When extracting a reusable component or native primitive from a downstream Sankofa repository (such as `prismview`, `sankofa-water-pwa`, `phekong-commerce-platform`, or `sankofa-digital-za`):

1. Promote the reusable primitive into this repository on a feature branch first.
2. Register the component in `src/library/docs/registry.js`, `src/showcase/componentGuidance.js`, `src/showcase/components/LivePreviewContainer.jsx`, and `packages/ui/index.js`.
3. Record the origin and adaptation notes in `src/library/docs/provenance.json` and `CHANGELOG.md`.
4. Merge into `dev`, verify CI, fast-forward `preview`, obtain owner approval for a tagged `main` release, and then sync the promoted primitive back into downstream repositories with a provenance link.

## Commit Message Standards

We use [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<scope>): <short description>
```

Types: `feat`, `fix`, `docs`, `refactor`, `style`, `test`, `chore`, `ci`.

## Mandatory Quality Gate Before Opening a PR

Run all checks locally before pushing:

```sh
npm ci
npm run ui:check
npm run ui:verify
npm test
npm run test:legal
npm run platform:validate
npm run build
npx playwright-core install chromium
npm run test:browser
```

Requirements:
- **0** Vitest failures (including `registry.test.js` and `new-components-audit.test.jsx`).
- **0** Vite build errors or CSS import warnings.
- No new legacy-web-pattern regressions. Run the approved, pinned Modern Web Guidance scanner separately where available; do not silently install an unreviewed latest version.
- Complete mobile/offline guidance entry in `src/showcase/componentGuidance.js` for every registered component.
- No secrets, private keys, or customer data committed.
