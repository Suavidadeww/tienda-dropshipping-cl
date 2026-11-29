import type { ReactNode } from 'react';

import { IconAlertCircle } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ErrorStateProps {
  title?: string;
  description?: string;
  /** Callback de nova tentativa. Se não existir, o botão não é renderizado. */
  onRetry?: () => void;
  retryLabel?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Estado de erro de bloco (diferente de `app/error.tsx`, que é de página inteira).
 * A paleta não tem cor de erro: o peso visual vem do ícone e da borda.
 */
export function ErrorState({
  title = 'No pudimos cargar esta información',
  description = 'Ocurrió un error inesperado. Revisa tu conexión e inténtalo nuevamente.',
  onRetry,
  retryLabel = 'Reintentar',
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center rounded-card border border-edge-strong bg-base px-6 py-16 text-center',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-subtle text-content"
      >
        <IconAlertCircle className="h-6 w-6" />
      </span>

      <h2 className="mt-5 font-display text-lg font-semibold text-content">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-content-muted">{description}</p>

      {onRetry ? (
        <div className="mt-6">
          <Button variant="secondary" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      ) : action ? (
        <div className="mt-6">{action}</div>
      ) : null}
    </div>
  );
}
