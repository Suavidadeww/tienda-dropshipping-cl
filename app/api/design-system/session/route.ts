import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import {
  DESIGN_SYSTEM_COOKIE,
  isDesignSystemConfigured,
} from '@/lib/design-system/access';

export const runtime = 'nodejs';

/**
 * POST /api/design-system/session
 *
 * Troca um token válido por um cookie httpOnly, restrito ao path /design-system
 * e com validade de 8h. Em produção sem `DESIGN_SYSTEM_TOKEN` configurado,
 * a rota responde 404 — a página simplesmente não existe.
 */
export async function POST(request: Request) {
  if (!isDesignSystemConfigured()) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const expected = process.env.DESIGN_SYSTEM_TOKEN;
  if (!expected) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const body = (await request.json().catch(() => null)) as { token?: string } | null;

  if (!body?.token || body.token !== expected) {
    return NextResponse.json(
      { ok: false, error: 'Token inválido.' },
      { status: 401 }
    );
  }

  const cookieStore = cookies();
  cookieStore.set(DESIGN_SYSTEM_COOKIE, expected, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/design-system',
    maxAge: 60 * 60 * 8,
  });

  return NextResponse.json({ ok: true });
}
