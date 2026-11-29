import { getPublicEnv } from '@/lib/env';

/** Monta a URL pública de um objeto do bucket `products`. */
export function getProductImageUrl(path: string): string {
  const { NEXT_PUBLIC_SUPABASE_URL } = getPublicEnv();
  const cleanPath = path.replace(/^\/+/, '');
  return `${NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/products/${cleanPath}`;
}
