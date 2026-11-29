import Image from 'next/image';

import type { Product } from '@/lib/types';

import { getProductImageUrl } from '@/lib/supabase/storage';
import { cn } from '@/lib/utils';

import { Badge } from './ui/badge';
import { Price } from './ui/price';

const stockLabels: Record<Product['stock_status'], string> = {
  in_stock: 'Disponible',
  out_of_stock: 'Agotado',
  preorder: 'Preventa',
};

interface ProductCardProps {
  product: Product;
  /** `priority` no LCP (primeira dobra) para acelerar o carregamento. */
  priority?: boolean;
}

/**
 * O envelope clicável será adicionado junto com a página de detalhe do produto
 * (PARTE 2). Enquanto isso o card não finge ser um link que não existe.
 */
export function ProductCard({ product, priority = false }: ProductCardProps) {
  const firstImage = product.images[0] ?? null;
  const isUnavailable = product.stock_status === 'out_of_stock';

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-card border border-line-light bg-paper transition-colors duration-200 hover:border-ink',
        isUnavailable && 'opacity-70'
      )}
    >
      {/* Mídia — aspect ratio fixo para CLS = 0 */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-light">
        {firstImage ? (
          <Image
            src={getProductImageUrl(firstImage)}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-[10px] uppercase tracking-[0.25em] text-muted">
              Sin imagen
            </span>
          </div>
        )}

        {/* Badges de estado — só quando o estado é diferente do padrão */}
        {product.stock_status !== 'in_stock' ? (
          <div className="absolute left-3 top-3">
            <Badge variant="dark">{stockLabels[product.stock_status]}</Badge>
          </div>
        ) : null}
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-sm font-medium leading-snug text-ink">
          {product.name}
        </h3>
        {product.brand ? (
          <p className="text-xs uppercase tracking-wider text-muted">{product.brand}</p>
        ) : null}
        <Price
          price={product.price}
          compareAtPrice={product.compare_at_price}
          size="sm"
          className="mt-auto pt-1"
        />
      </div>
    </article>
  );
}
