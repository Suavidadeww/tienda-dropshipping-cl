import { discountPercent, formatCLP, hasRealDiscount } from '@/lib/format';
import { cn } from '@/lib/utils';

interface PriceTagProps {
  /** Preço atual em CLP (inteiro, IVA incluso). */
  price: number;
  /** Preço "antes". Só renderiza se for ESTRITAMENTE maior que `price`. */
  compareAtPrice?: number | null;
  size?: 'sm' | 'md' | 'lg';
  /** Esconde o selo de % mantendo o preço anterior riscado. */
  hideBadge?: boolean;
  className?: string;
}

/**
 * Preço em CLP sem decimais.
 *
 * Regra de negócio: o preço anterior e o selo de desconto SÓ aparecem quando
 * `compareAtPrice > price`. Um desconto inventado é impossível de renderizar
 * aqui — e o banco também impede (constraint `products_compare_at_gt_price`).
 */
export function PriceTag({
  price,
  compareAtPrice = null,
  size = 'md',
  hideBadge = false,
  className,
}: PriceTagProps) {
  const hasDiscount = hasRealDiscount(price, compareAtPrice);
  const percent = discountPercent(price, compareAtPrice);

  const currentSize = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-base';
  const compareSize = size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-1', className)}>
      <span className={cn('font-display font-semibold tabular-nums text-content', currentSize)}>
        {formatCLP(price)}
      </span>

      {hasDiscount && compareAtPrice ? (
        <>
          <span className={cn('text-content-muted line-through tabular-nums', compareSize)}>
            {formatCLP(compareAtPrice)}
          </span>
          {percent > 0 && !hideBadge ? (
            <span className="rounded-pill bg-accent px-2 py-0.5 font-display text-[11px] font-semibold tabular-nums text-accent-content">
              -{percent}%
            </span>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/** Alias mantido por compatibilidade com os cards da Parte 1. */
export const Price = PriceTag;
