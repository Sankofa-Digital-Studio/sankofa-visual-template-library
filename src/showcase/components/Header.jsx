import React, { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';
import { THEMES, applyTheme, resolveInitialTheme } from '../theme';

export default function Header({ componentCount = 0 }) {
  const [theme, setTheme] = useState(resolveInitialTheme);

  useEffect(() => {
    applyTheme(theme, { persist: false });
  }, [theme]);

  const handleSelectTheme = (nextTheme) => {
    setTheme(applyTheme(nextTheme, { persist: true }));
  };

  return (
    <header className="sk-showcase-header">
      <div className="mx-auto flex min-h-16 max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <div className="flex items-center gap-3">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border"
            style={{ borderColor: 'var(--sk-border-strong)', backgroundColor: 'var(--sk-panel)', color: 'var(--sk-accent)' }}
          >
            <Layers aria-hidden="true" size={18} />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight" style={{ color: 'var(--sk-ink)' }}>
              Sankofa Template Library
            </p>
            <p className="font-mono text-xs" style={{ color: 'var(--sk-muted)' }}>
              {componentCount} reusable components and examples
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://sankofa-digital-za.vercel.app/"
            className="inline-flex min-h-10 items-center rounded-lg px-2 text-xs font-semibold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2"
            style={{ color: 'var(--sk-accent)' }}
          >
            Company site
          </a>
          <div className="sk-theme-switcher" role="group" aria-label="Interface theme">
            {THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="sk-theme-btn"
                aria-pressed={theme === item.id}
                onClick={() => handleSelectTheme(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export { Header };
