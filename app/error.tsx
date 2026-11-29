'use client';

/**
 * Boundary de erro global. Mensagem em español, sem expor detalhes técnicos.
 * `reset()` re-renderiza o segmento que falhou.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="shell flex flex-col items-center py-24 text-center">
      <p className="eyebrow">Error</p>
      <h1 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
        Algo salió mal
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Ocurrió un error inesperado al cargar esta página. Intenta nuevamente en unos segundos.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex h-11 items-center justify-center rounded-control bg-neon px-6 font-display text-sm font-medium text-ink transition-colors hover:bg-neon-hover"
      >
        Reintentar
      </button>
    </section>
  );
}
