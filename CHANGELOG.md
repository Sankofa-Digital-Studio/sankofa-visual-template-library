## Reference status

Added a responsive reference status strip with accessible actions for draft review.

# Changelog

## [1.1.0] - 2026-12-20

### Added

- Added TopicBrowser and shared semantic icons with accessible names; preserve whole-word labels and layout-aware paging.
- Added responsive ReferenceStatus and ConsentManager; include their styles in the packed UI consumer.
- Added resilient offline delivery recovery and mobile navigation state restoration.

### Changed

- Standardized README, installation and compatibility guidance, community and release documentation, and permanent environment aliases. Added a commit/version marker and guarded tag and branch-cleanup acceptance workflow.
- Reconciled all active feature and dependency changes with the existing registry (65 entries, 63 publicly importable entries, 78 named exports).
- Upgraded Supabase, Autoprefixer, jsdom, Playwright and Vite; migrated JSX handling to the Vite 8 transformer and verified the packed consumer.
- Consolidated mobile consent layout, removed clipped display copy, and aligned compact icon conventions.

## [1.0.0] - 2026-12-08

### Added & Hardened

- Generate the component inventory and supported package exports from the registry. Add a self-contained ESM package build, stylesheet, and downstream import verification.

## Historical changes prior to v1.0.0

- Added the Sankofa platform package boundaries, Supabase foundation migration, reusable CI workflows, public/member documentation, and dry-run project generator.
- Added responsive showcase navigation, shareable component links, keyboard detail tabs, and browser scroll restoration.
- Added an installable showcase with offline component copies, portable save and sync controls, and an opt-in IndexedDB outbox.
- Added an in-app mobile and offline guide, component guidance, and regression coverage in Vitest and Chromium.
- Added 18 reusable components across sibling Sankofa projects (`WorkflowCards`, `WorkflowSystemMap`, `CapabilityDisclosure`, `FilterToolbar`, `GroupedTabNav`, `ProgressBar`, `Sparkline`, `DeliveryProcessFlow`, `CapabilityGrid`, `PrinciplesMatrix`, `DirectContactPanel`, `CoverageProgressCard`, `CourseworkMarksPlanner`, `DiagnosticAssessmentCard`, `RepairStudioCard`, `WorkspaceActionStrip`, `OperationalMetricStrip`, `InteractiveStatCard`) bringing the registry to 59 hardened components.
- Promoted 4 Modern Web Guidance native web-platform primitives from `prismview` (`src/library/native/nativeDialogs.js`, `src/library/native/overlayInert.js`, `src/library/native/native-primitives.css`) and wrapped them as 3 new React 19 showcase components (`NativePromptDialog`, `BlockingBusyOverlay`, `ContainerAdaptiveSurface`), modernized `src/index.css` to standard `scrollbar-color`/`scrollbar-width` with gated `@supports not` fallback, and brought the audited registry to **62** components (`feat/native-web-primitives`).
- Added full GitHub Community Standards (`LICENSE`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, PR template, and Bug/Feature issue templates) and dedicated native primitives documentation (`docs/native-web-primitives.md`).
- Hardened the installable PWA (`public/manifest.webmanifest`, `public/offline.html`, full favicon and maskable icon pack, `scripts/showcase-worker.js` `supabase.co`/`/api/` bypasses and offline shell fallback) and added [vercel.json](vercel.json) Edge Security Headers + `.env.example` for production Vercel hosting (`https://sankofa-visual-template-library.vercel.app`).
- Connected downstream `sankofa-digital-za` `design-system.html` to consume 5 live `@sankofa/ui` components (`Button`, `FilterToolbar`, `StatusBadge`, `WorkflowSystemMap`, `DirectContactPanel`) with direct `/?component=<id>` deep-links back into the showcase.
