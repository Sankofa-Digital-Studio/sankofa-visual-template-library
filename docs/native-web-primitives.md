# Native Web-Platform Primitives

The `src/library/native/` directory houses **zero-dependency, framework-agnostic** ES modules and CSS primitives aligned with Modern Web Guidance and the `sankofa-web-guidance-baseline` workflow. Every primitive is exported from both the React 19 showcase library (`src/library/index.js`, `packages/ui/index.js`) and usable verbatim in zero-build vanilla web applications (such as **PrismView**).

## Promotion & Adoption Trail

1. **Origin**: Hardened and mobile-E2E verified (`390×844` touch, 2,500–24,728 files) in `OhhttooeXCIV/prismview`.
2. **Upstream Promotion**: Normalized and promoted into `Sankofa-Digital-Studio/sankofa-visual-template-library` on `feat/native-web-primitives` -> `dev`, documented in `src/library/docs/provenance.json` and covered by `src/library/__tests__/native-web-primitives.test.jsx`.
3. **Downstream Consumption**: Synced back into PrismView (`feat/web-guidance-modernization` -> `dev`) and available to all Sankofa Digital repositories via `@sankofa/ui` (`packages/ui/index.js`) or direct module copy.

## Modules & Components

| Primitive | Zero-Dependency Module | React 19 Wrapper | Key Guarantees |
| --- | --- | --- | --- |
| Native `<dialog>` Confirm & Prompt | `src/library/native/nativeDialogs.js` | `NativePromptDialog` | Native `<dialog closedby="any">` + `<form method="dialog">`, IME-safe Enter, masked PIN/password inputs, mandatory `returnValue = ""` reset, synchronous open + Promise queuing, `closedby` & `commandfor` progressive fallbacks |
| Blocking Busy Loader + `inert` | `src/library/native/overlayInert.js` | `BlockingBusyOverlay` | Ref-counted blocking loader (`role="status"`, `aria-busy="true"`), automatic `inert` locking on background app shell, `nextPaint(60)` rAF + timeout fallback preventing throttled-tab deadlocks |
| Top-Layer & Adaptive CSS Sheet | `src/library/native/native-primitives.css` | `ContainerAdaptiveSurface` | `@starting-style` + `transition-behavior: allow-discrete` + `overlay` modal animations (respecting `prefers-reduced-motion`), standard `scrollbar-color`/`scrollbar-width` with gated `@supports not` fallback, `scrollbar-gutter: stable`, `text-wrap: balance`/`pretty`, and `@container` queries |

## Verification Gate

Before promoting or modifying any native primitive:

```sh
npm test
npm run build
npx -y modern-web-guidance@latest legacy-scan src/library/native src/index.css --json
```

All three checks must pass with **0 test failures**, **0 build warnings**, and **0 `legacy-scan` findings**.
