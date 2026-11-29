/**
 * Rate limiter em memória (janela fixa por chave).
 *
 * TRADEOFF CONSCIENTE: em serverless cada instância tem seu próprio Map, então o
 * limite é aplicado POR INSTÂNCIA. Isso já bloqueia abuso básico (loops, spam de
 * formulário) e não adiciona latência de rede nem dependência externa.
 * Para limite global e distribuído, migrar para Upstash Redis ou Vercel KV
 * na parte de observabilidade — a assinatura desta função não muda.
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

interface RateLimitOptions {
  /** Máximo de requisições permitidas na janela. */
  max: number;
  /** Duração da janela em milissegundos. */
  windowMs: number;
}

/** Retorna `true` quando a requisição deve ser aceita. */
export function rateLimit(key: string, { max, windowMs }: RateLimitOptions): boolean {
  const now = Date.now();
  const current = buckets.get(key);

  // Janela expirada ou primeira requisição: reinicia o contador.
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (current.count >= max) return false;

  current.count += 1;
  return true;
}

/** Remove buckets expirados para o Map não crescer indefinidamente. */
export function pruneRateLimitBuckets(): void {
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}
