'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { IconCheck, IconMail } from '@/components/icons';
import { newsletterSchema, type NewsletterInput } from '@/lib/validation/newsletter';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'success' | 'error';

interface NewsletterFormProps {
  source?: string;
}

export function NewsletterForm({ source = 'site' }: NewsletterFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '', source },
  });

  async function onSubmit(values: NewsletterInput) {
    setStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        throw new Error(data?.error ?? 'No pudimos procesar tu suscripción.');
      }

      setStatus('success');
      reset({ email: '', source });
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Ocurrió un error. Inténtalo más tarde.'
      );
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-card border border-line-light bg-paper px-6 py-8 text-center"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neon text-ink">
          <IconCheck className="h-5 w-5" />
        </span>
        <p className="font-display text-sm font-medium text-ink">
          ¡Listo! Te avisaremos cuando haya novedades.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Correo electrónico
        </label>

        <div className="relative flex-1">
          <IconMail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="tu@correo.cl"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'newsletter-email-error' : undefined}
            className={cn(
              'h-12 w-full rounded-control border bg-paper pl-11 pr-4 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2',
              errors.email ? 'border-ink' : 'border-line-light'
            )}
            {...register('email')}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 items-center justify-center rounded-control bg-ink px-6 font-display text-sm font-medium text-paper transition-colors hover:bg-ink-soft disabled:opacity-50"
        >
          {isSubmitting ? 'Enviando…' : 'Suscribirme'}
        </button>
      </div>

      {errors.email ? (
        <p id="newsletter-email-error" role="alert" className="mt-2 text-sm text-ink">
          {errors.email.message}
        </p>
      ) : null}

      {status === 'error' ? (
        <p role="alert" className="mt-2 text-sm text-ink">
          {errorMessage}
        </p>
      ) : null}

      <p className="mt-3 text-center text-xs text-muted">
        Sin spam. Puedes cancelar la suscripción cuando quieras.
      </p>
    </form>
  );
}
