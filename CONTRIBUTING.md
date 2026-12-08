# Contributing to Sankofa Visual Template Library

Thank you for contributing to the **Sankofa Visual Template Library**, the shared component design system, native web-platform primitive catalog, and project foundation for Sankofa Digital applications.

## Code of Conduct

All contributors must uphold our [Code of Conduct](CODE_OF_CONDUCT.md).

## Branching & Promotion Workflow

- `main`: Production-ready release branch.
- `dev`: Active integration branch where verified feature branches are merged first.
- `feat/<topic>` / `fix/<topic>` / `sankofa/<topic>`: Short-lived feature and fix branches created off `dev` (or `main` for hotfixes).

### Upstream-First Component Promotion Trail

When extracting a reusable component or native primitive from a downstream Sankofa repository (such as `prismview`, `sankofa-water-pwa`, `phekong-commerce-platform`, or `sankofa-digital-za`):

1. Promote the reusable primitive into this repository on a feature branch first.
2. Register the component in `src/library/docs/registry.js`, `src/showcase/componentGuidance.js`, `src/showcase/components/LivePreviewContainer.jsx`, and `packages/ui/index.js`.
3. Record the origin and adaptation notes in `src/library/docs/provenance.json` and `CHANGELOG.md`.
4. Merge into `dev`, verify CI passes, and then sync the promoted primitive back into downstream repositories with a provenance link.

## Commit Message Standards

We use [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<scope>): <short description>
```

Types: `feat`, `fix`, `docs`, `refactor`, `style`, `test`, `chore`, `ci`.

## Mandatory Quality Gate Before Opening a PR

Run all checks locally before pushing:

```sh
npm test
npm run build
npx -y modern-web-guidance@latest legacy-scan src/library/native src/index.css --json
```

Requirements:
- **0** Vitest failures (including `registry.test.js` and `new-components-audit.test.jsx`).
- **0** Vite build errors or CSS import warnings.
- **0** Modern Web Guidance `legacy-scan` findings in newly added or modernized files.
- Complete mobile/offline guidance entry in `src/showcase/componentGuidance.js` for every registered component.
- No secrets, private keys, or customer data committed.
