"use client";

import * as SelectPrimitive from '@radix-ui/react-select';
import { useId, type ReactNode } from 'react';

import { IconCheck, IconChevronDown } from '@/components/icons';
import { fieldControlClass, fieldErrorClass, FieldWrapper } from '@/components/ui/field';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  autoComplete?: string;
  className?: string;
}

/** Select nativo substituído pelo primitive do Radix (teclado, leitores de tela, mobile). */
export function Select({
  options,
  value,
  onValueChange,
  label,
  hint,
  error,
  placeholder = 'Selecciona una opción',
  required,
  disabled,
  id,
  name,
  autoComplete,
  className,
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <FieldWrapper id={selectId} label={label} hint={hint} error={error} required={required}>
      <SelectPrimitive.Root
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        required={required}
        name={name}
      >
        <SelectPrimitive.Trigger
          id={selectId}
          autoComplete={autoComplete}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            [error ? `${selectId}-error` : null, hint ? `${selectId}-hint` : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={cn(
            fieldControlClass,
            'flex h-11 items-center justify-between gap-2 text-left',
            error && fieldErrorClass,
            className
          )}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <IconChevronDown className="h-4 w-4 shrink-0 text-content-muted" />
        </SelectPrimitive.Trigger>

        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={6}
            className="z-50 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-control border border-edge bg-base shadow-lift animate-scale-in"
          >
            <SelectPrimitive.Viewport className="max-h-[18rem] p-1">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="relative flex cursor-default select-none items-center rounded-control py-2 pl-8 pr-3 text-sm text-content outline-none transition-colors duration-150 data-[highlighted]:bg-subtle data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
                >
                  <SelectPrimitive.ItemIndicator className="absolute left-2.5 flex items-center justify-center text-content">
                    <IconCheck className="h-4 w-4" />
                  </SelectPrimitive.ItemIndicator>
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </FieldWrapper>
  );
}
