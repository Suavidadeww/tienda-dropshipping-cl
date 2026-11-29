import { IconStar } from '@/components/icons';
import { cn } from '@/lib/utils';

interface RatingProps {
  /** Nota média real, entre 0 e 5. */
  value: number;
  /** Quantidade REAL de avaliações. Se for 0, o componente não renderiza nada. */
  count: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: { star: 'h-3.5 w-3.5', text: 'text-xs' },
  md: { star: 'h-4 w-4', text: 'text-sm' },
  lg: { star: 'h-5 w-5', text: 'text-sm' },
} as const;

/**
 * Avaliação SOMENTE LEITURA, sempre a partir de dados reais.
 *
 * Regra do projeto: nunca exibir nota sem quantidade de avaliações atrás.
 * Por isso, se `count <= 0` ou `value` estiver fora de [0, 5], o componente
 * retorna `null` — é impossível renderizar uma avaliação inventada.
 *
 * O preenchimento parcial usa uma máscara de largura, então 4,3 mostra 4 estrelas
 * cheias e 30% da quinta.
 */
export function Rating({ value, count, size = 'md', className }: RatingProps) {
  if (!Number.isFinite(value) || value < 0 || value > 5 || !Number.isFinite(count) || count <= 0) {
    return null;
  }

  const percent = (value / 5) * 100;
  const sizes = sizeMap[size];

  return (
    <div
      className={cn('inline-flex flex-wrap items-center gap-2', className)}
      role="img"
      aria-label={`Calificación promedio ${value.toFixed(1)} de 5, basada en ${count} evaluaciones`}
    >
      <span className="relative inline-flex" aria-hidden="true">
        {/* Camada de fundo: estrelas vazias */}
        <span className="flex gap-0.5 text-edge">
          {Array.from({ length: 5 }).map((_, index) => (
            <IconStar key={index} className={cn(sizes.star, 'fill-current')} strokeWidth={1.5} />
          ))}
        </span>

        {/* Camada preenchida, recortada pela nota média */}
        <span
          className="absolute inset-0 flex gap-0.5 overflow-hidden text-content"
          style={{ width: `${percent}%` }}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <IconStar key={index} className={cn(sizes.star, 'shrink-0 fill-current')} strokeWidth={1.5} />
          ))}
        </span>
      </span>

      <span className={cn('tabular-nums text-content-muted', sizes.text)}>
        {value.toFixed(1)}
        <span className="sr-only"> de 5</span>
        <span aria-hidden="true"> ({count})</span>
      </span>
    </div>
  );
}
