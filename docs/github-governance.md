# GitHub governance

The standard teams are Leads, Developers, Triage, UAT, and Observers. Every generated repository receives one Project V2 board named after the project, statuses `ToDo`, `In Progress`, `Review`, `In Review`, `Rejected`, and `Done`, plus the common labels listed in the generator reference.

The CLI supports dry-run planning first. Applying organization changes requires a GitHub App or fine-grained token with only the scopes needed for the selected operation.

## Release delivery standard

Keep only dev, preview and main. Review oldest PRs first, retain every accepted contribution in the integrated history, close verified PRs and remove only reconciled branches. Run the package, quality, browser, security and dependency gates on the integrated SHA. Main promotion requires explicit owner approval and an annotated tag matching root SemVer. No force-push to shared trunks.

A full release leaves the three branches aligned. The owner-approved release workflow is scoped to the committed approval manifest and expected parent. It creates an annotated tag on preview only after all checks pass; a maintainer advances main to that exact SHA. A separate cleanup job waits for the public production marker and all three branches at that SHA; it deletes only explicitly recorded branch tips that remain unchanged and are ancestors of the release. Any drift or branch-protection denial stops cleanup. Future releases require a fresh explicit approval manifest and new version; do not reuse a completed authorization.

Record final deployment links and check IDs on the relevant PRs and issues. Mark accepted work Done only after production verification, and keep device/UAT follow-ups separate. A Project V2 board is the governance target; the generator plans board setup, not proof that one already exists.

See [CI reference](ci.md), [PR checklist](../.github/PULL_REQUEST_TEMPLATE.md), [security policy](../SECURITY.md) and [support](../SUPPORT.md).
