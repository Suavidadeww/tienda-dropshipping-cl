import { NextResponse } from 'next/server';

import { rateLimit } from '@/lib/rate-limit';
import { createSupabaseServiceClient } from '@/lib/supabase/service';
import { newsletterSchema } from '@/lib/validation/newsletter';

export const runtime = 'nodejs';

/**
 * POST /api/newsletter
 *
 * Fluxo: rate limit → validação Zod no servidor → upsert via service role.
 * A tabela newsletter_subscribers não tem policy de escrita para anônimos,
 * então a gravação só acontece por aqui (service role ignora RLS).
 */
export async function POST(request: Request) {
  // 1) Rate limit por IP — 5 tentativas por minuto.
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const allowed = rateLimit(`newsletter:${ip}`, { max: 5, windowMs: 60_000 });

  if (!allowed) {
    return NextResponse.json(
      { ok: false, error: 'Demasiados intentos. Espera un momento e inténtalo de nuevo.' },
      { status: 429 }
    );
  }

  // 2) Parse defensivo do corpo.
  const body: unknown = await request.json().catch(() => null);

  // 3) Validação Zod no servidor — nunca confiar no cliente.
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Ingresa un correo electrónico válido.' },
      { status: 400 }
    );
  }

  // 4) Persistência. Upsert idempotente: duplicado não gera erro.
  const supabase = createSupabaseServiceClient();
  const { error } = await supabase
    .from('newsletter_subscribers')
    .upsert(
      {
        email: parsed.data.email.toLowerCase(),
        source: parsed.data.source ?? 'site',
        status: 'subscribed',
        consent_at: new Date().toISOString(),
      },
      { onConflict: 'email' }
    );

  if (error) {
    return NextResponse.json(
      { ok: false, error: 'No pudimos guardar tu correo. Inténtalo más tarde.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
