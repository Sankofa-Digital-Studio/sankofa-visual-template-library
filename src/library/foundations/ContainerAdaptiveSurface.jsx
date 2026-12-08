import React from 'react';

/**
 * ContainerAdaptiveSurface — Self-adapting card & toolbar primitive using
 * native CSS Container Queries (`container-type: inline-size` + `@container`),
 * balanced headings (`text-wrap: balance`), pretty copy (`text-wrap: pretty`),
 * and `scrollbar-gutter: stable` scrollable bodies.
 */
export function ContainerAdaptiveSurface({
  title,
  description = '',
  badge = '',
  toolbar = null,
  actions = null,
  children,
  className = '',
}) {
  return (
    <section
      className={`sankofa-container-surface rounded-2xl border border-slate-800 bg-slate-900/75 p-5 text-slate-100 shadow-lg ${className}`}
    >
      <div className="sankofa-container-card">
        {(title || description || actions) && (
          <header className="sankofa-container-card sankofa-container-card-split gap-3">
            <div className="min-w-0">
              {badge && (
                <span className="mb-2 inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  {badge}
                </span>
              )}
              {title && (
                <h2 className="sankofa-heading-balance text-lg font-bold tracking-tight text-white">
                  {title}
                </h2>
              )}
              {description && (
                <p className="sankofa-copy-pretty mt-1 text-sm leading-relaxed text-slate-400">
                  {description}
                </p>
              )}
            </div>
            {actions && (
              <div className="sankofa-container-actions flex shrink-0 flex-wrap items-center gap-2">
                {actions}
              </div>
            )}
          </header>
        )}

        {toolbar && (
          <div className="sankofa-container-toolbar rounded-xl border border-slate-800/80 bg-slate-950/60 p-2.5">
            {toolbar}
          </div>
        )}

        {children && (
          <div className="sankofa-scroll-stable min-w-0 overflow-y-auto">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export default ContainerAdaptiveSurface;
