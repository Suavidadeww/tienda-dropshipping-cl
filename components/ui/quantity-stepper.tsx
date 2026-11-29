"use client";

import { IconMinus, IconPlus } from '@/components/icons';
import { cn } from '@/lib/utils';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  /** Rótulo acessível do grupo, ex.: "Cantidad de Reloj clásico". */
  label: string;
  size?: 'sm' | 'md';
  className?: string;
}

const controlClass =
  'flex items-center justify-center bg-base text-content transition-colors duration-150 hover:bg-subtle disabled:pointer-events-none disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

/**
 * Seletor de quantidade.
 *
 * Não usa `<input type="number">` de propósito: em mobile o teclado numérico
 * rouba o foco e o spinner nativo não é estilizável. O valor é anunciado por
 * `aria-live` e o grupo expõe `aria-valuenow`.
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
  label,
  size = 'md',
  className,
}: QuantityStepperProps) {
  const sizeClass = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const atMin = value <= min;
  const atMax = value >= max;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'inline-flex items-center rounded-control border border-edge',
        disabled && 'opacity-50',
        className
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={disabled || atMin}
        aria-label="Disminuir cantidad"
        className={cn(controlClass, sizeClass, 'rounded-l-control')}
      >
        <IconMinus className="h-4 w-4" />
      </button>

      <span
        aria-live="polite"
        role="spinbutton"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-label={label}
        className={cn(
          'flex items-center justify-center border-x border-edge px-3 font-display text-sm font-semibold tabular-nums text-content',
          size === 'sm' ? 'h-8 min-w-10' : 'h-10 min-w-12'
        )}
      >
        {value}
      </span>

      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={disabled || atMax}
        aria-label="Aumentar cantidad"
        className={cn(controlClass, sizeClass, 'rounded-r-control')}
      >
        <IconPlus className="h-4 w-4" />
      </button>
    </div>
  );
}
