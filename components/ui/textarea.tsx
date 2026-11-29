"use client";

import { useId, type TextareaHTMLAttributes, type ReactNode } from 'react';

import { fieldControlClass, fieldErrorClass, FieldWrapper } from '@/components/ui/field';
import { cn } from '@/lib/utils';

interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
}

export function Textarea({
  label,
  hint,
  error,
  className,
  id,
  required,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <FieldWrapper id={textareaId} label={label} hint={hint} error={error} required={required}>
      <textarea
        id={textareaId}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={
          [error ? `${textareaId}-error` : null, hint ? `${textareaId}-hint` : null]
            .filter(Boolean)
            .join(' ') || undefined
        }
        className={cn(
          fieldControlClass,
          'min-h-[7.5rem] resize-y py-3 leading-relaxed',
          error && fieldErrorClass,
          className
        )}
        {...props}
      />
    </FieldWrapper>
  );
}
