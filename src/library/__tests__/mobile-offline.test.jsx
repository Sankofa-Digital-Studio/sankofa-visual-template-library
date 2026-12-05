import React, { useState } from 'react';
import 'fake-indexeddb/auto';
import { afterEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Drawer, Modal, OfflineSaveButton, OfflineSyncStatus } from '../components';
import { createOfflineOutbox } from '../offline/outbox.js';
import { useOfflineCatalogue } from '../../showcase/offline/useOfflineCatalogue';
import { localTransaction, openLocalDatabase } from '../offline/database.js';
import { ResponsiveNavigation } from '../navigation/ResponsiveNavigation';

afterEach(() => vi.unstubAllGlobals());

it('distinguishes device storage from server acknowledgement', () => {
  const toggle = vi.fn();
  const retry = vi.fn();
  const { rerender } = render(<><OfflineSaveButton saved={false} onToggle={toggle} /><OfflineSyncStatus status="queued" pendingCount={2} onRetry={retry} /></>);
  fireEvent.click(screen.getByRole('button', { name: 'Save for offline' }));
  fireEvent.click(screen.getByRole('button', { name: 'Retry sync' }));
  expect(toggle).toHaveBeenCalledOnce();
  expect(retry).toHaveBeenCalledOnce();
  expect(screen.getByRole('status')).toHaveTextContent('Waiting to send (2)');
  rerender(<><OfflineSaveButton saved /><OfflineSyncStatus status="sent" /></>);
  expect(screen.getByRole('button', { name: 'Remove offline copy' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('status')).toHaveTextContent('Sent');
});

it('reports an unavailable worker without claiming a save succeeded', async () => {
  function OfflineHarness() {
    const { toggle, status, saved } = useOfflineCatalogue();
    return <><button onClick={() => toggle({ id: 'button' })}>Save</button><p role="status">{status || saved.length}</p></>;
  }
  render(<OfflineHarness />);
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Could not save'));
});

it('replays with the same ID after a lost acknowledgement and records one receipt', async () => {
  const accepted = new Set();
  const send = vi.fn(async ({ id }) => {
    if (!accepted.has(id)) {
      accepted.add(id);
      throw new Error('Connection interrupted before acknowledgement');
    }
  });
  const options = { scope: crypto.randomUUID(), send };
  const outbox = createOfflineOutbox(options);
  await outbox.enqueue({ content: 'Example' }, 'submission-1');
  await outbox.enqueue({ content: 'Example' }, 'submission-1');
  expect(await outbox.drain()).toEqual([expect.objectContaining({ id: 'submission-1', status: 'queued' })]);
  const reopened = createOfflineOutbox(options);
  await Promise.all([reopened.drain(), reopened.drain()]);
  expect(send.mock.calls.map(([entry]) => entry.id)).toEqual(['submission-1', 'submission-1']);
  expect(accepted.size).toBe(1);
  expect(await reopened.list()).toEqual([expect.objectContaining({ status: 'sent' })]);
  expect((await reopened.list())[0]).not.toHaveProperty('payload');
});

it('retries on reconnect and keeps queues scoped to an account', async () => {
  const send = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(undefined);
  const outbox = createOfflineOutbox({ scope: crypto.randomUUID(), send });
  const otherAccount = createOfflineOutbox({ scope: crypto.randomUUID(), send });
  await outbox.enqueue({ name: 'A draft' });
  const onChange = vi.fn();
  const stop = outbox.start({ onChange });
  await waitFor(() => expect(onChange).toHaveBeenCalledWith([expect.objectContaining({ status: 'queued' })]));
  window.dispatchEvent(new Event('online'));
  await waitFor(() => expect(onChange).toHaveBeenCalledWith([expect.objectContaining({ status: 'sent' })]));
  expect(await otherAccount.list()).toEqual([]);
  stop();
});

it('allows an explicit retry after a rejected operation', async () => {
  const send = vi.fn().mockRejectedValueOnce({ permanent: true }).mockResolvedValue(undefined);
  const outbox = createOfflineOutbox({ scope: crypto.randomUUID(), send });
  await outbox.enqueue({}, 'retry-me');
  expect(await outbox.drain()).toEqual([expect.objectContaining({ status: 'needs-attention' })]);
  expect(await outbox.retry('retry-me')).toEqual([expect.objectContaining({ status: 'sent' })]);
});

it('announces writes enqueued after start and each acknowledgement transition', async () => {
  let acknowledge;
  const send = vi.fn(() => new Promise((resolve) => { acknowledge = resolve; }));
  const outbox = createOfflineOutbox({ scope: crypto.randomUUID(), send });
  const onChange = vi.fn();
  const stop = outbox.start({ onChange });
  await waitFor(() => expect(onChange).toHaveBeenCalledWith([]));
  await outbox.enqueue({ content: 'New draft' }, 'new-draft');
  await waitFor(() => expect(send).toHaveBeenCalledOnce());
  expect(onChange.mock.calls.map(([entries]) => entries[0]?.status)).toEqual(
    expect.arrayContaining(['queued', 'sending']),
  );
  expect((await outbox.list())[0]).toMatchObject({ status: 'sending', payload: { content: 'New draft' } });
  acknowledge();
  await outbox.drain();
  expect(onChange).toHaveBeenLastCalledWith([expect.objectContaining({ status: 'sent' })]);
  stop();
  const calls = onChange.mock.calls.length;
  await outbox.remove('new-draft');
  expect(onChange).toHaveBeenCalledTimes(calls);
});

it('recovers an interrupted sending record without replacing its operation ID', async () => {
  const scope = crypto.randomUUID();
  const db = await openLocalDatabase('sankofa-outbox:' + scope, ['operations']);
  await localTransaction(db, 'operations', 'readwrite', (store) => store.put({
    id: 'interrupted', payload: { answer: 42 }, status: 'sending', createdAt: 1,
  }));
  db.close();
  const send = vi.fn().mockResolvedValue(undefined);
  const outbox = createOfflineOutbox({ scope, send });
  expect(await outbox.drain()).toEqual([expect.objectContaining({ id: 'interrupted', status: 'sent' })]);
  expect(send).toHaveBeenCalledWith(expect.objectContaining({ id: 'interrupted', payload: { answer: 42 } }));
});

it('rejects reuse of an unsent ID for a different payload', async () => {
  const outbox = createOfflineOutbox({ scope: crypto.randomUUID(), send: vi.fn() });
  await outbox.enqueue({ answer: 'original' }, 'same-id');
  await expect(outbox.enqueue({ answer: 'changed' }, 'same-id')).rejects.toThrow('different payload');
  expect((await outbox.list())[0].payload).toEqual({ answer: 'original' });
});

it('drains an operation added while another operation awaits acknowledgement', async () => {
  let acknowledge;
  const send = vi.fn().mockImplementationOnce(() => new Promise((resolve) => { acknowledge = resolve; }))
    .mockResolvedValue(undefined);
  const outbox = createOfflineOutbox({ scope: crypto.randomUUID(), send });
  await outbox.enqueue({ value: 1 }, 'first');
  const stop = outbox.start();
  await waitFor(() => expect(send).toHaveBeenCalledOnce());
  await outbox.enqueue({ value: 2 }, 'second');
  acknowledge();
  await outbox.drain();
  expect(send.mock.calls.map(([entry]) => entry.id)).toEqual(['first', 'second']);
  expect((await outbox.list()).map((entry) => entry.status)).toEqual(['sent', 'sent']);
  stop();
});

it('keeps the active parent destination when its URL contains filters', () => {
  render(<ResponsiveNavigation activeId="library" links={[
    { id: 'overview', href: '/', label: 'Overview' },
    { id: 'library', href: '/?view=library', label: 'Components' },
  ]} />);
  expect(screen.getByRole('link', { name: 'Components' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Overview' })).not.toHaveAttribute('aria-current');
});

it('measures navigation clearance again when text size changes and releases the observer', () => {
  let resized;
  const disconnect = vi.fn();
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback) { resized = callback; }
    observe() {}
    disconnect = disconnect;
  });
  const { container, unmount } = render(<div className="sankofa-nav-clearance">
    <ResponsiveNavigation links={[{ href: '/', label: 'DocumentationWithAnUnbrokenLabel' }]} />
  </div>);
  const shell = container.firstChild;
  const bar = screen.getByRole('navigation');
  vi.spyOn(bar, 'getBoundingClientRect').mockReturnValue({ height: 132.5 });
  resized();
  expect(shell.style.getPropertyValue('--sankofa-nav-height')).toBe('133px');
  unmount();
  expect(disconnect).toHaveBeenCalledOnce();
  expect(shell.style.getPropertyValue('--sankofa-nav-height')).toBe('');
});

it('contains focus and releases scroll lock after the last overlay closes', () => {
  function Harness() {
    const [modal, setModal] = useState(false);
    const [drawer, setDrawer] = useState(false);
    return <>
      <button onClick={() => setModal(true)}>Open details</button>
      <Modal title="Details" isOpen={modal} onClose={() => setModal(false)}>
        <button onClick={() => setDrawer(true)}>Open filters</button>
      </Modal>
      <Drawer title="Filters" isOpen={drawer} onClose={() => setDrawer(false)}>Filters here</Drawer>
    </>;
  }
  render(<Harness />);
  const trigger = screen.getByRole('button', { name: 'Open details' });
  trigger.focus();
  fireEvent.click(trigger);
  const drawerTrigger = screen.getByRole('button', { name: 'Open filters' });
  drawerTrigger.focus();
  fireEvent.click(drawerTrigger);
  expect(screen.getByRole('button', { name: 'Close drawer' })).toHaveFocus();
  fireEvent.keyDown(document.activeElement, { key: 'Escape' });
  expect(drawerTrigger).toHaveFocus();
  expect(document.body.style.overflow).toBe('hidden');
  fireEvent.keyDown(document.activeElement, { key: 'Escape' });
  expect(trigger).toHaveFocus();
  expect(document.body.style.overflow).toBe('');
});
