"use client";

import * as SwitchPrimitive from '@radix-ui/react-switch';
import { useId, type ReactNode } from 'react';

import { FieldWrapper } from '@/components/ui/field';
import { cn } from '@/lib/utils';

interface SwitchProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  id?: string;
  name?: string;
  className?: string;
}

export function Switch({
  checked,
  onCheckedChange,
  label,
  description,
  error,
  disabled,
  id,
  name,
  className,
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;

  return (
    <FieldWrapper id={switchId} label={undefined} error={error} className={className}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          {label ? (
            <label htmlFor={switchId} className="text-sm font-medium text-content">
              {label}
            </label>
          ) : null}
          {description ? (
            <p id={`${switchId}-description`} className="text-xs text-content-muted">
              {description}
            </p>
          ) : null}
        </div>

        <SwitchPrimitive.Root
          id={switchId}
          name={name}
          checked={checked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={description ? `${switchId}-description` : undefined}
          className={cn(
            'relative mt-0.5 h-6 w-11 shrink-0 rounded-full border border-edge-strong bg-subtle transition-colors duration-200',
            'hover:bg-edge',
            'data-[state=checked]:bg-accent data-[state=checked]:border-accent',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
          )}
        >
          <SwitchPrimitive.Thumb
            className={cn(
              'block h-4 w-4 rounded-full bg-content transition-transform duration-200',
              'translate-x-1 data-[state=checked]:translate-x-6 data-[state=checked]:bg-accent-content'
            )}
          />
        </SwitchPrimitive.Root>
      </div>
    </FieldWrapper>
  );
}
