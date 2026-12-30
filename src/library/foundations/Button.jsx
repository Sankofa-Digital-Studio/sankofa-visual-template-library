import React from 'react';

export function Button({ variant = 'primary', size = 'md', loading = false, disabled = false, children, className = '', ...props }) {
  const variants = { primary: 'bg-amber-500 text-slate-950 hover:bg-amber-400', secondary: 'border border-slate-700 bg-slate-900 text-white hover:border-amber-400', ghost: 'text-slate-300 hover:bg-slate-800', cta: 'bg-amber-400 text-slate-950 hover:bg-amber-300', reset: 'bg-white text-red-800 underline hover:bg-red-50' };
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-5 py-3 text-base' };
  return <button data-variant={variant} type="button" aria-busy={loading} disabled={disabled || loading} className={`inline-flex min-h-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 items-center justify-center rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`} {...props}>{loading ? 'Loading…' : children}</button>;
}

export default Button;

// Put the single commit action last. Keep optional and destructive actions separate.
export function ActionGroup({ primary, secondary, utility, reset }) {
  return <div className="sk-actions grid gap-4">
    {(utility || reset) && <div className="flex flex-wrap justify-between gap-3">{utility}{reset}</div>}
    <div className="grid grid-cols-1 gap-3 border-t border-slate-300 pt-4 sm:flex sm:justify-end">{secondary}{primary}</div>
  </div>;
}

Button.Group = ActionGroup;
