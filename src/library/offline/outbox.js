import { localTransaction, openLocalDatabase } from './database.js';

const STORE = 'operations';

/**
 * One database per host application and account. Send receives a stable operation ID.
 * Resolve send only after server acknowledgement. The server must deduplicate by ID,
 * including across tabs and retries after a response was lost.
 */
export function createOfflineOutbox({ scope, send }) {
  if (!scope || typeof send !== 'function') throw new TypeError('An account scope and send function are required');
  let database;
  let draining;
  let drainRequested = false;
  const observers = new Set();
  async function run(mode, operation) {
    database ??= openLocalDatabase('sankofa-outbox:' + scope, [STORE]).catch((error) => {
      database = undefined;
      throw error;
    });
    return localTransaction(await database, STORE, mode, operation);
  }

  const list = () => run('readonly', (store) => store.getAll());

  function report(error) {
    for (const observer of observers) {
      try { observer.onError(error); } catch { /* A view callback cannot change delivery state. */ }
    }
  }

  async function notify() {
    const entries = await list();
    for (const observer of observers) {
      try { observer.onChange(entries); } catch (error) { report(error); }
    }
    return entries;
  }

  async function enqueue(payload, id = crypto.randomUUID()) {
    const entry = { id, payload, status: 'queued', createdAt: Date.now() };
    try {
      await run('readwrite', (store) => store.add(entry));
    } catch (error) {
      if (error.name !== 'ConstraintError') throw error;
      const existing = await run('readonly', (store) => store.get(id));
      if (existing?.status !== 'sent' && JSON.stringify(existing?.payload) !== JSON.stringify(payload)) {
        throw new Error('This operation ID already belongs to a different payload. Use a new ID for a new operation.');
      }
      return existing;
    }
    await notify();
    if (observers.size && navigator.onLine) void drain().catch(report);
    return entry;
  }

  async function performDrain() {
    const entries = (await list()).sort((left, right) => left.createdAt - right.createdAt);
    for (const entry of entries) {
      // A previous page may have closed after persisting "sending". Replay its
      // stable ID so the server can return the original acknowledgement.
      if (!['queued', 'sending'].includes(entry.status)) continue;
      await run('readwrite', (store) => store.put({ ...entry, status: 'sending' }));
      await notify();
      try {
        await send(entry);
      } catch (error) {
        await run('readwrite', (store) => store.put({
          ...entry, status: error?.permanent ? 'needs-attention' : 'queued',
        }));
        await notify();
        if (!error?.permanent) break;
        continue;
      }
      await run('readwrite', (store) => store.put({
        id: entry.id, status: 'sent', createdAt: entry.createdAt, sentAt: Date.now(),
      }));
      await notify();
    }
    return notify();
  }

  function drain() {
    drainRequested = true;
    if (!draining) {
      const drainUntilIdle = async () => {
        do {
          drainRequested = false;
          await performDrain();
        } while (drainRequested);
        return list();
      };
      const lockedDrain = navigator.locks
        ? navigator.locks.request('sankofa-outbox:' + scope, drainUntilIdle)
        : drainUntilIdle();
      draining = lockedDrain.finally(() => { draining = undefined; });
    }
    return draining;
  }

  function start({ onChange = () => {}, onError = () => {} } = {}) {
    const observer = { onChange, onError };
    observers.add(observer);
    const retry = () => (navigator.onLine ? drain() : notify()).catch(report);
    const onVisible = () => { if (document.visibilityState === 'visible') retry(); };
    window.addEventListener('online', retry);
    document.addEventListener('visibilitychange', onVisible);
    retry();
    return () => {
      observers.delete(observer);
      window.removeEventListener('online', retry);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }

  async function retry(id) {
    const entry = await run('readonly', (store) => store.get(id));
    if (entry?.status === 'needs-attention') {
      await run('readwrite', (store) => store.put({ ...entry, status: 'queued' }));
    }
    return drain();
  }

  async function remove(id) {
    await run('readwrite', (store) => store.delete(id));
    await notify();
  }

  return { enqueue, list, drain, start, retry, remove };
}
