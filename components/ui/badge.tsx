import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

type BadgeVariant = 'neon' | 'dark' | 'outline' | 'muted';
type BadgeSize = 'sm' | 'md';

/**
 * `neon` é o único caso em que o verde aparece como FUNDO — sempre com texto preto.
 * `dark` e `outline` se invertem automaticamente em superfícies escuras.
 */
const badgeVariants: Record<BadgeVariant, string> = {
  neon: 'bg-accent text-accent-content',
  dark: 'bg-inverse text-inverse-content',
  outline: 'border border-edge text-content',
  muted: 'bg-subtle text-content',
};

const badgeSizes: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-[11px]',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export function Badge({
  variant = 'neon',
  size = 'md',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-pill font-display font-medium uppercase tracking-wide',
        badgeVariants[variant],
        badgeSizes[size],
        className
      )}
      {...props}
    />
  );
}
