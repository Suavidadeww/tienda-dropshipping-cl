"use client";

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { useId, type ReactNode } from 'react';

import { FieldWrapper } from '@/components/ui/field';
import { cn } from '@/lib/utils';

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  label?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  className?: string;
}

export function RadioGroup({
  options,
  value,
  onValueChange,
  label,
  error,
  required,
  disabled,
  name,
  className,
}: RadioGroupProps) {
  const groupId = useId();

  return (
    <FieldWrapper id={groupId} label={label} error={error} required={required} className={className}>
      <RadioGroupPrimitive.Root
        value={value}
        onValueChange={onValueChange}
        required={required}
        disabled={disabled}
        name={name}
        aria-invalid={error ? 'true' : 'false'}
        className="flex flex-col gap-3"
      >
        {options.map((option) => {
          const optionId = `${groupId}-${option.value}`;

          return (
            <div key={option.value} className="flex items-start gap-3">
              <RadioGroupPrimitive.Item
                id={optionId}
                value={option.value}
                disabled={option.disabled}
                className={cn(
                  'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-edge-strong bg-base transition-colors duration-150',
                  'hover:bg-subtle',
                  'disabled:cursor-not-allowed disabled:opacity-50',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
                )}
              >
                <RadioGroupPrimitive.Indicator className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-accent" />
              </RadioGroupPrimitive.Item>

              <div className="flex flex-col gap-0.5">
                <label htmlFor={optionId} className="text-sm font-medium text-content">
                  {option.label}
                </label>
                {option.description ? (
                  <p className="text-xs text-content-muted">{option.description}</p>
                ) : null}
              </div>
            </div>
          );
        })}
      </RadioGroupPrimitive.Root>
    </FieldWrapper>
  );
}
