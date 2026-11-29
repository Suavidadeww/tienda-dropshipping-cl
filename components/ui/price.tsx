import { discountPercent, formatCLP, hasRealDiscount } from '@/lib/format';
import { cn } from '@/lib/utils';

interface PriceProps {
  price: number;
  compareAtPrice?: number | null;
  /** `lg` para destaque de produto, `md` para cards, `sm` para listas compactas. */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Preço em CLP sem decimais.
 * O preço "antes" e o selo de desconto SÓ aparecem quando o desconto é real.
 */
export function Price({ price, compareAtPrice = null, size = 'md', className }: PriceProps) {
  const hasDiscount = hasRealDiscount(price, compareAtPrice);
  const percent = discountPercent(price, compareAtPrice);

  const currentSize = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-base';
  const compareSize = size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-1', className)}>
      <span className={cn('font-display font-semibold tabular-nums text-ink', currentSize)}>
        {formatCLP(price)}
      </span>

      {hasDiscount && compareAtPrice ? (
        <>
          <span className={cn('text-muted line-through tabular-nums', compareSize)}>
            {formatCLP(compareAtPrice)}
          </span>
          {percent > 0 ? (
            <span className="rounded-full bg-neon px-2 py-0.5 font-display text-[11px] font-semibold text-ink tabular-nums">
              -{percent}%
            </span>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
