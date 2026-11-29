"use client";

import * as TabsPrimitive from '@radix-ui/react-tabs';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

export const Tabs = TabsPrimitive.Root;

/** Trilho de abas. Indicador neon embaixo da aba ativa. */
export function TabsList({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <TabsPrimitive.List
      className={cn(
        'inline-flex items-center gap-1 rounded-control border border-edge bg-subtle p-1',
        className
      )}
      {...props}
    />
  );
}

interface TabsTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function TabsTrigger({ className, value, ...props }: TabsTriggerProps) {
  return (
    <TabsPrimitive.Trigger
      value={value}
      className={cn(
        'inline-flex h-9 items-center justify-center rounded-[9px] px-4 font-display text-xs font-medium text-content-muted transition-colors duration-200',
        'hover:text-content',
        'data-[state=active]:bg-inverse data-[state=active]:text-inverse-content',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
        className
      )}
      {...props}
    />
  );
}

interface TabsContentProps {
  value: string;
  children: ReactNode;
  className?: string;
}

export function TabsContent({ value, children, className }: TabsContentProps) {
  return (
    <TabsPrimitive.Content
      value={value}
      className={cn(
        'mt-4 rounded-card border border-edge bg-base p-4 text-sm leading-relaxed text-content focus:outline-none',
        className
      )}
    >
      {children}
    </TabsPrimitive.Content>
  );
}
