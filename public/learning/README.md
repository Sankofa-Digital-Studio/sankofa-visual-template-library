# Sankofa learning controls
Open /learning/index.html for the interactive example. Import index.mjs and include controls.css from this directory together. The package has no framework dependencies.
OneClueChanges accepts a facts record, change with key and value, optional title and showChange boolean. Render again with showChange true after the initial response.
ConfidenceCheck accepts name (unique per fieldset in a form), labels, optional selected index value and onChange(index). Selection is required by native form validation. Consumers own grading, content and persistence. Pin a reviewed Git revision and check file digests when bundling for offline use.

## LearnerDashboard
Import LearnerDashboard and revisionPath from ./dashboard.mjs and include dashboard.css. Pass levels (ordered labels), optional guide (one prompt per level), and topics. Each topic supplies group, name, pending, status, href, practice, resource, resourceLabel and observations. Pass only submitted decisions with level (one-based), pass, confidence (0–2), skill, prompt, response and why. The host validates records and owns progress, resource selection and persistence. The path takes one priority per topic, confident misses first, then other misses, incomplete cases and untested topics. Totals are evidence counts, never mastery ratings.

## MasteryHistory and ProgressPortability
Import from ./progress.mjs with progress.css. MasteryHistory accepts levels and completed attempts with topic, ISO at or null, optional score and total, summary, levels of score/total, and gaps. Supply comparable assessments per topic. ProgressPortability accepts description, filename, maxBytes, download() returning JSON-compatible data, preview(value) returning a read-only plan with summary, and commit(value, plan) returning a status string. The host must validate all data, handle concurrency and decide how to merge. Transfers are user-initiated plaintext files. No analytics, accounts or upload endpoint.
