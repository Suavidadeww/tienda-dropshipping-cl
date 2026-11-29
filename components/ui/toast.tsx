"use client";

import * as ToastPrimitive from '@radix-ui/react-toast';
import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

import { IconAlertCircle, IconCheck, IconClose, IconInfo } from '@/components/icons';
import { cn } from '@/lib/utils';

type ToastVariant = 'neutral' | 'success' | 'error';

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Milissegundos. Padrão: 5000. */
  duration?: number;
}

interface ToastRecord {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  duration: number;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const DEFAULT_DURATION = 5000;

/** Acessa a fila de toasts. Deve estar dentro de `<ToastProvider>`. */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast debe usarse dentro de <ToastProvider>.');
  }
  return context;
}

const variantIcon: Record<ToastVariant, ReactNode> = {
  success: <IconCheck className="h-4 w-4" strokeWidth={2.5} />,
  error: <IconAlertCircle className="h-4 w-4" />,
  neutral: <IconInfo className="h-4 w-4" />,
};

const variantCircle: Record<ToastVariant, string> = {
  success: 'bg-accent text-accent-content',
  error: 'bg-inverse-content text-inverse',
  neutral: 'bg-inverse-content text-inverse',
};

/**
 * Provedor de notificações.
 * A paleta não tem cor de erro: as variantes se distinguem pelo ÍCONE e pelo
 * círculo de destaque, nunca por uma cor nova.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const toast = useCallback((options: ToastOptions) => {
    const record: ToastRecord = {
      id: Math.random().toString(36).slice(2),
      title: options.title,
      description: options.description,
      variant: options.variant ?? 'neutral',
      duration: options.duration ?? DEFAULT_DURATION,
    };
    setToasts((previous) => [...previous, record]);
  }, []);

  const remove = useCallback((id: string) => {
    setToasts((previous) => previous.filter((item) => item.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      <ToastPrimitive.Provider swipeDirection="right">
        {toasts.map((record) => (
          <ToastPrimitive.Root
            key={record.id}
            open
            duration={record.duration}
            onOpenChange={(open) => {
              if (!open) remove(record.id);
            }}
            className="flex w-full items-start gap-3 rounded-card border border-edge bg-inverse p-4 text-inverse-content shadow-overlay animate-slide-in-right"
          >
            <span
              aria-hidden="true"
              className={cn(
                'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                variantCircle[record.variant]
              )}
            >
              {variantIcon[record.variant]}
            </span>

            <div className="min-w-0 flex-1">
              <ToastPrimitive.Title className="font-display text-sm font-semibold">
                {record.title}
              </ToastPrimitive.Title>
              {record.description ? (
                <ToastPrimitive.Description className="mt-1 text-xs leading-relaxed opacity-80">
                  {record.description}
                </ToastPrimitive.Description>
              ) : null}
            </div>

            <ToastPrimitive.Close
              aria-label="Cerrar notificación"
              className="shrink-0 rounded-control p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <IconClose className="h-3.5 w-3.5" />
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        ))}

        <ToastPrimitive.Viewport className="fixed bottom-0 right-0 z-[60] flex w-full max-w-sm flex-col gap-3 p-4 outline-none" />

        {children}
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}
