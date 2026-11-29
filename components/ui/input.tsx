"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from 'react';

import { fieldControlClass, fieldErrorClass, FieldWrapper } from '@/components/ui/field';
import { cn } from '@/lib/utils';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
}

/**
 * Campo de texto com estados: default, hover, focus, disabled, error.
 * `aria-invalid` e `aria-describedby` são conectados automaticamente.
 */
export function Input({
  label,
  hint,
  error,
  leftIcon,
  rightIcon,
  className,
  id,
  required,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <FieldWrapper id={inputId} label={label} hint={hint} error={error} required={required}>
      <div className="relative">
        {leftIcon ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-content-muted"
          >
            {leftIcon}
          </span>
        ) : null}

        <input
          id={inputId}
          required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            [error ? `${inputId}-error` : null, hint ? `${inputId}-hint` : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={cn(
            fieldControlClass,
            'h-11',
            leftIcon && 'pl-11',
            rightIcon && 'pr-11',
            error && fieldErrorClass,
            className
          )}
          {...props}
        />

        {rightIcon ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-content-muted"
          >
            {rightIcon}
          </span>
        ) : null}
      </div>
    </FieldWrapper>
  );
}
