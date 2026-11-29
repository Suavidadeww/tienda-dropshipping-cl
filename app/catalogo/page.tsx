import type { Metadata } from 'next';
import Link from 'next/link';

import { IconArrowLeft, IconSearch } from '@/components/icons';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { ProductCard } from '@/components/product-card';
import { listCategories, listProducts } from '@/lib/queries/catalog';
import { cn } from '@/lib/utils';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Catálogo',
  description:
    'Relojes, pulseras, billeteras, lentes de sol y mochilas. Precios en pesos chilenos con IVA incluido.',
};

type CatalogoPageProps = {
  searchParams: { categoria?: string };
};

export default async function CatalogoPage({ searchParams }: CatalogoPageProps) {
  const activeSlug =
    typeof searchParams.categoria === 'string' ? searchParams.categoria : undefined;

  const [categories, products] = await Promise.all([
    listCategories(),
    listProducts({ categorySlug: activeSlug }),
  ]);

  const activeCategory = activeSlug
    ? categories.find((category) => category.slug === activeSlug)
    : undefined;

  // Categoria inexistente: estado vazio específico, sem mostrar produtos de outra categoria.
  if (activeSlug && !activeCategory) {
    return (
      <div className="shell py-20">
        <EmptyState
          title="Esta categoría no existe"
          description="El enlace puede estar desactualizado. Revisa el catálogo completo para encontrar lo que buscas."
          action={
            <ButtonLink href="/catalogo" variant="secondary">
              Ver catálogo completo
            </ButtonLink>
          }
        />
      </div>
    );
  }

  return (
    <div className="shell py-14 sm:py-20">
      {/* Cabeçalho */}
      <div className="flex flex-col gap-2">
        {activeCategory ? (
          <>
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 text-sm text-content-muted transition-colors hover:text-content"
            >
              <IconArrowLeft className="h-4 w-4" />
              Catálogo
            </Link>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-content sm:text-4xl">
              {activeCategory.name}
            </h1>
            {activeCategory.description ? (
              <p className="mt-2 max-w-2xl text-content-muted">{activeCategory.description}</p>
            ) : null}
          </>
        ) : (
          <>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-content sm:text-4xl">
              Catálogo
            </h1>
            <p className="mt-2 max-w-2xl text-content-muted">
              Todas las líneas de la tienda, con precios en pesos chilenos e IVA incluido.
            </p>
          </>
        )}
      </div>

      {/* Filtros por categoria */}
      {categories.length > 0 ? (
        <nav aria-label="Filtrar por categoría" className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/catalogo"
            className={cn(
              'rounded-pill border px-4 py-2 font-display text-xs font-medium transition-colors duration-200',
              !activeSlug
                ? 'border-edge-strong bg-inverse text-inverse-content'
                : 'border-edge bg-base text-content hover:border-edge-strong'
            )}
          >
            Todo
          </Link>

          {categories.map((category) => {
            const isActive = activeSlug === category.slug;

            return (
              <Link
                key={category.id}
                href={`/catalogo?categoria=${category.slug}`}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-pill border px-4 py-2 font-display text-xs font-medium transition-colors duration-200',
                  isActive
                    ? 'border-edge-strong bg-inverse text-inverse-content'
                    : 'border-edge bg-base text-content hover:border-edge-strong'
                )}
              >
                {category.name}
              </Link>
            );
          })}
        </nav>
      ) : null}

      {/* Grade / estado vazio */}
      {products.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <EmptyState
            title="Pronto habrá productos aquí"
            description="Estamos preparando esta categoría. Suscríbete al boletín y te avisamos apenas estén disponibles."
            action={<ButtonLink href="/" variant="outline">Volver al inicio</ButtonLink>}
          />
        </div>
      )}
    </div>
  );
}
