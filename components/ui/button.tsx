import Link from 'next/link';
import type { ComponentProps, ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

type Variant = 'primary' | 'dark' | 'outline' | 'outline-dark' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-control font-display font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';

/**
 * Neon SEMPRE como fundo com texto preto. Nunca `text-neon` sobre branco.
 * `outline-dark` é a variante para uso sobre fundo preto.
 */
const variantStyles: Record<Variant, string> = {
  primary: 'bg-neon text-ink hover:bg-neon-hover',
  dark: 'bg-ink text-paper hover:bg-ink-soft',
  outline: 'border border-line-light bg-paper text-ink hover:border-ink',
  'outline-dark': 'border border-line-dark text-paper hover:border-neon hover:text-neon',
  ghost: 'bg-transparent text-ink hover:bg-surface-light',
};

const sizeStyles: Record<Size, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-sm sm:text-base',
};

interface ButtonStyleOptions {
  variant?: Variant;
  size?: Size;
  className?: string;
}

export function buttonStyles({ variant = 'primary', size = 'md', className }: ButtonStyleOptions = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleOptions;

export function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}

type LinkButtonProps = ComponentProps<typeof Link> & ButtonStyleOptions;

export function ButtonLink({ variant, size, className, ...props }: LinkButtonProps) {
  return <Link className={buttonStyles({ variant, size, className })} {...props} />;
}
