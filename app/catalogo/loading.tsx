/**
 * Skeleton da listagem. Mesmas dimensões dos cards reais para CLS = 0.
 */
export default function CatalogoLoading() {
  return (
    <div className="shell py-14 sm:py-20">
      <div className="skeleton h-10 w-48" />
      <div className="skeleton mt-3 h-4 w-72 max-w-full" />

      <div className="mt-8 flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="skeleton h-9 w-28 rounded-pill" />
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index}>
            <div className="skeleton aspect-[4/5] w-full rounded-card" />
            <div className="skeleton mt-3 h-4 w-3/4" />
            <div className="skeleton mt-2 h-5 w-1/2" />
          </div>
        ))}
      </div>

      <span className="sr-only">Cargando catálogo…</span>
    </div>
  );
}
