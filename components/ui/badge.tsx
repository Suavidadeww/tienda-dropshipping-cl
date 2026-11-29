import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

type BadgeVariant = 'neon' | 'dark' | 'outline';

const badgeVariants: Record<BadgeVariant, string> = {
  neon: 'bg-neon text-ink',
  dark: 'bg-ink text-paper',
  outline: 'border border-line-light bg-paper text-ink',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ variant = 'neon', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-display text-[11px] font-medium uppercase tracking-wide',
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
