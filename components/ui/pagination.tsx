"use client";

import { IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight } from '@/components/icons';
import { cn } from '@/lib/utils';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Páginas visíveis de cada lado da atual. Padrão: 1. */
  siblingCount?: number;
  className?: string;
}

interface PageNode {
  type: 'page' | 'ellipsis';
  value?: number;
  key: string;
}

/**
 * Monta a sequência com reticências: 1 … 4 [5] 6 … 20.
 * Nunca gera mais que `siblingCount * 2 + 5` nós.
 */
function buildRange(page: number, totalPages: number, siblingCount: number): PageNode[] {
  const nodes: PageNode[] = [];
  const start = Math.max(2, page - siblingCount);
  const end = Math.min(totalPages - 1, page + siblingCount);

  nodes.push({ type: 'page', value: 1, key: 'page-1' });

  if (start > 2) nodes.push({ type: 'ellipsis', key: 'ellipsis-start' });

  for (let value = start; value <= end; value += 1) {
    nodes.push({ type: 'page', value, key: `page-${value}` });
  }

  if (end < totalPages - 1) nodes.push({ type: 'ellipsis', key: 'ellipsis-end' });

  if (totalPages > 1) {
    nodes.push({ type: 'page', value: totalPages, key: `page-${totalPages}` });
  }

  return nodes;
}

const controlClass =
  'inline-flex h-9 min-w-9 items-center justify-center rounded-control px-2 font-display text-xs font-medium tabular-nums transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40';

export function Pagination({
  page,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const nodes = buildRange(page, totalPages, siblingCount);

  return (
    <nav
      aria-label="Paginación"
      className={cn('flex flex-wrap items-center justify-center gap-1', className)}
    >
      <button
        type="button"
        onClick={() => onPageChange(1)}
        disabled={page <= 1}
        aria-label="Primera página"
        className={cn(controlClass, 'text-content-muted hover:bg-subtle hover:text-content')}
      >
        <IconChevronsLeft className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        aria-label="Página anterior"
        className={cn(controlClass, 'text-content-muted hover:bg-subtle hover:text-content')}
      >
        <IconChevronLeft className="h-4 w-4" />
      </button>

      {nodes.map((node) => {
        if (node.type === 'ellipsis') {
          return (
            <span
              key={node.key}
              aria-hidden="true"
              className="px-1 text-content-muted"
            >
              …
            </span>
          );
        }

        const isActive = node.value === page;

        return (
          <button
            key={node.key}
            type="button"
            onClick={() => node.value && onPageChange(node.value)}
            aria-current={isActive ? 'page' : undefined}
            aria-label={`Página ${node.value}`}
            className={cn(
              controlClass,
              isActive
                ? 'bg-inverse text-inverse-content'
                : 'text-content-muted hover:bg-subtle hover:text-content'
            )}
          >
            {node.value}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Página siguiente"
        className={cn(controlClass, 'text-content-muted hover:bg-subtle hover:text-content')}
      >
        <IconChevronRight className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => onPageChange(totalPages)}
        disabled={page >= totalPages}
        aria-label="Última página"
        className={cn(controlClass, 'text-content-muted hover:bg-subtle hover:text-content')}
      >
        <IconChevronsRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
