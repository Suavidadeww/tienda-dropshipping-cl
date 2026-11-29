"use client";

import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ReactNode } from 'react';

import { IconClose } from '@/components/icons';
import { cn } from '@/lib/utils';

interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  /**
   * `bottom` → sheet inferior (mobile-first, padrão).
   * `right` → painel lateral para telas maiores.
   */
  side?: 'bottom' | 'right';
  className?: string;
}

/**
 * Drawer para carrinho e menus secundários.
 * Usa os mesmos primitivos de Dialog: foco preso, Esc, clique fora.
 */
export function Drawer({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  side = 'bottom',
  className,
}: DrawerProps) {
  const isBottom = side === 'bottom';

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm animate-fade-in" />

        <DialogPrimitive.Content
          className={cn(
            'fixed z-50 flex flex-col border-edge bg-base shadow-overlay focus:outline-none',
            isBottom
              ? 'inset-x-0 bottom-0 max-h-[88vh] rounded-t-card border-t animate-slide-in-bottom'
              : 'inset-y-0 right-0 w-full max-w-md border-l animate-slide-in-right',
            className
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-edge px-5 py-4">
            <div className="flex flex-col gap-1">
              <DialogPrimitive.Title className="font-display text-lg font-semibold text-content">
                {title}
              </DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description className="text-xs text-content-muted">
                  {description}
                </DialogPrimitive.Description>
              ) : null}
            </div>

            <DialogPrimitive.Close
              aria-label="Cerrar"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-content-muted transition-colors duration-150 hover:bg-subtle hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <IconClose className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>

          {footer ? (
            <div className="border-t border-edge px-5 py-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">{footer}</div>
            </div>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
