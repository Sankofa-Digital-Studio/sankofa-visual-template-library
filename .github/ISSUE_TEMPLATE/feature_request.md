---
name: Feature Request / Component Promotion
about: Propose a new reusable component or promote a hardened primitive from a downstream Sankofa project
title: "feat(<component>): "
labels: enhancement
---

## Motivation & Use Case
Describe the UI pattern or native web primitive to add or promote.

## Source Project (If Promoting Upstream)
- **Origin Repo**:
- **Origin File(s)**:
- **Framework-Agnostic Core Needed (`src/library/native/`)?**: Yes / No

## Acceptance Criteria
- [ ] Native web-platform primitives preferred before custom JS (`sankofa-web-guidance-baseline`)
- [ ] Accessible keyboard + mobile touch behavior (`>= 38px` targets, zero horizontal overflow)
- [ ] Registered in `registry.js`, `componentGuidance.js`, `provenance.json`, and covered by Vitest

- [ ] Reuse existing semantic icons, accessible names and design tokens; no clamped text or mid-word breaks
- [ ] Include expected import/export, test, documentation and consumer compatibility criteria
- [ ] Identify acceptance owner and evidence; use synthetic fixtures only
