import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Largura utilitária: h-4 w-32, h-10 w-full, etc. */
  className?: string;
}

/**
 * Placeholder de carregamento com shimmer.
 * O shimmer é CSS puro (globals.css) e respeita `prefers-reduced-motion`.
 * Sempre acompanhar de `aria-busy` ou texto `sr-only` no contêiner.
 */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return <div className={cn('skeleton', className)} {...props} />;
}
