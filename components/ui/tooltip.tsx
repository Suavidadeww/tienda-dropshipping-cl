"use client";

import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Atraso customizado. O padrão vem do TooltipProvider (200ms). */
  delayDuration?: number;
  className?: string;
}

/**
 * Tooltip acessível: abre no foco e no hover, fecha com Esc,
 * nunca depende só de `title`.
 */
export function Tooltip({ content, children, side = 'top', delayDuration, className }: TooltipProps) {
  return (
    <TooltipPrimitive.Root delayDuration={delayDuration}>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>

      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          side={side}
          sideOffset={8}
          className={cn(
            'z-50 max-w-xs rounded-control bg-inverse px-3 py-2 font-display text-xs font-medium text-inverse-content shadow-lift animate-fade-in',
            className
          )}
        >
          {content}
          <TooltipPrimitive.Arrow className="fill-inverse" width={10} height={5} />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}
