"use client";

import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { useId, type ReactNode } from 'react';

import { IconCheck } from '@/components/icons';
import { FieldWrapper } from '@/components/ui/field';
import { cn } from '@/lib/utils';

interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  className?: string;
}

export function Checkbox({
  checked,
  onCheckedChange,
  label,
  description,
  error,
  required,
  disabled,
  id,
  name,
  className,
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  return (
    <FieldWrapper
      id={checkboxId}
      label={undefined}
      error={error}
      className={className}
    >
      <div className="flex items-start gap-3">
        <CheckboxPrimitive.Root
          id={checkboxId}
          name={name}
          checked={checked}
          onCheckedChange={onCheckedChange}
          required={required}
          disabled={disabled}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={description ? `${checkboxId}-description` : undefined}
          className={cn(
            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border border-edge-strong bg-base transition-colors duration-150',
            'hover:bg-subtle',
            'data-[state=checked]:bg-accent data-[state=checked]:border-accent',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
          )}
        >
          <CheckboxPrimitive.Indicator className="flex items-center justify-center text-accent-content">
            <IconCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>

        <div className="flex flex-col gap-0.5">
          {label ? (
            <label
              htmlFor={checkboxId}
              className="text-sm font-medium text-content"
            >
              {label}
              {required ? (
                <span aria-hidden="true" className="text-content-muted">
                  {' '}
                  *
                </span>
              ) : null}
            </label>
          ) : null}
          {description ? (
            <p id={`${checkboxId}-description`} className="text-xs text-content-muted">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </FieldWrapper>
  );
}
