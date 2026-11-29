import { getSupabasePublicClient } from '@/lib/supabase/public';
import type { Category, ProductWithCategory } from '@/lib/types';

/** Categorias ativas, na ordem definida no painel (sort_order). */
export async function listCategories(): Promise<Category[]> {
  const supabase = getSupabasePublicClient();

  const { data, error } = await supabase
    .from('categories')
    .select('id, slug, name, description, image_url, sort_order, is_active')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    throw new Error(`No se pudieron cargar las categorías: ${error.message}`);
  }

  return data ?? [];
}

/** Produtos ativos marcados como destacados (home). */
export async function listFeaturedProducts(limit = 4): Promise<ProductWithCategory[]> {
  const supabase = getSupabasePublicClient();

  const { data, error } = await supabase
    .from('products')
    .select('*, categories(slug, name)')
    .eq('is_active', true)
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(limit)
    .returns<ProductWithCategory[]>();

  if (error) {
    throw new Error(`No se pudieron cargar los productos destacados: ${error.message}`);
  }

  return data ?? [];
}

/** Listagem do catálogo, com filtro opcional por slug de categoria. */
export async function listProducts({
  categorySlug,
  limit = 24,
}: { categorySlug?: string; limit?: number } = {}): Promise<ProductWithCategory[]> {
  const supabase = getSupabasePublicClient();

  let query = supabase
    .from('products')
    .select('*, categories(slug, name)')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (categorySlug) {
    // Filtro no recurso embutido — vira um INNER JOIN no PostgREST.
    query = query.eq('categories.slug', categorySlug);
  }

  const { data, error } = await query.returns<ProductWithCategory[]>();

  if (error) {
    throw new Error(`No se pudieron cargar los productos: ${error.message}`);
  }

  return data ?? [];
}
