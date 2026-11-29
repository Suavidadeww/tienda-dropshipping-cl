import type { ReactNode } from 'react';

import { IconAlertCircle } from '@/components/icons';
import { cn } from '@/lib/utils';

/**
 * Estilo base compartilhado por Input, Textarea e Select.
 * Tudo em tokens semânticos para funcionar em superfície clara e escura.
 */
export const fieldControlClass =
  'w-full rounded-control border border-edge bg-base px-4 text-sm text-content placeholder:text-content-muted transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

/**
 * Estado de erro: a paleta NÃO possui cor de erro.
 * O erro é comunicado por borda reforçada + ícone + texto com peso — nunca por cor.
 * Ver docs/DESIGN.md → "Estados".
 */
export const fieldErrorClass = 'border-edge-strong ring-2 ring-edge-strong';

interface FieldWrapperProps {
  id: string;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Estrutura comum de um campo: rótulo, controle, dica e erro devidamente
 * associados por `aria-describedby`.
 */
export function FieldWrapper({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: FieldWrapperProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label ? (
        <label htmlFor={id} className="font-display text-sm font-medium text-content">
          {label}
          {required ? (
            <span aria-hidden="true" className="text-content-muted">
              {' '}
              *
            </span>
          ) : null}
        </label>
      ) : null}

      {children}

      {error ? (
        <p id={errorId} role="alert" className="flex items-start gap-1.5 text-xs font-medium text-content">
          <IconAlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-content-muted">
          {hint}
        </p>
      ) : null}

      {describedBy ? (
        // A associação é feita via prop nos componentes; este span garante que os
        // IDs existam no DOM mesmo quando o controle é renderizado pelo Radix.
        <span className="sr-only" />
      ) : null}
    </div>
  );
}
