import type { ReactNode } from 'react';

export function MetaRow({
  primary,
  meta,
  children,
}: {
  primary: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
      <div className="min-w-0 font-medium">{primary}</div>
      {meta ? (
        <div className="font-mono text-xs text-[var(--fg-subtle)] whitespace-nowrap">
          {meta}
        </div>
      ) : null}
      {children ? (
        <div className="sm:col-span-2 text-sm leading-relaxed text-[var(--fg-muted)]">
          {children}
        </div>
      ) : null}
    </div>
  );
}
