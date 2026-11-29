/**
 * Tipos de domínio espelhando o schema do Supabase (0001_init.sql).
 * Quando o projeto crescer, substituir por `supabase gen types typescript`.
 */
export type ProductStockStatus = 'in_stock' | 'out_of_stock' | 'preorder';

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface Product {
  id: string;
  category_id: string | null;
  slug: string;
  name: string;
  description: string | null;
  brand: string | null;
  /** CLP inteiro, IVA (19%) já incluso. */
  price: number;
  /** Preço "antes". Só é exibido quando > price (desconto real). */
  compare_at_price: number | null;
  currency: 'CLP';
  sku: string | null;
  /** Array de caminhos no bucket `products` do Supabase Storage. */
  images: string[];
  stock_status: ProductStockStatus;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductWithCategory extends Product {
  categories: Pick<Category, 'slug' | 'name'> | null;
}
