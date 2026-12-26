# Sankofa Visual Template Library

A reusable React 19 + Tailwind CSS component library and installable visual showcase for Sankofa Digital products.

[![Sankofa CI](https://github.com/Sankofa-Digital-Studio/sankofa-visual-template-library/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Sankofa-Digital-Studio/sankofa-visual-template-library/actions/workflows/ci.yml) [![Mobile browser regression](https://github.com/Sankofa-Digital-Studio/sankofa-visual-template-library/actions/workflows/mobile-browser.yml/badge.svg?branch=main)](https://github.com/Sankofa-Digital-Studio/sankofa-visual-template-library/actions/workflows/mobile-browser.yml)

## Environments

| Environment | Purpose | Stable URL |
| --- | --- | --- |
| Production (main) | Tagged deliverable | [Production](https://sankofa-visual-template-library.vercel.app) |
| Preview (preview) | Release candidate and UAT | [Preview](https://sankofa-visual-template-library-preview.vercel.app) |
| Development (dev) | Integration verification | [Development](https://sankofa-visual-template-library-dev.vercel.app) |

Repository release: **v1.1.0**; UI workspace package: **@sankofa/ui 0.2.0** (private, authorized reuse). See [compatibility](docs/compatibility.md), [release governance](docs/github-governance.md) and [changelog](CHANGELOG.md). Each hosted build exposes its public version and commit at `/release.json`; verify that marker before accepting a release. Preview and development may be protected by Vercel Authentication.

## Overview

The **Sankofa Visual Template Library** provides a growing registry of reusable, white-label, highly customizable UI components, layout primitives, and hooks. The showcase count is derived from the component registry rather than hard-coded. Each component is paired with:
1. **Interactive Live Previews** (live prop tweaking, state triggers, modal openers, toast dispatches).
2. **Deep Architectural Explanations** (WAI-ARIA accessibility, layout shift mitigation, mobile bandwidth performance).
3. **Real-World Use Cases** (E-commerce storefronts, SaaS dashboards, mobile PWAs, and editorial branding).
4. **Customization Options & Props API** (prop names, types, default values, and description tables).
5. **Integration examples** with component imports and React usage.

---

## Component inventory

<!-- BEGIN GENERATED INVENTORY -->
The registry has **65 entries**. **63** have supported imports from `@sankofa/ui`.

| Registry entry | Category | Package API or internal status |
| --- | --- | --- |
| E-Commerce Product Card | Commerce | `ProductCard` |
| Featured Gifts & Hamper Showcase | Commerce | `FeaturedGifts` |
| Approved Image | Commerce & Content | `ApprovedImage` |
| Commerce Route Hero | Commerce & Content | `CommerceRouteHero` |
| Product Detail | Commerce & Content | `ProductDetail` |
| Consent Manager | Compliance & Legal | `ConsentManager` |
| Principles Matrix | Compliance & Legal | `PrinciplesMatrix` |
| South African Legal Policy Kit | Compliance & Legal | `LegalPolicyPage`, `LegalFooterLinks`, `PolicyDocumentIndex`, `ComplianceDisclaimer`, `PolicyCustomizer` |
| Featured Reviews Carousel/Grid | Data & Proof | `FeaturedReviews` |
| Impact & KPI Tracker | Data & Proof | `ImpactTracker` |
| Editorial Founder Story | Editorial & Content | `FounderStory` |
| Education Hub Section | Editorial & Content | `EducationHubSection` |
| Featured Recipes Grid | Editorial & Content | `FeaturedRecipes` |
| Action Feedback | Feedback & Overlays | `ActionFeedback` |
| Inline Feedback | Feedback & Overlays | `InlineFeedback` |
| Toast Notification System | Feedback & Overlays | `Toast` |
| Direct Contact Panel | Forms & Overlays | `DirectContactPanel` |
| Button | Foundations | `Button` |
| Capability Grid | Foundations | `CapabilityGrid` |
| Card | Foundations | `Card` |
| Feature Card | Foundations | `FeatureCard` |
| Progress Bar | Foundations | `ProgressBar` |
| useScrollLock Custom Hook | Hooks | `useScrollLock` |
| Container Adaptive Surface | Layout | `ContainerAdaptiveSurface` |
| Fluid Layout Container | Layout | `Container` |
| Semantic Section | Layout | `Section` |
| Capability Disclosure | Learning & Interaction | `CapabilityDisclosure` |
| Coursework Marks Planner | Learning & Interaction | `CourseworkMarksPlanner` |
| Coverage Progress Card | Learning & Interaction | `CoverageProgressCard` |
| Diagnostic Assessment Card | Learning & Interaction | `DiagnosticAssessmentCard` |
| Expandable Section | Learning & Interaction | `ExpandableSection` |
| Learner Progress Ribbon | Learning & Interaction | `LearnerProgressRibbon` |
| Repair Studio Card | Learning & Interaction | `RepairStudioCard` |
| Single Open Accordion | Learning & Interaction | `SingleOpenAccordion` |
| Topic Browser | Learning & Interaction | `TopicBrowser` |
| Breadcrumbs Navigation | Navigation | `Breadcrumbs` |
| Application Shell | Navigation & Shell | `ApplicationShell` |
| Command Palette | Navigation & Shell | `CommandPalette` |
| Delivery Process Flow | Navigation & Shell | `DeliveryProcessFlow` |
| Grouped Tab Nav | Navigation & Shell | `GroupedTabNav` |
| Responsive Navigation | Navigation & Shell | `ResponsiveNavigation` |
| Site Footer | Navigation & Shell | `SiteFooter` |
| Workflow Stepper | Navigation & Shell | `WorkflowStepper` |
| Workflow System Map | Navigation & Shell | `WorkflowSystemMap` |
| Blocking Busy Overlay | Operations & Feedback | `BlockingBusyOverlay`, `nextPaint`, `syncInertTarget`, `createBlockingLoaderController` |
| Data Table Shell | Operations & Feedback | `DataTableShell` |
| Export Menu | Operations & Feedback | `ExportMenu` |
| Filter Toolbar | Operations & Feedback | `FilterToolbar` |
| Interactive Stat Card | Operations & Feedback | `InteractiveStatCard` |
| Offline Save Button | Operations & Feedback | `OfflineSaveButton` |
| Offline Sync Status | Operations & Feedback | `OfflineSyncStatus` |
| Operational Metric Strip | Operations & Feedback | `OperationalMetricStrip` |
| Reference Status | Operations & Feedback | `ReferenceStatus` |
| Sparkline | Operations & Feedback | `Sparkline` |
| Status Badge | Operations & Feedback | `StatusBadge` |
| Workflow Cards | Operations & Feedback | `WorkflowCards` |
| Workspace Action Strip | Operations & Feedback | `WorkspaceActionStrip` |
| Accessible Dialog Modal | Overlays & Modals | `Modal` |
| Drawer | Overlays & Modals | `Drawer` |
| Image Lightbox Modal | Overlays & Modals | `ImageModal` |
| Native Prompt & Confirm Dialog | Overlays & Modals | `NativePromptDialog`, `normalizeDialogOptions`, `createNativeDialogController`, `installDialogClosedByFallback`, `installInvokerCommandsFallback` |
| Notification Toast | Overlays & Modals | `Toast` |
| Video Player Modal | Overlays & Modals | `VideoModal` |
| Customer Reviews Full Page | Pages | Internal template with embedded storefront ratings and reviews. |
| Recipes & Lifestyle Full Page | Pages | Internal template with embedded storefront recipe data. |

Additional package exports include `ActionGroup`, `ProductCatalogue`, `RequestConsent`, `buildRepairSummary`, `createOfflineOutbox`, `getDiagnosticActionLabel`, `validateLegalConfig`.

<!-- END GENERATED INVENTORY -->

The [integration guide](docs/public/installation.md) covers workspace and local tarball use. Run `npm run ui:sync` after editing registry metadata.

---

## Quick start

```bash
# Use Node 24.15+ (24.x LTS) or Node 26+, then install from the repository root
npm ci

# Start the interactive development server
npm run dev

# Build for production
npm run build
```

---

## Reuse components

Use the package imports shown in the inventory and follow the [integration example](examples/ui-consumer/App.jsx). The showcase provides component usage and integration snippets. Internal templates are available through the repository source for authorized maintainers.

## Sales pitch templates

Open **Documentation** and choose **Sales pitch templates** to download the executive, finance, system architecture, delivery and stakeholder decks. The [pack guide](public/templates/sales-pitch/README.md) describes how to use each deck.

## Mobile and offline

Open **Documentation → Mobile navigation and offline use** in the showcase for the implementation notes, React and Angular integration guidance, and a component-by-component reference.

Run `npm run build` and `npm run preview` to exercise offline saving. The worker is registered only in production builds. For verification, run `npm test`, then install Chromium with `npx playwright-core install chromium` and run `npm run test:browser` against the built output. Set `CHROMIUM_PATH` to use an existing Chromium binary.

### PWA & Vercel Production Setup

- **Live Production URL**: [https://sankofa-visual-template-library.vercel.app](https://sankofa-visual-template-library.vercel.app)
- **Downstream Website Integration**: Consumed directly by **Sankofa Digital ZA** (`https://sankofa-digital-za.vercel.app/design-system.html`) via `@sankofa/ui`, with component deep-links back to `/?component=<id>`.
- **Installable Manifest & Icon Pack**: [public/manifest.webmanifest](public/manifest.webmanifest) with explicit `"any"` (`72`–`512`) and `"maskable"` (`192`, `512`) icons under `public/icons/`, `favicon.ico`, and `apple-touch-icon.png`.
- **Offline Fallback & Cache Boundaries**: [public/offline.html](public/offline.html) paired with [scripts/showcase-worker.js](scripts/showcase-worker.js) (`supabase.co` and `/api/` requests bypassed; updated workers wait safely so saved offline copies remain intact).
- **Vercel Security & Headers**: [vercel.json](vercel.json) enforces `Cache-Control: no-cache, no-store, must-revalidate` and `Service-Worker-Allowed: /` on `/service-worker.js`, `application/manifest+json` on `/manifest.webmanifest`, direct `200 OK` delivery for `/offline.html` and `/docs/*.html`, and full Edge Security Headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `COOP`, `Permissions-Policy`).
- **Environment Template**: See [.env.example](.env.example) for optional Member Portal Supabase keys (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`).

---

See [Consent Manager and Studio setup](docs/consent.md) for permission handling and consumer verification.

## Native Web-Platform Primitives

Framework-agnostic, zero-dependency primitives promoted from downstream Sankofa projects (including `prismview`) live under `src/library/native/` alongside their React 19 showcase wrappers:

- **`NativePromptDialog`** + `src/library/native/nativeDialogs.js`: Accessible native `<dialog closedby="any">` + `<form method="dialog">` confirm/prompt controller (automatic IME-safe Enter submit, masked PIN inputs, `returnValue = ""` reset, synchronous open + Promise queuing, plus `closedby` & `commandfor` fallbacks).
- **`BlockingBusyOverlay`** + `src/library/native/overlayInert.js`: Full-screen blocking loader with automatic `inert` toggling on the app shell and a 60 ms `nextPaint()` fallback so throttled mobile tabs never deadlock.
- **`ContainerAdaptiveSurface`** + `src/library/native/native-primitives.css`: `@container` self-adapting card/toolbar surfaces, `@starting-style` + `transition-behavior: allow-discrete` modal transitions, standard `scrollbar-color`/`scrollbar-width`, `scrollbar-gutter: stable`, and `text-wrap: balance`/`pretty`.

See [docs/native-web-primitives.md](docs/native-web-primitives.md) and [src/library/docs/provenance.json](src/library/docs/provenance.json) for full API details and the upstream-to-downstream promotion trail.

## Community standards and governance

- [CONTRIBUTING.md](CONTRIBUTING.md) — Branching (`dev` → `preview` → tagged `main`), Conventional Commits, quality gates, and component promotion workflow
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — Contributor Covenant community expectations
- [SECURITY.md](SECURITY.md) — Vulnerability disclosure process and SLA
- [SUPPORT.md](SUPPORT.md) — Documentation and issue routing
- [CHANGELOG.md](CHANGELOG.md) — Release and promotion history
- [LICENSE](LICENSE) — repository license; the UI workspace is marked private and UNLICENSED in its package metadata. Review the applicable authorization before redistribution.

## Shared icon and text conventions

Use the same semantic icon across Sankofa products: home/overview (Home), components/library (LayoutGrid), saved offline (Download), documentation (BookOpen), settings (Settings), profile (UserRound). Supply an accessible full action name; known compact navigation uses the icon rather than a broken or truncated label. Content titles remain visible, and narrow TopicBrowser layouts stack cards to preserve entire words. Do not use line-clamp, break-all or overflow-wrap:anywhere for ordinary action labels or content titles. Technical identifiers may use scrollable code surfaces. See the live Topic Browser preview for keyboard paging and meaningful lesson icons.

## Request consent component

[Request consent usage and props](docs/request-consent.md).
