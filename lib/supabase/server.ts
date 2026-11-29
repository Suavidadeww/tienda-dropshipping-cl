import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

import { getPublicEnv } from '@/lib/env';

/**
 * Cliente Supabase com a sessão do usuário, para Server Components e Route Handlers.
 * Usar quando o dado depende de quem está logado (carrinho, pedidos, conta).
 */
export function createSupabaseServerClient() {
  const { NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY } = getPublicEnv();
  const cookieStore = cookies();

  return createServerClient(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components não podem escrever cookies. Isso é esperado quando a
          // chamada nasce de um componente renderizado; a escrita real acontece no
          // middleware (adicionado na parte de autenticação).
        }
      },
    },
  });
}
