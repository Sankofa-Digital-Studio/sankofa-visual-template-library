import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createOfflineOutbox } from '../../library/offline/outbox.js';
import { localTransaction, openLocalDatabase } from '../../library/offline/database.js';
import { OfflineSyncStatus } from '../../library/operations/OfflineSyncStatus.jsx';

let receiptDatabase;
function database() {
  receiptDatabase ??= openLocalDatabase('sankofa-recovery-demo', ['receipts']).catch((error) => {
    receiptDatabase = undefined;
    throw error;
  });
  return receiptDatabase;
}

// Synthetic receipts model a deduplicating receiver. This is a local teaching
// adapter, not evidence that any hosted service accepted an operation.
export default function OfflineOutboxPreview() {
  const [entries, setEntries] = useState([]);
  const [receipts, setReceipts] = useState(0);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const loseAcknowledgement = useRef(false);
  const outbox = useMemo(() => createOfflineOutbox({
    scope: 'showcase-recovery-demo',
    send: async ({ id }) => {
      if (!navigator.onLine) throw new Error('Offline');
      const db = await database();
      const existing = await localTransaction(db, 'receipts', 'readonly', (store) => store.get(id));
      if (!existing) {
        await localTransaction(db, 'receipts', 'readwrite', (store) => store.put({ id }));
        if (loseAcknowledgement.current) throw new Error('Simulated acknowledgement lost');
      }
    },
  }), []);

  useEffect(() => {
    let active = true;
    const stop = outbox.start({
      onChange: (next) => {
        setEntries(next);
        database().then((db) => localTransaction(db, 'receipts', 'readonly', (store) => store.count()))
          .then((count) => { if (active) setReceipts(count); })
          .catch(() => { if (active) setError('Device storage is unavailable.'); });
      },
      onError: () => setError('Device storage is unavailable. Try again.'),
    });
    return () => { active = false; stop(); };
  }, [outbox]);

  async function sendSample() {
    if (busy) return;
    setBusy(true);
    setError('');
    try { await outbox.enqueue({ sample: 'Synthetic field note' }); }
    catch { setError('Could not save the sample on this device.'); }
    finally { setBusy(false); }
  }

  return <section className="space-y-3" aria-label="Offline recovery demo">
    <p className="text-sm text-slate-300">Delivery is simulated on this device. No server receives this sample. Queue a sample, disconnect or lose its acknowledgement, then retry or reopen this preview.</p>
    <label className="flex min-h-11 items-center gap-2 text-sm">
      <input type="checkbox" onChange={(event) => { loseAcknowledgement.current = event.target.checked; }} />
      Simulate lost acknowledgement
    </label>
    <button type="button" disabled={busy} onClick={sendSample} className="min-h-11 rounded-lg border border-slate-700 px-3 text-sm disabled:opacity-50">Queue sample</button>
    {error && <p role="alert" className="text-sm text-amber-300">{error}</p>}
    <p className="text-sm text-slate-300">{receipts} simulated receipts on this device</p>
    <ul className="space-y-3">
      {entries.map((entry) => <li key={entry.id} className="min-w-0 rounded-lg border border-slate-700 p-3">
        <p className="break-all text-xs text-slate-400">{entry.id}</p>
        <OfflineSyncStatus status={entry.status} onRetry={() => outbox.retry(entry.id).catch(() => setError('Could not retry the sample.'))} />
      </li>)}
    </ul>
  </section>;
}
