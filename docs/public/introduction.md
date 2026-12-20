# Sankofa Digital Library

Sankofa is a lightweight, reusable foundation for React/Vite products. It gives teams a coherent UI language, typed service contracts, Supabase-ready backend patterns, and production workflows without forcing every product into one domain.

## Start here

1. Browse the public component catalog in the live PWA showcase (`https://sankofa-visual-template-library.vercel.app`), or inspect applied showcase patterns on Sankofa Digital ZA (`https://sankofa-digital-za.vercel.app/design-system.html`).
2. For authorized consumers, install the private workspace/tarball per the [installation guide](installation.md), or run the local generator using the [CLI reference](../cli.md).
3. Keep domain-specific logic in the application repository and use the library for stable primitives, contracts, and adapters.

The showcase itself ships as an offline-capable PWA with a branded fallback (`/offline.html`), full maskable icon pack, Service Worker cache versioning, and strict Vercel Edge Security Headers (`vercel.json`). The platform is intentionally static-first: Vite builds the frontend, Vercel serves it globally, and Supabase provides the isolated backend for each generated application.
