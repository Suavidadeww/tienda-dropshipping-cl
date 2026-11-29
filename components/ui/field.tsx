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
 * Estrutura comum de um campo: rótulo, controle, dica e erro.
 * A associação `aria-describedby` é feita pelo próprio controle (Input, Select…),
 * que conhece os IDs derivados de `id`.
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
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium text-content"
        >
          <IconAlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-content-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
