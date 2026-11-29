import Link from 'next/link';
import type { ComponentProps, ButtonHTMLAttributes, ReactNode } from 'react';

import { IconLoader } from '@/components/icons';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg' | 'icon';

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-control font-display font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';

/**
 * `primary`   → neon de fundo, texto preto. Único uso de neon como superfície.
 * `secondary` → preto sobre branco; inverte automaticamente em superfície escura.
 * `outline`   → contorno forte, sem preenchimento.
 * `ghost`     → transparente, realce no hover.
 */
const variantStyles: Record<Variant, string> = {
  primary: 'bg-accent text-accent-content hover:bg-accent-hover',
  secondary: 'bg-inverse text-inverse-content hover:opacity-90',
  outline: 'border border-edge-strong bg-transparent text-content hover:bg-subtle',
  ghost: 'bg-transparent text-content hover:bg-subtle',
};

const sizeStyles: Record<Size, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-sm sm:text-base',
  icon: 'h-10 w-10 p-0',
};

interface ButtonStyleOptions {
  variant?: Variant;
  size?: Size;
  className?: string;
}

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonStyleOptions = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonStyleOptions & {
    /** Mostra spinner, desabilita o botão e anuncia `aria-busy`. */
    loading?: boolean;
    /** Substitui o rótulo enquanto carrega (evita salto de largura). */
    loadingText?: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
  };

export function Button({
  variant,
  size,
  className,
  type = 'button',
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const label = loading && loadingText ? loadingText : children;

  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <IconLoader className="h-4 w-4 animate-spin" />
      ) : leftIcon ? (
        <span className="shrink-0">{leftIcon}</span>
      ) : null}

      {label}

      {!loading && rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </button>
  );
}

type LinkButtonProps = ComponentProps<typeof Link> & ButtonStyleOptions;

/** Variante de link. Não possui estado `loading` — links não carregam. */
export function ButtonLink({ variant, size, className, ...props }: LinkButtonProps) {
  return <Link className={buttonStyles({ variant, size, className })} {...props} />;
}
