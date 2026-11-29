import { createClient } from '@supabase/supabase-js';

import { getPublicEnv } from '@/lib/env';

let client: ReturnType<typeof createClient> | null = null;

/**
 * Cliente anônimo SEM cookies, para leitura de catálogo público.
 * Não lê cookies de propósito: isso permite que as páginas sejam renderizadas
 * estaticamente / com ISR, protegendo o LCP.
 */
export function getSupabasePublicClient() {
  if (client) return client;

  const { NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY } = getPublicEnv();
  client = createClient(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return client;
}
