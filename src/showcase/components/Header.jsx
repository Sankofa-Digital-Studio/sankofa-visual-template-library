import React from 'react';
import { Layers } from 'lucide-react';

export default function Header({ componentCount = 0 }) {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 sm:px-6">
        <Layers className="shrink-0 text-amber-400" aria-hidden="true" size={24} />
        <div>
          <p className="font-serif text-lg font-bold text-white">Sankofa Template Library</p>
          <p className="text-xs text-slate-400">{componentCount} reusable components and examples</p>
        </div>
        <a
          href="https://sankofa-digital-za.vercel.app/"
          className="ml-auto inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-amber-300 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300"
        >
          Company site
        </a>
      </div>
    </header>
  );
}

export { Header };
