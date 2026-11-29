'use client';

import { createBrowserClient } from '@supabase/ssr';
import { getPublicEnv } from '@/lib/env';

let client: ReturnType<typeof createBrowserClient> | null = null;

/** Cliente Supabase para o browser, com sessão persistida em cookie. */
export function getSupabaseBrowserClient() {
  if (client) return client;

  const { NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY } = getPublicEnv();
  client = createBrowserClient(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY);
  return client;
}
