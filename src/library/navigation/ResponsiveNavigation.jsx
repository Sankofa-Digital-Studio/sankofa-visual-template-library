import React, { useLayoutEffect, useRef } from 'react';

export function ResponsiveNavigation({ links = [], activeHref, activeId, onNavigate, label = 'Primary navigation', inline = false }) {
  const navRef = useRef(null);
  useLayoutEffect(() => {
    if (inline) return;
    const nav = navRef.current;
    const shell = nav?.closest('.sankofa-nav-clearance');
    if (!shell) return;
    const measure = () => shell.style.setProperty('--sankofa-nav-height', `${Math.ceil(nav.getBoundingClientRect().height)}px`);
    measure();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    observer?.observe(nav);
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      shell.style.removeProperty('--sankofa-nav-height');
    };
  }, [inline]);
  return <nav ref={navRef} aria-label={label} className={inline ? undefined : 'sankofa-navigation'}>
    <ul className={'grid auto-cols-fr grid-flow-col gap-1' + (inline ? '' : ' md:flex md:flex-col')}>
      {links.map(({ href, label: text, id }) => (
        <li key={href} className="min-w-0">
          <a href={href} aria-current={(activeId !== undefined ? activeId === id : activeHref === href) ? 'page' : undefined}
            onClick={onNavigate ? (event) => onNavigate(event, id ?? href) : undefined}
            className="flex min-h-11 min-w-0 items-center justify-center rounded-lg px-1 py-2 text-center text-xs font-semibold [overflow-wrap:anywhere] text-slate-300 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 aria-[current=page]:bg-amber-500 aria-[current=page]:text-slate-950 md:justify-start md:px-4 md:text-sm">
            {text}
          </a>
        </li>
      ))}
    </ul>
  </nav>;
}
