import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ConsentManager } from '../consent/ConsentManager';

afterEach(cleanup);
const props = {
  projectId: 'studio', policyVersion: '1',
  categories: [{ id: 'core', label: 'Core', required: true },
    { id: 'stats', label: 'Analytics' }, { id: 'theme', label: 'Theme' }],
};
const value = { schemaVersion: '1.0', projectId: 'studio', policyVersion: '1',
  decision: 'accepted', purposes: { core: true, stats: true, theme: true } };
const button = name => screen.getByRole('button', { name });
const click = name => fireEvent.click(button(name));

it.each(['modal', 'drawer', 'banner'])('dismisses %s without granting permission', variant => {
  const save = vi.fn();
  render(<ConsentManager {...props} variant={variant} onDecision={save} />);
  click('Manage preferences');
  expect(screen.getByLabelText('Analytics').checked).toBe(false);
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(save).not.toHaveBeenCalled();
});

it.each([['Accept all', 'accepted'], ['Reject optional', 'rejected']])('records %s once', async (label, decision) => {
  const save = vi.fn();
  render(<ConsentManager {...props} onDecision={save} />);
  click(label);
  expect(button(label).disabled).toBe(true);
  click(label);
  await screen.findByText('Preferences saved.');
  expect(save).toHaveBeenCalledTimes(1);
  expect(save).toHaveBeenCalledWith(expect.objectContaining({ decision,
    purposes: { core: true, stats: decision === 'accepted', theme: decision === 'accepted' } }));
});

it('ignores stale grants and retains a custom draft for retry', async () => {
  const save = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(undefined);
  render(<ConsentManager {...props} variant="inline" value={value} policyVersion="2" onDecision={save} />);
  expect(screen.getByLabelText(/Core/).disabled).toBe(true);
  const stats = screen.getByLabelText('Analytics');
  expect(stats.checked).toBe(false);
  fireEvent.click(stats);
  click('Save preferences');
  await screen.findByRole('alert');
  expect(stats.checked).toBe(true);
  click('Save preferences');
  await screen.findByText('Preferences saved.');
  expect(save).toHaveBeenLastCalledWith(expect.objectContaining({ decision: 'custom',
    policyVersion: '2', purposes: { core: true, stats: true, theme: false } }));
});

it('allows withdrawal while offline and prevents new grants', async () => {
  const withdraw = vi.fn();
  render(<ConsentManager {...props} variant="inline" offline value={value}
    onDecision={vi.fn()} onWithdraw={withdraw} />);
  expect(button('Save preferences').disabled).toBe(true);
  click('Withdraw optional consent');
  await screen.findByText('Preferences saved.');
  expect(withdraw).toHaveBeenCalledWith(expect.objectContaining({ decision: 'withdrawn',
    purposes: { core: true, stats: false, theme: false } }));
});

it('does not offer choices while loading or with duplicate purposes', () => {
  const { rerender } = render(<ConsentManager {...props} loading onDecision={vi.fn()} />);
  expect(screen.queryByRole('button')).toBeNull();
  rerender(<ConsentManager {...props} categories={[props.categories[1], props.categories[1]]} onDecision={vi.fn()} />);
  expect(screen.getByRole('alert')).toBeTruthy();
  expect(screen.queryByRole('button')).toBeNull();
});
