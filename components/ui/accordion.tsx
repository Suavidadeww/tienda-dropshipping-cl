"use client";

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import type { ReactNode } from 'react';

import { IconChevronDown } from '@/components/icons';
import { cn } from '@/lib/utils';

interface AccordionItemProps {
  value: string;
  trigger: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Accordion controlado por `type="single" collapsible` — só um item aberto por vez.
 * Acessível por teclado e anunciado corretamente pelos leitores de tela.
 */
export function Accordion({
  items,
  defaultValue,
  className,
}: {
  items: AccordionItemProps[];
  defaultValue?: string;
  className?: string;
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn('flex flex-col divide-y divide-edge rounded-card border border-edge bg-base', className)}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.value} value={item.value}>
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
              className={cn(
                'flex flex-1 items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-medium text-content transition-colors duration-150 hover:bg-subtle',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px]',
                item.className
              )}
            >
              {item.trigger}
              <IconChevronDown className="h-4 w-4 shrink-0 text-content-muted transition-transform duration-200 [&[data-state=open]>svg]:rotate-180" />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>

          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="px-5 pb-5 text-sm leading-relaxed text-content-muted">
              {item.children}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
