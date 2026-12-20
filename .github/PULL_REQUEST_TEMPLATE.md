## Summary
<!-- Concise description of the component, primitive promotion, or fix. -->

## Type of Change
- [ ] New reusable component / native primitive promotion
- [ ] Bug fix or accessibility improvement
- [ ] Documentation / provenance trail update
- [ ] CI / tooling / dependency update

## Provenance Trail (If Promoted From a Sibling Repo)
- **Source Repository**:
- **Source Path(s)**:
- **Updated `src/library/docs/provenance.json` and `CHANGELOG.md`**: Yes / N/A

## Quality Gate Checklist
- [ ] `npm test` passes with 0 failures
- [ ] `npm run build` succeeds cleanly
- [ ] `npx -y modern-web-guidance@latest legacy-scan` reports 0 findings on touched files
- [ ] Registry entry, live preview, and `componentGuidance.js` added (if new component)
- [ ] No secrets, tokens, or private data included

## Closure and release
- [ ] Existing Sankofa icon semantics retained; narrow layouts do not clamp, clip or split words.
- [ ] Feature enters dev (if present), then preview; main remains the last tagged deliverable until explicitly released.
- [ ] PR is closed and its branch pruned once accepted/merged (including Dependabot branches).
- [ ] Any unique work on superseded branches has been reconciled; no shared history rewritten.
- [ ] Main promotion includes an annotated version tag; deployment and public production alias are verified.
