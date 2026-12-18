import React, { useEffect, useId, useRef, useState } from 'react';
import { SingleOpenAccordion } from './SingleOpenAccordion';

function Pages({ items, onSelect }) {
  const ref = useRef(null);
  const [size, setSize] = useState(2);
  const [page, setPage] = useState(0);
  const count = Math.ceil(items.length / size);
  useEffect(() => {
    const track = ref.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      const next = entry.contentRect.width >= 680 ? 4 : 2;
      if (next !== size) {
        track.scrollLeft = 0;
        setSize(next);
        setPage(0);
      }
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [size, count]);
  const move = delta => {
    const target = Math.max(0, Math.min(count - 1, page + delta));
    setPage(target);
    ref.current.scrollLeft = ref.current.clientWidth * target;
  };
  if (!count) return <p>No items available.</p>;
  return <>
    <div ref={ref} className="flex snap-x snap-mandatory overflow-x-auto" tabIndex={0}
      role="region" aria-label="Topic pages"
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onScroll={({currentTarget:t}) => {
        if (t.clientWidth) setPage(Math.round(t.scrollLeft / t.clientWidth));
      }}>
      {Array.from({length:count}, (_,i) => <div key={i} className="grid w-full shrink-0 snap-start grid-cols-2">
        {items.slice(i*size,(i+1)*size).map(item =>
          <button type="button" className="min-w-0 break-words border-b border-slate-700 p-3 text-left hover:bg-slate-800"
            key={item.id} onClick={() => onSelect(item)}>
            <strong className="block text-white">{item.title}</strong>{item.description}
          </button>)}
      </div>)}
    </div>
    {count > 1 && <div className="flex items-center justify-center gap-3">
      <button type="button" className="size-11 disabled:opacity-40" aria-label="Previous page" disabled={!page} onClick={() => move(-1)}>&larr;</button>
      <span aria-live="polite">Page {page+1} of {count}</span>
      <button type="button" className="size-11 disabled:opacity-40" aria-label="Next page" disabled={page >= count-1} onClick={() => move(1)}>&rarr;</button>
    </div>}
  </>;
}

export function TopicBrowser({ groups = [], onSelect }) {
  const prefix = useId();
  const [open, setOpen] = useState(groups.length ? prefix + groups[0].id : null);
  return <SingleOpenAccordion openItemId={open} onOpenItemChange={setOpen}
    items={groups.map(group => ({
      id: prefix + group.id, label: group.label,
      content: <Pages items={group.items} onSelect={onSelect} />
    }))} />;
}
