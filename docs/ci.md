# CI workflow reference

Reusable workflows live in `.github/workflows`. Quality, security, Supabase and mobile regression run on dev, preview, main, and PRs. Reusable workflows retain read-only permissions. The approved release workflow runs the same checks before creating an annotated tag; it never advances shared branches or bypasses protected rules. See [governance](github-governance.md).

CI and browser checks use scoped read-only permissions. The tag and cleanup jobs alone use repository contents write permissions. Build and dependency code are not run in write-privileged jobs. The release workflow validates exact branch ancestry and waits for the production commit marker before deleting approved, unchanged, reconciled refs.
