/**
 * Formatação de valores para o mercado chileno.
 * CLP não tem casas decimais — por isso os preços são armazenados como inteiros.
 */
const clpFormatter = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('es-CL', {
  dateStyle: 'long',
  timeZone: 'America/Santiago',
});

/** $24.990 — sem decimais, separador de milhar no padrão chileno. */
export function formatCLP(value: number): string {
  if (!Number.isFinite(value)) return '$0';
  return clpFormatter.format(value);
}

/** "12 de mayo de 2025" — fuso America/Santiago. */
export function formatDateCL(value: string | Date): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '';
  return dateFormatter.format(date);
}

/**
 * Só existe desconto se o preço "antes" for ESTRITAMENTE maior que o atual.
 * Usado para não exibir "antes" quando não há desconto real.
 */
export function hasRealDiscount(price: number, compareAtPrice: number | null | undefined): boolean {
  return typeof compareAtPrice === 'number' && Number.isFinite(compareAtPrice) && compareAtPrice > price;
}

/** Percentual inteiro de desconto, ou 0 quando não há desconto real. */
export function discountPercent(price: number, compareAtPrice: number | null | undefined): number {
  if (!hasRealDiscount(price, compareAtPrice) || !compareAtPrice) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
