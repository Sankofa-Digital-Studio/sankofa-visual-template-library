import React, { useRef, useState } from 'react';
import { Modal } from '../components/Modal';
import { Drawer } from '../foundations/Drawer';
import Button from '../foundations/Button';

const copy = {
  title: 'Privacy choices', manage: 'Manage preferences',
  summary: 'Choose optional features now or change them later.',
  policy: 'Privacy policy', reject: 'Reject optional', accept: 'Accept all',
  save: 'Save preferences', withdraw: 'Withdraw optional consent', required: 'Always active',
  loading: 'Loading preferences…', saving: 'Saving…', saved: 'Preferences saved.',
  outdated: 'The policy has changed. Please review your choices.',
  offline: 'Offline. You can still withdraw optional consent. Reconnect for other changes.',
  error: 'Could not save your choices. Please try again.',
  invalid: 'Privacy choices are unavailable.', cancel: 'Cancel',
};

export function ConsentManager(props) {
  const { categories, projectId, policyVersion, value, loading, labels } = props;
  const t = { ...copy, ...labels };
  if (loading) return <p role="status">{t.loading}</p>;
  if (!projectId || !policyVersion || !Array.isArray(categories) ||
      !categories.every(c => c?.label && typeof c.id === 'string' && c.id.trim()) ||
      new Set(categories.map(c => c.id)).size !== categories.length ||
      !categories.some(c => c.required !== true) || typeof props.onDecision !== 'function')
    return <p role="alert">{t.invalid}</p>;
  const current = value?.projectId === projectId && ['accepted', 'custom', 'rejected', 'withdrawn'].includes(value.decision) && value.policyVersion === policyVersion &&
    value.schemaVersion === '1.0' && categories.every(c => typeof value.purposes?.[c.id] === 'boolean');
  const scope = JSON.stringify([projectId, policyVersion, categories.map(c => [c.id, c.required]), props.variant]);
  return <Preferences key={scope} {...props} t={t} current={current} />;
}

function Preferences({ t, current, categories, value, projectId, projectName, policyVersion,
  privacyUrl, locale, variant = 'banner', onDecision, onWithdraw, onError, offline = false }) {
  const [draft, edit] = useState(null);
  const [status, setStatus] = useState('');
  const lock = useRef(false);
  const busy = status === 'saving';
  const optional = categories.filter(c => c.required !== true);
  const choices = predicate => Object.fromEntries(categories.map(c => [c.id, c.required === true || predicate(c.id)]));
  const confirmed = choices(id => current && ['accepted', 'custom'].includes(value.decision) && value.purposes[id] === true);
  const selected = draft ?? confirmed;
  const granted = optional.some(c => confirmed[c.id]);
  const inline = variant === 'inline';
  const Overlay = variant === 'drawer' ? Drawer : Modal;

  async function submit(purposes) {
    if (lock.current || (offline && (!granted || optional.some(c => purposes[c.id])))) return;
    lock.current = true;
    setStatus('saving');
    const count = optional.filter(c => purposes[c.id]).length;
    const decision = !count ? (granted ? 'withdrawn' : 'rejected') :
      count === optional.length ? 'accepted' : 'custom';
    const record = { schemaVersion: '1.0', projectId, policyVersion, purposes, decision,
      recordedAt: new Date().toISOString(), source: variant };
    try {
      const persist = decision === 'withdrawn' && onWithdraw ? onWithdraw : onDecision;
      await persist(record);
      edit(null);
      setStatus('saved');
    } catch (error) {
      setStatus('error');
      onError?.(error);
    } finally {
      lock.current = false;
    }
  }

  function cancel() {
    if (!lock.current) { edit(null); setStatus(''); }
  }
  const action = (label, fn, style = 'secondary', allowOffline = false) =>
    <Button variant={style} className="min-h-11 whitespace-normal focus-visible:ring-2 focus-visible:ring-amber-400"
      disabled={busy || (offline && !allowOffline)} onClick={fn}>{label}</Button>;
  const reject = action(granted ? t.withdraw : t.reject, () => submit(choices(() => false)), 'secondary', granted);
  const message = <>
    {offline && <p role="status">{t.offline}</p>}
    {status && <p role={status === 'error' ? 'alert' : 'status'}>{t[status]}</p>}
  </>;
  const intro = <>
    {projectName && <p className="text-sm font-semibold text-amber-300">{projectName}</p>}
    {value && !current && <p role="status">{t.outdated}</p>}
    <p className="text-sm text-balance leading-6 text-slate-300">{t.summary}</p>
    {privacyUrl && <a className="text-sm text-amber-300 underline" href={privacyUrl}>{t.policy}</a>}
  </>;
  const editor = <div lang={locale} className="space-y-4 text-pretty break-words text-slate-100">
    {intro}
    {categories.map(c => <label key={c.id} className="flex min-h-11 items-start gap-3 border-t border-slate-700 pt-3">
      <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-amber-400"
        checked={selected[c.id]} disabled={busy || c.required === true}
        onChange={e => { edit({ ...selected, [c.id]: e.target.checked }); setStatus(''); }} />
      <span className="min-w-0 font-semibold"><span className="block text-balance">{c.label}</span>
        {c.required === true && <span className="block text-sm font-medium text-amber-300">{t.required}</span>}
        <span className="block text-sm text-balance font-normal leading-6 text-slate-300">{c.description}</span>
        {c.details && <span className="block text-sm text-balance font-normal text-slate-300">{c.details}</span>}
      </span>
    </label>)}
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap [&>button]:scroll-mb-24 [&>button]:text-balance">
      {reject}
      {action(t.save, () => submit(selected))}
      {draft && inline && <Button disabled={busy} variant="ghost" onClick={cancel}>{t.cancel}</Button>}
    </div>
    {message}
  </div>;
  return <section lang={locale} aria-label={t.title}
    className="space-y-3 scroll-mb-24 break-words text-pretty rounded-2xl border border-slate-700 bg-slate-950 p-4 text-slate-100 sm:p-6">
    <h2 className="text-lg text-balance font-semibold">{t.title}</h2>
    {inline ? editor : <>
      {!current && intro}
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap [&>button]:scroll-mb-24 [&>button]:text-balance">
        {variant === 'banner' && !current && reject}
        <Button disabled={busy} className="min-h-11" variant="ghost"
          onClick={() => { edit(confirmed); setStatus(''); }}>{t.manage}</Button>
        {variant === 'banner' && !current && action(t.accept, () => submit(choices(() => true)))}
      </div>
      {!draft && message}
      <Overlay title={t.title} isOpen={!!draft} onClose={cancel}>{editor}</Overlay>
    </>}
  </section>;
}
