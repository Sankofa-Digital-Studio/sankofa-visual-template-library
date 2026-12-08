import React, { useEffect, useId, useRef, useState } from 'react';
import { normalizeDialogOptions } from '../native/nativeDialogs.js';

/**
 * NativePromptDialog — Accessible native `<dialog>` confirm & prompt primitive.
 * Replaces blocking `window.prompt()` / `window.confirm()` using `<dialog closedby="any">`
 * and `<form method="dialog">` for automatic IME-safe Enter submit, Esc close, focus
 * return, top-layer rendering, and `@starting-style` transitions.
 */
export function NativePromptDialog({
  isOpen = false,
  mode = 'confirm',
  title,
  message = '',
  placeholder = '',
  defaultValue = '',
  inputType = 'text',
  inputMode = '',
  maxLength,
  confirmLabel,
  cancelLabel = 'Cancel',
  danger = false,
  onResolve,
  className = '',
}) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const cancelRef = useRef(null);
  const [value, setValue] = useState(defaultValue);

  const cfg = normalizeDialogOptions(mode, {
    title,
    message,
    placeholder,
    defaultValue,
    inputType,
    inputMode,
    maxLength,
    confirmLabel,
    cancelLabel,
    danger,
  });

  useEffect(() => {
    setValue(cfg.defaultValue);
  }, [isOpen, cfg.defaultValue]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (isOpen) {
      dlg.returnValue = '';
      if (!dlg.open) {
        if (typeof dlg.showModal === 'function') {
          dlg.showModal();
        } else {
          dlg.setAttribute('open', '');
        }
      }
      if (cfg.mode === 'prompt') {
        inputRef.current?.focus();
      } else {
        cancelRef.current?.focus();
      }
    } else if (dlg.open) {
      if (typeof dlg.close === 'function') dlg.close('');
      else dlg.removeAttribute('open');
    }
  }, [isOpen, cfg.mode]);

  const handleClose = () => {
    const dlg = dialogRef.current;
    const ret = dlg ? dlg.returnValue : '';
    if (dlg) dlg.returnValue = '';
    if (cfg.mode === 'prompt') {
      onResolve?.(ret === 'confirm' ? (inputRef.current?.value ?? value) : null);
    } else {
      onResolve?.(ret === 'confirm');
    }
  };

  const handleCancelClick = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (typeof dlg.close === 'function') {
      dlg.close('cancel');
    } else {
      dlg.returnValue = 'cancel';
      dlg.removeAttribute('open');
      handleClose();
    }
  };

  const handleSubmit = (event) => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (typeof dlg.showModal !== 'function') {
      event.preventDefault();
      dlg.returnValue = 'confirm';
      dlg.removeAttribute('open');
      handleClose();
    } else {
      dlg.returnValue = 'confirm';
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleClose}
      className={`sankofa-native-dialog w-full max-w-md rounded-2xl border border-slate-700/80 bg-slate-950/95 p-0 text-slate-100 shadow-2xl ${className}`}
    >
      <form method="dialog" onSubmit={handleSubmit} className="flex flex-col">
        <div className="border-b border-slate-800 px-5 py-4">
          <h1 id={titleId} className="sankofa-heading-balance text-base font-bold text-white">
            {cfg.title}
          </h1>
          {cfg.message && (
            <p className="sankofa-copy-pretty mt-1 text-xs leading-relaxed text-slate-400">
              {cfg.message}
            </p>
          )}
        </div>

        {cfg.mode === 'prompt' && (
          <div className="sankofa-scroll-stable px-5 py-4">
            <input
              ref={inputRef}
              type={cfg.inputType}
              inputMode={cfg.inputMode || undefined}
              maxLength={cfg.maxLength || undefined}
              placeholder={cfg.placeholder}
              autoComplete={cfg.autocomplete}
              aria-labelledby={titleId}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
            />
          </div>
        )}

        <div className="flex items-center justify-end gap-2 border-t border-slate-800 px-5 py-3.5">
          <button
            ref={cancelRef}
            type="button"
            onClick={handleCancelClick}
            className="min-h-11 rounded-xl border border-slate-700 bg-transparent px-4 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          >
            {cfg.cancelLabel}
          </button>
          <button
            type="submit"
            value="confirm"
            className={`min-h-11 rounded-xl px-4 text-xs font-semibold transition-colors ${
              cfg.danger
                ? 'border border-rose-500/40 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30'
                : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
            }`}
          >
            {cfg.confirmLabel}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default NativePromptDialog;
