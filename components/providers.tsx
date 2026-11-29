'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { useState, type ReactNode } from 'react';

import { ToastProvider } from '@/components/ui/toast';

/**
 * Provedores globais da aplicação.
 *
 * - QueryClient: cache e mutações no cliente (carrinho, conta).
 * - TooltipProvider: atraso único de 200ms para todos os tooltips da árvore.
 * - ToastProvider: fila de notificações, controlada por `useToast()`.
 */
export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipPrimitive.Provider delayDuration={200} skipDelayDuration={300}>
        <ToastProvider>{children}</ToastProvider>
      </TooltipPrimitive.Provider>
    </QueryClientProvider>
  );
}
