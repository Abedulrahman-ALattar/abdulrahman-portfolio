// Shared class strings so interactive elements stay consistent across the app.

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';

export const navLink = `rounded-md transition-colors hover:text-cyan-400 ${focusRing}`;

export const primaryButton = `inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition-all hover:bg-cyan-400 ${focusRing}`;

export const secondaryButton = `inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 font-semibold text-slate-200 transition-all hover:bg-slate-800 ${focusRing}`;

export const smallPrimaryLink = `inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400 ${focusRing}`;

export const smallSecondaryLink = `inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-700 ${focusRing}`;

export const iconButton = `flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:text-cyan-400 ${focusRing}`;

export const pill = 'rounded-full border px-3 py-1.5 text-xs font-medium';
