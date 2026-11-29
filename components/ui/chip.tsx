"use client";

import type { ReactNode } from 'react';

import { IconClose } from '@/components/icons';
import { cn } from '@/lib/utils';

interface ChipProps {
  children: ReactNode;
  /** Estado selecionado (usado em filtros). */
  selected?: boolean;
  /** Ação ao clicar. Sem `onClick` o chip é renderizado como estático. */
  onClick?: () => void;
  /** Aparece um botão de remoção e o chip se torna removível. */
  onRemove?: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}

const chipBase =
  'inline-flex items-center gap-1.5 rounded-pill border px-3 py-1.5 font-display text-xs font-medium transition-colors duration-200';

/**
 * Chip de filtro / seleção / removível.
 * Sem onClick e sem onRemove ele vira um `<span>` estático (renderizável no servidor).
 */
export function Chip({
  children,
  selected = false,
  onClick,
  onRemove,
  icon,
  disabled,
  className,
  ...rest
}: ChipProps) {
  const classes = cn(
    chipBase,
    selected
      ? 'border-edge-strong bg-inverse text-inverse-content'
      : 'border-edge bg-base text-content hover:border-edge-strong',
    disabled && 'cursor-not-allowed opacity-50',
    className
  );

  const content = (
    <>
      {icon ? <span className="shrink-0">{icon}</span> : null}
      <span>{children}</span>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          disabled={disabled}
          aria-label="Quitar filtro"
          className="-mr-1 ml-0.5 flex h-4 w-4 items-center justify-center rounded-full opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <IconClose className="h-3 w-3" />
        </button>
      ) : null}
    </>
  );

  if (onClick || onRemove) {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-pressed={onClick ? selected : undefined}
        className={classes}
        {...rest}
      >
        {content}
      </button>
    );
  }

  return (
    <span className={classes} {...rest}>
      {content}
    </span>
  );
}
