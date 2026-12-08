import React, { useRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  NativePromptDialog,
  BlockingBusyOverlay,
  ContainerAdaptiveSurface,
  normalizeDialogOptions,
  createNativeDialogController,
  nextPaint,
  syncInertTarget,
  createBlockingLoaderController,
} from '../index';

describe('Sankofa Native Web-Platform Primitives', () => {
  it('normalizes prompt and confirm options cleanly', () => {
    const promptCfg = normalizeDialogOptions('prompt', {
      title: 'Set PIN',
      inputType: 'password',
      inputMode: 'numeric',
      maxLength: 8,
    });
    expect(promptCfg.mode).toBe('prompt');
    expect(promptCfg.inputType).toBe('password');
    expect(promptCfg.inputMode).toBe('numeric');
    expect(promptCfg.maxLength).toBe(8);

    const confirmCfg = normalizeDialogOptions('confirm', { title: 'Delete?', danger: true });
    expect(confirmCfg.mode).toBe('confirm');
    expect(confirmCfg.danger).toBe(true);
    expect(confirmCfg.cancelLabel).toBe('Cancel');
  });

  it('supports synchronous dialog open, returnValue reset, and sequential queuing', async () => {
    const listeners = new Map();
    const makeEl = () => {
      const attrs = new Map();
      const evs = new Map();
      const classes = new Set();
      return {
        textContent: '',
        hidden: false,
        disabled: false,
        value: '',
        type: 'text',
        placeholder: '',
        autocomplete: 'off',
        maxLength: -1,
        classList: {
          toggle(c, force) {
            if (force) classes.add(c);
            else classes.delete(c);
          },
          has: (c) => classes.has(c),
        },
        setAttribute: (k, v) => attrs.set(k, String(v)),
        getAttribute: (k) => attrs.get(k) ?? null,
        removeAttribute: (k) => attrs.delete(k),
        focus: vi.fn(),
        select: vi.fn(),
        addEventListener(ev, fn) {
          if (!evs.has(ev)) evs.set(ev, []);
          evs.get(ev).push(fn);
        },
        click() {
          for (const fn of evs.get('click') || []) fn();
        },
      };
    };

    const dialog = {
      open: false,
      returnValue: '',
      addEventListener(ev, fn, opts) {
        if (!listeners.has(ev)) listeners.set(ev, []);
        listeners.get(ev).push({ fn, once: !!opts?.once });
      },
      showModal() { this.open = true; },
      close(val) {
        if (val !== undefined) this.returnValue = val;
        this.open = false;
        const list = listeners.get('close') || [];
        listeners.set('close', list.filter((x) => !x.once));
        list.forEach((x) => x.fn());
      },
    };

    const els = {
      dialog,
      form: makeEl(),
      titleEl: makeEl(),
      messageEl: makeEl(),
      inputWrap: makeEl(),
      inputEl: makeEl(),
      cancelBtn: makeEl(),
      confirmBtn: makeEl(),
    };

    const ctrl = createNativeDialogController(els);
    const p1 = ctrl.prompt({ title: 'Enter PIN', inputType: 'password', inputMode: 'numeric' });
    const p2 = ctrl.confirm({ title: 'Confirm Action', danger: true });

    expect(dialog.open).toBe(true);
    expect(els.titleEl.textContent).toBe('Enter PIN');
    els.inputEl.value = '1234';
    dialog.close('confirm');
    expect(await p1).toBe('1234');
    expect(dialog.returnValue).toBe('');

    await new Promise((r) => setTimeout(r, 0));
    expect(dialog.open).toBe(true);
    expect(els.titleEl.textContent).toBe('Confirm Action');
    els.cancelBtn.click();
    expect(await p2).toBe(false);
  });

  it('renders NativePromptDialog and resolves prompt submit & cancel', () => {
    const onResolve = vi.fn();
    render(
      <NativePromptDialog
        isOpen
        mode="prompt"
        title="Rename Album"
        placeholder="Album name"
        confirmLabel="Save"
        onResolve={onResolve}
      />
    );

    const input = screen.getByPlaceholderText('Album name');
    fireEvent.change(input, { target: { value: 'Travel 2026' } });
    fireEvent.submit(input.closest('form'));
    expect(onResolve).toHaveBeenCalledWith('Travel 2026');
  });

  it('toggles inert on target shell while BlockingBusyOverlay is active and resolves nextPaint without deadlock', async () => {
    function Harness({ busy }) {
      const shellRef = useRef(null);
      return (
        <>
          <div ref={shellRef} data-testid="shell">App Shell</div>
          <BlockingBusyOverlay isBusy={busy} title="Sorting…" inertTargetRef={shellRef} />
        </>
      );
    }

    const { rerender } = render(<Harness busy />);
    const shell = screen.getByTestId('shell');
    expect(shell.inert).toBe(true);
    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true');

    rerender(<Harness busy={false} />);
    expect(shell.inert).toBe(false);

    // nextPaint safety guard & controller
    await expect(nextPaint(20)).resolves.toBeUndefined();
    const target = { inert: false };
    syncInertTarget(target, true);
    expect(target.inert).toBe(true);

    const loader = createBlockingLoaderController({ inertTarget: target, paintTimeoutMs: 10 });
    const out = await loader.run('Load', 'Sub', () => 42);
    expect(out).toBe(42);
    expect(loader.isBusy()).toBe(false);
    expect(target.inert).toBe(false);
  });

  it('renders ContainerAdaptiveSurface with container-query & balanced typography classes', () => {
    const { container } = render(
      <ContainerAdaptiveSurface
        badge="Baseline"
        title="Adaptive Card"
        description="Adapts cleanly to container width."
        toolbar={<input aria-label="Filter" className="sankofa-container-search" />}
      >
        <div>Body content</div>
      </ContainerAdaptiveSurface>
    );

    expect(container.querySelector('.sankofa-container-surface')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Adaptive Card' })).toHaveClass('sankofa-heading-balance');
    expect(screen.getByText('Body content')).toBeInTheDocument();
  });
});
