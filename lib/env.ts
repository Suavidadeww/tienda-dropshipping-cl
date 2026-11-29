import { z } from 'zod';

/**
 * Validação centralizada das variáveis de ambiente.
 * Falha cedo e com mensagem legível — melhor do que um erro críptico no build.
 *
 * `NEXT_PUBLIC_*` são inlinadas no bundle do browser.
 * `SUPABASE_SERVICE_ROLE_KEY` só pode ser lida em código de servidor.
 */
const optionalUrl = z.union([z.string().url(), z.literal('')]);

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: optionalUrl.default(''),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
});

const serverEnvSchema = publicEnvSchema.extend({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),
});

export type PublicEnv = z.infer<typeof publicEnvSchema> & { siteUrl: string };
export type ServerEnv = z.infer<typeof serverEnvSchema> & { siteUrl: string };

function describe(error: z.ZodError): string {
  return error.issues
    .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
    .join(' | ');
}

function normalizeSiteUrl(value: string): string {
  return value.replace(/\/+$/, '');
}

/** Variáveis públicas — seguro de importar em componentes de cliente. */
export function getPublicEnv(): PublicEnv {
  const parsed = publicEnvSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? '',
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });

  if (!parsed.success) {
    throw new Error(`[env] Variáveis públicas incompletas: ${describe(parsed.error)}`);
  }

  return { ...parsed.data, siteUrl: normalizeSiteUrl(parsed.data.NEXT_PUBLIC_SITE_URL) };
}

/** Variáveis de servidor — NUNCA importar em componente de cliente. */
export function getServerEnv(): ServerEnv {
  const parsed = serverEnvSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? '',
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  });

  if (!parsed.success) {
    throw new Error(`[env] Variáveis de servidor incompletas: ${describe(parsed.error)}`);
  }

  return { ...parsed.data, siteUrl: normalizeSiteUrl(parsed.data.NEXT_PUBLIC_SITE_URL) };
}
