import { createClient } from '@supabase/supabase-js';

import { getServerEnv } from '@/lib/env';

/**
 * Cliente com SERVICE ROLE — ignora RLS.
 * USO RESTRITO: apenas em Route Handlers / Server Actions, nunca em componente.
 * Necessário para gravar em tabelas que não têm policy de escrita anônima
 * (ex.: newsletter_subscribers).
 */
export function createSupabaseServiceClient() {
  const env = getServerEnv();

  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
