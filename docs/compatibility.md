# Compatibility matrix

| Surface | Baseline | Status |
| --- | --- | --- |
| React and React DOM | 19.x | reference consumer. Package peers accept 18+ |
| Vite | 8.4.4 | verified library and packed reference consumer |
| Node | 24.15+ (24.x) or 26+ | supported release toolchain |
| Tailwind | 3.x | package ships compiled CSS |
| Next.js and other React bundlers | ESM and global CSS support | integration guidance in the installation guide |
| Angular, Vue and Svelte | React mount or native adaptation | outside the verified baseline |
| Supabase region | `sa-east-1` default | configurable |
| Vercel | static-first Free-compatible | supported |

Root release v1.1.0; private UI workspace v0.2.0. The generator template retains its own version and must be upgraded and verified independently. Package versions are pinned by generated projects. Changes require a changelog entry and a compatibility review.

See the [installation guide](public/installation.md) for local tarball use and runtime dependencies.
