import React, { useLayoutEffect, useRef } from 'react';
import { semanticIcons } from '../foundations/semanticIcons';

export function ResponsiveNavigation({ links = [], activeHref, activeId, onNavigate, label = 'Primary navigation', inline = false, wrap = false }) {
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
    <ul className={wrap || inline ? 'm-0 flex list-none flex-wrap gap-1 p-0' : 'flex list-none flex-wrap items-stretch justify-center gap-1 md:flex-col'}>
      {links.map(({ href, label: text, id, icon }) => {
        const Icon = semanticIcons[icon || id];
        const active = activeId !== undefined ? activeId === id : activeHref === href;
        return <li key={href} className={Icon && !inline && !wrap ? 'flex-1 md:flex-none' : ''}>
          <a href={href} aria-label={text} title={text} aria-current={active ? 'page' : undefined}
            onClick={onNavigate ? (event) => onNavigate(event, id ?? href) : undefined}
            className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 py-2 text-center text-xs font-semibold text-slate-300 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 aria-[current=page]:bg-amber-500 aria-[current=page]:text-slate-950 md:justify-start md:px-3 md:text-sm">
            {Icon && <Icon aria-hidden="true" size={19} className="shrink-0" />}
            <span className={Icon && !inline && !wrap ? 'sr-only md:not-sr-only md:text-balance' : 'text-balance'}>{text}</span>
          </a>
        </li>;
      })}
    </ul>
  </nav>;
}
