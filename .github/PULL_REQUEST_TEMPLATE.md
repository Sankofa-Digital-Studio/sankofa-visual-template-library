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
- [ ] `npm ci`, `npm run ui:check` and `npm run ui:verify` pass; generated inventory matches exports
- [ ] `npm test` passes with 0 failures
- [ ] `npm run test:legal`, `npm run platform:validate` and browser regression pass
- [ ] `npm run build` succeeds cleanly
- [ ] Static asset case, accessible labels, keyboard and responsive checks pass; pinned scanner where available
- [ ] Registry entry, live preview, and `componentGuidance.js` added (if new component)
- [ ] No secrets, tokens, or private data included

## Closure and release
- [ ] Existing Sankofa icon semantics retained; narrow layouts do not clamp, clip or split words.
- [ ] Feature enters dev (if present), then preview; main remains the last tagged deliverable until explicitly released.
- [ ] PR is closed and its branch pruned once accepted/merged (including Dependabot branches); no unique commits lost.
- [ ] Issue or board updated with exact commit, CI links, evidence, and any outstanding physical-device UAT.
- [ ] Any unique work on superseded branches has been reconciled; no shared history rewritten.
- [ ] Main promotion includes an annotated version tag; deployment and public production alias are verified.
