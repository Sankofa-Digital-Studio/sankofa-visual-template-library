import React, { lazy, Suspense, useDeferredValue, useMemo } from 'react';
import Header from './showcase/components/Header';
import Sidebar from './showcase/components/Sidebar';
import ComponentViewer from './showcase/components/ComponentViewer';
import MobileGuide from './showcase/components/MobileGuide';
import ReadingProgress from './showcase/components/ReadingProgress';
import { ResponsiveNavigation } from './library/navigation/ResponsiveNavigation';
import { OfflineSaveButton } from './library/offline/OfflineSaveButton';
import { COMPONENT_REGISTRY } from './library/docs/registry';
import { destinations, followRoute, routeHref, useShowcaseNavigation } from './showcase/navigation';
import { useOfflineCatalogue } from './showcase/offline/useOfflineCatalogue';

const MemberPortal = lazy(() => import('./member/MemberPortal'));

const categories = ['All', ...new Set(COMPONENT_REGISTRY.map((component) => component.category))];
const actionClass = 'min-h-11 rounded-lg px-3 py-2 text-sm font-semibold text-amber-300 hover:bg-slate-800';
const viewRoute = (view) => ({ view, tab: 'preview' });
const NAV_LINKS = destinations.map((item) => ({ ...item, href: routeHref(viewRoute(item.id)) }));
const OVERVIEW_STEPS = [
  ['01', 'Understand', 'Start with the why, use cases, and quality contract.'],
  ['02', 'Compose', 'Combine primitives into a route or product surface.'],
  ['03', 'Adapt', 'Copy the code and replace data, routing, and brand tokens.'],
];
const DOCS_CARDS = [
  ['Sales pitch templates', 'Download five editable sales decks, including MVP 0 funding, architecture and stakeholder diligence.', '/templates/sales-pitch/index.html'],
  ['Introduction', 'The why, the package model, and the fastest route from idea to a clean starter.', '/docs/introduction.html'],
  ['Architecture', 'UI, contracts, Supabase adapters, region defaults, and service-candidate boundaries.', null],
  ['Security boundaries', 'What is reusable, what stays isolated, and how privileged operations are handled.', '/docs/security-boundaries.html'],
  ['CLI quick start', 'Generate a pinned React/Vite project with a dry-run plan before any external mutation.', null],
  ['CI reference', 'Quality, security, Supabase validation, hosted smoke, and protected release workflows.', null],
  ['Member handbook', 'Role-aware runbooks and project operations for approved GitHub-authenticated members.', null],
];

export function App() {
  const { route, mainRef, navigate, openComponent, backToCatalogue, selectTab } = useShowcaseNavigation();
  const { view: activeView, component, tab, query } = route;
  const category = categories.includes(route.category) ? route.category : 'All';
  const offline = useOfflineCatalogue();
  const savedView = activeView === 'saved';
  const catalogueView = activeView === 'library' || savedView;
  const deferredQuery = useDeferredValue(query);
  const visibleEntries = savedView || !offline.online ? offline.saved : COMPONENT_REGISTRY;
  const filteredComponents = useMemo(() => {
    const needle = deferredQuery.toLowerCase().trim();
    return visibleEntries.filter((item) =>
      (category === 'All' || item.category === category) &&
      [item.name, item.tagline, item.category, item.id].some((text) => text.toLowerCase().includes(needle))
    );
  }, [category, deferredQuery, visibleEntries]);
  const visibleEntriesById = useMemo(
    () => new Map(visibleEntries.map((entry) => [entry.id, entry])),
    [visibleEntries],
  );
  const activeComponent = component ? visibleEntriesById.get(component) : undefined;
  const setActiveView = (view) => navigate(viewRoute(view));
  const links = NAV_LINKS;

  return (
    <div className="sankofa-motion-scope sankofa-nav-clearance sk-showcase-shell min-h-screen font-sans">
      <a href="#showcase-main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:p-3 sk-cta-primary">Skip to content</a>
      <Header componentCount={COMPONENT_REGISTRY.length} />
      <div className="mx-auto grid max-w-screen-2xl md:grid-cols-[11rem_minmax(0,1fr)] md:gap-4 md:px-4">
        <div className="md:pt-4">
          <ResponsiveNavigation links={links} activeHref={routeHref(viewRoute(activeView))}
            onNavigate={(event, id) => followRoute(event, () => setActiveView(id))} />
        </div>
        <main id="showcase-main" ref={mainRef} tabIndex={-1} className="min-w-0">
          {!offline.online && <p role="status" className="border-b border-amber-400/20 px-4 py-2 text-sm text-amber-200">You’re offline. Saved components are available on this device.</p>}
          <div role="status" aria-atomic="true" className={offline.status ? 'px-4 py-2 text-sm text-amber-200' : 'sr-only'}>{offline.status}</div>
        {activeView === 'overview' && <section className="sk-showcase-hero relative isolate overflow-hidden">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-10 lg:py-20">
            <div className="relative z-10 max-w-2xl">
              <p className="sk-eyebrow mb-4 px-2.5 py-1 text-xs font-medium uppercase tracking-wider">
                Sankofa Digital · Visual Template Library
              </p>
              <h1 className="max-w-xl text-4xl font-bold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[3.35rem]" style={{ color: 'var(--sk-ink)' }}>
                Build digital experiences with clarity, character, and care.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 sm:text-lg" style={{ color: 'var(--sk-muted)' }}>
                A reusable React and Tailwind system for commerce, education, operations, and content teams. Start with accessible building blocks, then shape them into experiences that feel distinctly yours.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="button" onClick={() => setActiveView('library')} className="sk-cta-primary inline-flex min-h-11 items-center justify-center px-5 py-2.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">
                  Explore the library <span aria-hidden="true" className="ml-2">→</span>
                </button>
                <span className="font-mono text-xs" style={{ color: 'var(--sk-muted)' }}>Portable primitives · Clear docs · Responsive by default</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-xl lg:justify-self-end">
              <picture className="sk-surface-card relative block overflow-hidden rounded-xl p-3 sm:p-4">
                <source srcSet="/sankofa-digital-hero.webp" type="image/webp" />
                <img src="/sankofa-digital-hero.webp" alt="Sankofa Digital gold bird emblem and wordmark" className="aspect-[16/10] w-full rounded-lg bg-[#050607] object-contain object-center" width="1600" height="960" fetchPriority="high" />
              </picture>
            </div>
          </div>
        </section>}

        {activeView === 'overview' && <section aria-labelledby="library-heading" className="mx-auto w-full max-w-7xl px-5 pb-16 pt-12 sm:px-8 lg:px-10 lg:pt-14">
          <div className="mb-8 max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--sk-accent)' }}>Introduction</p>
            <h2 id="library-heading" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl" style={{ color: 'var(--sk-ink)' }}>A shared shelf of interface patterns, not a single product.</h2>
            <p className="mt-3 text-base leading-7" style={{ color: 'var(--sk-muted)' }}>Sankofa is an onboarding layer for developers: each entry explains the problem it solves, shows a live preview, documents the contract, and makes portability explicit. Use the library across commerce, operations, education, content, and internal tools without inheriting another project’s business rules.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {OVERVIEW_STEPS.map(([number, title, text]) => <div key={number} className="sk-surface-card rounded-xl p-5"><span className="font-mono text-xs" style={{ color: 'var(--sk-accent)' }}>{number}</span><h3 className="mt-3 text-sm font-semibold" style={{ color: 'var(--sk-ink)' }}>{title}</h3><p className="mt-2 text-xs leading-6" style={{ color: 'var(--sk-muted)' }}>{text}</p></div>)}
            </div>
          </div>
          <button type="button" onClick={() => setActiveView('library')} className="sk-cta-secondary min-h-11 px-4 py-2.5 text-sm font-semibold">Start browsing components →</button>
        </section>}

        {activeView === 'docs' && <ReadingProgress />}
        {activeView === 'docs' && <section aria-labelledby="docs-heading" className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">Developer onboarding</p>
            <h2 id="docs-heading" className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">Understand the platform before you compose it.</h2>
            <p className="mt-5 text-base leading-8 text-slate-300">Sankofa separates reusable interface primitives from product-specific business rules. Public guides explain installation, architecture, reuse boundaries, and CI. Approved members receive private operational notes through the configured GitHub and Supabase role layer.</p>
          </div>
          <MobileGuide />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DOCS_CARDS.map(([title, text, href]) => <article key={title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"><h3 className="text-lg font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{text}</p>{href ? <a className="mt-4 inline-block text-sm font-semibold text-amber-300 hover:text-amber-200" href={href}>Read guide →</a> : <span className="mt-4 inline-block text-xs uppercase tracking-widest text-slate-500">In platform docs</span>}</article>)}
          </div>
        </section>}

        {activeView === 'member' ? (
          <Suspense fallback={<p role="status" className="p-6 text-sm text-slate-300">Loading member portal…</p>}>
            <MemberPortal />
          </Suspense>
        ) : null}

          {catalogueView && !component && <section aria-labelledby="catalogue-heading">
            <div className="grid gap-4 px-4 pt-6">
              <h1 id="catalogue-heading" className="text-2xl font-semibold">{savedView ? 'Saved offline' : 'Components'}</h1>
              <div className="grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                <label className="grid gap-1 text-sm text-slate-300">Search components
                  <input type="search" value={query} placeholder="Name or keyword"
                    onChange={(event) => navigate({ ...route, query: event.target.value }, { replace: true, focus: false })}
                    className="min-h-11 min-w-0 rounded-lg border border-slate-700 bg-slate-900 px-3 text-base text-white" />
                </label>
                <label className="grid gap-1 text-sm text-slate-300">Category
                  <select value={category}
                    onChange={(event) => navigate({ ...route, category: event.target.value }, { focus: false })}
                    className="min-h-11 min-w-0 rounded-lg border border-slate-700 bg-slate-900 px-3 text-base text-white">
                    {categories.map((name) => <option key={name}>{name}</option>)}
                  </select>
                </label>
              </div>
              <p className="text-sm text-slate-400" role="status">{filteredComponents.length} {filteredComponents.length === 1 ? 'component' : 'components'}</p>
            </div>
            {filteredComponents.length ? <Sidebar components={filteredComponents}
              componentHref={(id) => routeHref({ ...route, component: id, tab: 'preview' })}
              onSelectComponent={openComponent} /> :
              <p className="p-4 text-slate-300">{(savedView || !offline.online) && !offline.saved.length
                ? 'Saved copies will appear here. Open a component while connected and choose Save for offline.'
                : 'No components match your search and category.'}</p>}
          </section>}
          {catalogueView && component && <section aria-label="Component details">
            <div className="px-4 pt-3">
              <a className={`inline-flex items-center ${actionClass}`}
                href={routeHref({ ...route, component: '' })}
                onClick={(event) => followRoute(event, backToCatalogue)}>← {savedView ? 'Saved offline' : 'All results'}</a>
            </div>
            {activeComponent ? <ComponentViewer key={component} component={activeComponent} tab={tab}
              onSelectTab={selectTab} offline={!offline.online}
              actions={<OfflineSaveButton saved={offline.saved.some((entry) => entry.id === component)}
                busy={offline.busy} disabled={!offline.online && !offline.saved.some((entry) => entry.id === component)}
                onToggle={() => offline.toggle(activeComponent)} />} /> :
              <p className="p-4" role="status">{savedView || !offline.online
                ? 'No offline copy of this component is available on this device.'
                : 'This component could not be found.'}</p>}
          </section>}
        </main>
      </div>
    </div>
  );
}

export default App;
