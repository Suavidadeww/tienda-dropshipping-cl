import Link from 'next/link';

import { IconChevronRight } from '@/components/icons';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  /** Sem `href` o item é a página atual e recebe `aria-current="page"`. */
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  label?: string;
  className?: string;
}

/** Navegação estrutural. O último item é sempre a página atual. */
export function Breadcrumb({
  items,
  label = 'Miga de pan',
  className,
}: BreadcrumbProps) {
  return (
    <nav aria-label={label} className={cn('text-xs', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 ? (
                <IconChevronRight
                  aria-hidden="true"
                  className="h-3 w-3 text-content-muted"
                />
              ) : null}

              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="text-content-muted transition-colors duration-150 hover:text-content"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="font-medium text-content"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
