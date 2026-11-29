import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface EmptyStateProps {
  title: string;
  description: string;
  /** Ação opcional. Regra: só passar se a ação realmente existir. */
  action?: ReactNode;
  className?: string;
}

/**
 * Estado vazio de lista, busca ou categoria.
 * Nunca deve ser usado para fingir que existem dados — a descrição é honesta.
 */
export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        'flex flex-col items-center rounded-card border border-dashed border-edge bg-base px-6 py-16 text-center',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-subtle"
      >
        <span className="block h-2 w-2 rounded-full bg-content-muted" />
      </span>

      <h2 className="mt-5 font-display text-lg font-semibold text-content">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-content-muted">{description}</p>

      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
