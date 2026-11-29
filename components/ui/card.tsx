import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Adiciona hover sutil (borda + elevação) para cards clicáveis. */
  interactive?: boolean;
  /** Remove o padding interno (útil quando o conteúdo já tem o próprio). */
  padded?: boolean;
}

/** Superfície padrão. Sombra mínima, borda 1px, raio de 16px. */
export function Card({
  interactive = false,
  padded = true,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-card border border-edge bg-base',
        padded && 'p-5',
        interactive &&
          'transition-all duration-200 hover:-translate-y-0.5 hover:border-edge-strong hover:shadow-lift',
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1.5', className)} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('font-display text-lg font-semibold leading-snug text-content', className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm leading-relaxed text-content-muted', className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('text-sm leading-relaxed text-content', className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mt-4 flex flex-wrap items-center gap-3 border-t border-edge pt-4', className)}
      {...props}
    />
  );
}
