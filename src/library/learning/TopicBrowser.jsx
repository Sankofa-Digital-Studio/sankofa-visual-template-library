import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { SingleOpenAccordion } from './SingleOpenAccordion';
import { semanticIcons } from '../foundations/semanticIcons';

const clamp = (page, count) => Math.max(0, Math.min(Math.max(0, count - 1), page));

function Pages({ items = [], onSelect }) {
  const ref = useRef(null);
  const [size, setSize] = useState(2);
  const [columns, setColumns] = useState(1);
  const [requestedPage, setPage] = useState(0);
  const count = Math.ceil(items.length / size);
  const page = clamp(requestedPage, count);
  const hasItems = items.length > 0;
  useEffect(() => {
    const track = ref.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      const next = entry.contentRect.width >= 680 ? 4 : 2;
      setSize(current => current === next ? current : next);
      setColumns(entry.contentRect.width >= 352 ? 2 : 1);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [hasItems]);

  useLayoutEffect(() => {
    setPage(current => clamp(current, count));
    if (ref.current) ref.current.scrollLeft = ref.current.clientWidth * page;
  }, [size, count]);

  useLayoutEffect(() => {
    const track = ref.current;
    if (track?.contains(document.activeElement) &&
      document.activeElement.closest('[data-topic-page]')?.getAttribute('data-topic-page') !== String(page) &&
      document.activeElement !== track) track.focus({ preventScroll: true });
  }, [page]);

  function move(delta) {
    const target = clamp(page + delta, count);
    setPage(target);
    if (ref.current) ref.current.scrollLeft = ref.current.clientWidth * target;
  }

  if (!count) return <p role="status">No items available.</p>;
  return <>
    <div ref={ref} className="flex min-w-0 snap-x snap-mandatory overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300" tabIndex={0}
      role="region" aria-label="Topic pages"
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onScroll={({currentTarget: track}) => {
        if (track.clientWidth) setPage(clamp(Math.round(track.scrollLeft / track.clientWidth), count));
      }}>
      {Array.from({ length: count }, (_, i) =>
        <div key={i} data-topic-page={i} inert={i !== page} aria-hidden={i !== page}
          className={'grid w-full min-w-0 shrink-0 snap-start gap-2 ' + (columns === 2 ? 'grid-cols-2' : 'grid-cols-1')}>
          {items.slice(i * size, (i + 1) * size).map(item => {
            const Icon = semanticIcons[item.icon || String(item.title).toLowerCase()];
            return <button type="button" className="flex min-h-11 min-w-0 flex-col items-start gap-1 rounded-lg border border-slate-700 p-3 text-left hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300"
              key={item.id} disabled={!onSelect} onClick={() => onSelect?.(item)}>
              {Icon && <Icon size={21} aria-hidden="true" className="shrink-0 text-amber-300" />}
              <strong className="block w-full text-balance text-white">{item.title}</strong>
              {item.description && <span className="text-pretty">{item.description}</span>}
            </button>;
          })}
        </div>)}
    </div>
    {count > 1 && <div className="flex items-center justify-center gap-3">
      <button type="button" className="flex size-11 items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 disabled:opacity-40" aria-label="Previous page" title="Previous page" disabled={!page} onClick={() => move(-1)}><semanticIcons.previous size={22} aria-hidden="true" /></button>
      <span role="status" aria-live="polite">Page {page + 1} of {count}</span>
      <button type="button" className="flex size-11 items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 disabled:opacity-40" aria-label="Next page" title="Next page" disabled={page >= count - 1} onClick={() => move(1)}><semanticIcons.next size={22} aria-hidden="true" /></button>
    </div>}
  </>;
}

export function TopicBrowser({ groups = [], onSelect }) {
  const prefix = useId();
  const [requestedOpen, setOpen] = useState(undefined);
  const ids = groups.map(group => prefix + group.id);
  const open = requestedOpen === null ? null : ids.includes(requestedOpen) ? requestedOpen : ids[0] ?? null;
  return <SingleOpenAccordion openItemId={open} onOpenItemChange={setOpen}
    items={groups.map(group => ({
      id: prefix + group.id, label: group.label,
      content: <Pages items={group.items} onSelect={onSelect} />
    }))} />;
}
