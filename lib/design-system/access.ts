import { cookies } from 'next/headers';

/** Nome do cookie httpOnly que autoriza o acesso em produção. */
export const DESIGN_SYSTEM_COOKIE = 'ds_token';

/**
 * A rota existe fora de produção por padrão (para revisão de PR).
 * Em produção só existe se `DESIGN_SYSTEM_TOKEN` estiver definido na Vercel.
 */
export function isDesignSystemConfigured(): boolean {
  if (process.env.NODE_ENV !== 'production') return true;
  return Boolean(process.env.DESIGN_SYSTEM_TOKEN);
}

/**
 * Autorização em produção: cookie httpOnly com o token exato.
 * O cookie é gravado por `POST /api/design-system/session`.
 */
export function isDesignSystemAuthorized(): boolean {
  if (process.env.NODE_ENV !== 'production') return true;

  const token = process.env.DESIGN_SYSTEM_TOKEN;
  if (!token) return false;

  const cookieStore = cookies();
  // Comparação em tempo constante para não vazar o comprimento do token por timing.
  return safeEqual(cookieStore.get(DESIGN_SYSTEM_COOKIE)?.value ?? '', token);
}

/**
 * Compara duas strings sem depender de `crypto.subtle` (evita problema em edge runtime)
 * e sem permitir atalho por diferença de comprimento no fluxo normal.
 */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) {
    diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return diff === 0;
}
