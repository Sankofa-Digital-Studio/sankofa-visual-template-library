# Sankofa Visual Template Library

An enterprise-grade, standalone React 19 + Tailwind CSS component design system and visual template showcase built for the Sankofa platform ecosystem.

## 🚀 Overview

The **Sankofa Visual Template Library** provides a growing registry of production-grade, white-label, highly customizable UI components, layout primitives, and hooks. The showcase count is derived from the component registry rather than hard-coded. Each component is paired with:
1. **Interactive Live Previews** (live prop tweaking, state triggers, modal openers, toast dispatches).
2. **Deep Architectural Explanations** (WAI-ARIA accessibility, layout shift mitigation, mobile bandwidth performance).
3. **Real-World Use Cases** (E-commerce storefronts, SaaS dashboards, mobile PWAs, and editorial branding).
4. **Customization Options & Props API** (prop names, types, default values, and description tables).
5. **Zero-Friction Export Code** (full standalone component code + exact `main.jsx` / `App.jsx` integration snippet).

---

## 📦 Component Inventory (17 Components)

| Component | Category | Purpose |
|---|---|---|
| `Breadcrumbs` | Navigation | Accessible hierarchical trail with custom separators and mobile truncation |
| `Container` | Layout | Polymorphic responsive wrapper with `sm` to `7xl` & `full` width constraints |
| `Section` | Layout | Vertical rhythm manager with 5 surface presets and automatic containers |
| `ProductCard` | Commerce | E-commerce card with image zoom, rating stars, badge ribbons, and stock state |
| `Modal` | Overlays & Modals | Accessible dialog with backdrop blur, focus containment, and ESC dismissal |
| `ImageModal` | Overlays & Modals | High-res image lightbox with zoom toggle, captions, and category pills |
| `VideoModal` | Overlays & Modals | 16:9 aspect-locked player supporting YouTube, Vimeo, and raw HTML5 video |
| `Toast` | Overlays & Modals | Auto-dismissing feedback banner with progress countdown bar and 4 variants |
| `ImpactTracker` | Data & Proof | Metric KPI counters with animated trend pills and responsive grid columns |
| `FounderStory` | Editorial & Content | Luxury editorial block with founder portrait, pull quote, and credentials |
| `FeaturedRecipes` | Editorial & Content | Culinary cards with prep times, difficulty badges, and drawer callbacks |
| `FeaturedReviews` | Data & Proof | Social proof testimonials with star ratings and verified buyer badges |
| `FeaturedGifts` | Commerce | Curated gift hamper spotlight with inclusions list and gift CTA |
| `EducationHubSection` | Editorial & Content | Scientific and regulatory knowledge cards with read times and difficulty pills |
| `RecipesPage` | Pages | Full-page culinary/lifestyle catalog with search and category filter pills |
| `ReviewsPage` | Pages | Full-page review portal with rating histogram breakdown and review submission |
| `useScrollLock` | Hooks | Layout-shift safe body scroll lock hook preventing background scroll bounce |

---

## 🛠️ Quick Start

```bash
# Navigate to the template library
cd c:\Users\thoso\Sankofa_mvp\sankofa-visual-template-library

# Start the interactive development server
npm run dev

# Build for production
npm run build
```

---

## 📋 How to Export Components to Any Project

1. Run the visual library with `npm run dev`.
2. Browse to the component you wish to use.
3. Switch to the **Export Code (Zero Friction)** tab.
4. Click **Copy Component Code** to copy the component into your project's `src/components/` folder.
5. Click **main.jsx Integration Boilerplate** to view the exact imports and wrapper setup.

## Mobile and offline

Open **Documentation → Mobile navigation and offline use** in the showcase for the implementation notes, React and Angular integration guidance, and a component-by-component reference.

Run `npm run build` and `npm run preview` to exercise offline saving. The worker is registered only in production builds. For verification, run `npm test`, then install Chromium with `npx playwright-core install chromium` and run `npm run test:browser` against the built output. Set `CHROMIUM_PATH` to use an existing Chromium binary.

---

## Native Web-Platform Primitives (62-Component Registry)

Framework-agnostic, zero-dependency primitives promoted from downstream Sankofa projects (including `prismview`) live under `src/library/native/` alongside their React 19 showcase wrappers:

- **`NativePromptDialog`** + `src/library/native/nativeDialogs.js`: Accessible native `<dialog closedby="any">` + `<form method="dialog">` confirm/prompt controller (automatic IME-safe Enter submit, masked PIN inputs, `returnValue = ""` reset, synchronous open + Promise queuing, plus `closedby` & `commandfor` fallbacks).
- **`BlockingBusyOverlay`** + `src/library/native/overlayInert.js`: Full-screen blocking loader with automatic `inert` toggling on the app shell and a 60 ms `nextPaint()` fallback so throttled mobile tabs never deadlock.
- **`ContainerAdaptiveSurface`** + `src/library/native/native-primitives.css`: `@container` self-adapting card/toolbar surfaces, `@starting-style` + `transition-behavior: allow-discrete` modal transitions, standard `scrollbar-color`/`scrollbar-width`, `scrollbar-gutter: stable`, and `text-wrap: balance`/`pretty`.

See [docs/native-web-primitives.md](docs/native-web-primitives.md) and [src/library/docs/provenance.json](src/library/docs/provenance.json) for full API details and the upstream-to-downstream promotion trail.

## Community Standards & Governance

- [CONTRIBUTING.md](CONTRIBUTING.md) — Branching (`main` / `dev` / `feat/*`), Conventional Commits, quality gates, and component promotion workflow
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — Contributor Covenant community expectations
- [SECURITY.md](SECURITY.md) — Vulnerability disclosure process and SLA
- [SUPPORT.md](SUPPORT.md) — Documentation and issue routing
- [CHANGELOG.md](CHANGELOG.md) — Release and promotion history
- [LICENSE](LICENSE) — Apache License 2.0
