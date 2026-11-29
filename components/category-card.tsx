import Link from 'next/link';

import type { Category } from '@/lib/types';

import { IconArrowRight } from './icons';

interface CategoryCardProps {
  category: Category;
  index: number;
}

/**
 * Card tipográfico (sem imagem) — não depende de assets para ficar bonito.
 * O link é real: leva ao catálogo filtrado pela categoria.
 */
export function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <Link
      href={`/catalogo?categoria=${category.slug}`}
      className="group flex min-h-[11rem] flex-col justify-between rounded-card border border-line-light bg-paper p-5 transition-colors duration-200 hover:border-ink"
    >
      <div>
        <span className="font-display text-xs tabular-nums text-muted">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="mt-3 font-display text-base font-medium text-ink">{category.name}</h3>
        {category.description ? (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
            {category.description}
          </p>
        ) : null}
      </div>

      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
        Ver
        <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        <span className="sr-only">{category.name}</span>
      </span>
    </Link>
  );
}
