import { ButtonLink } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
        No encontramos esta página
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Es posible que el enlace haya cambiado o que la página ya no exista.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/" variant="primary">
          Volver al inicio
        </ButtonLink>
        <ButtonLink href="/catalogo" variant="outline">
          Ver catálogo
        </ButtonLink>
      </div>
    </section>
  );
}
