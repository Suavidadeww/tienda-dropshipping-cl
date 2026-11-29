import type { Metadata } from 'next';

import { BRAND } from '@/config/brand';
import { CategoryCard } from '@/components/category-card';
import { NewsletterForm } from '@/components/newsletter-form';
import { ProductCard } from '@/components/product-card';
import { SectionHeading } from '@/components/section-heading';
import { ButtonLink } from '@/components/ui/button';
import { IconArrowRight, IconCheck } from '@/components/icons';
import { listCategories, listFeaturedProducts } from '@/lib/queries/catalog';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  description: BRAND.description,
};

// Revalida o catálogo a cada 60s: conteúdo atualizado sem perder cache.
export const revalidate = 60;

export default async function HomePage() {
  const [categories, featured] = await Promise.all([
    listCategories(),
    listFeaturedProducts(4),
  ]);

  return (
    <>
      {/* ------------------------------------------------ */}
      {/* HERO — superfície escura, tokens semânticos       */}
      {/* ------------------------------------------------ */}
      <section className="surface-dark bg-base">
        <div className="shell py-20 sm:py-28 lg:py-32">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-content-muted">
            Accesorios · Chile
          </p>

          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-content sm:text-5xl lg:text-6xl">
            Detalles que <span className="text-accent">definen</span> tu estilo
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-content-muted sm:text-lg">
            {BRAND.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/catalogo" variant="primary" size="lg">
              Ver catálogo
              <IconArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/catalogo?categoria=relojes-hombre" variant="outline" size="lg">
              Ver relojes
            </ButtonLink>
          </div>

          {/* Faixa de confiança: só afirmações verdadeiras por construção. */}
          <ul className="mt-12 grid gap-4 border-t border-edge pt-8 sm:grid-cols-3">
            {BRAND.valueProps.map((prop) => (
              <li key={prop.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-content">
                  <IconCheck className="h-3 w-3" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="font-display text-sm font-medium text-content">{prop.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-content-muted">
                    {prop.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ */}
      {/* CATEGORÍAS                                        */}
      {/* ------------------------------------------------ */}
      {categories.length > 0 ? (
        <section id="categorias" className="scroll-mt-24 bg-base py-20 sm:py-24">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Catálogo"
                title="Explora por categoría"
                description="Cinco líneas curadas. Nada de catálogo infinito ni productos que no usarías."
              />
              <ButtonLink href="/catalogo" variant="ghost" size="sm" className="hidden sm:inline-flex">
                Ver todo
                <IconArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
              {categories.map((category, index) => (
                <CategoryCard key={category.id} category={category} index={index} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------ */}
      {/* DESTACADOS — só renderiza se houver produto       */}
      {/* ------------------------------------------------ */}
      {featured.length > 0 ? (
        <section className="bg-subtle py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Selección"
              title="Destacados"
              description="Las piezas que mejor representan el catálogo, elegidas por criterio y no por inventario."
              align="center"
            />

            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} priority />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------ */}
      {/* MANIFIESTO — compromissos verificáveis            */}
      {/* ------------------------------------------------ */}
      <section className="surface-dark bg-base py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Nuestra promesa"
            title="Vender sin trucos es más simple"
            description="Tres compromisos que puedes comprobar en cualquier página de la tienda."
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: 'Precios claros',
                body: 'Todos los precios están en pesos chilenos e incluyen el IVA (19%). No hay sorpresas en el checkout.',
              },
              {
                title: 'Sin letra chica',
                body: 'Si un producto tiene descuento, el precio anterior fue el precio real. No usamos contadores ni urgencias inventadas.',
              },
              {
                title: 'Compra protegida',
                body: 'Pagas en una pasarela certificada. Nunca guardamos los datos de tu tarjeta en nuestros servidores.',
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className={cn(
                  'rounded-card border border-edge bg-subtle p-6',
                  index === 0 && 'border-accent/40'
                )}
              >
                <span className="font-display text-xs text-content-muted">0{index + 1}</span>
                <h3 className="mt-4 font-display text-lg font-medium text-content">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-content-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ */}
      {/* NEWSLETTER                                        */}
      {/* ------------------------------------------------ */}
      <section className="bg-base py-20 sm:py-24">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Novedades</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-content sm:text-3xl">
              Novedades, sin spam
            </h2>
            <p className="mt-3 text-content-muted">
              Te escribimos solo cuando hay novedades reales: nuevos ingresos y cambios de precio.
              Puedes salirte cuando quieras.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-md">
            <NewsletterForm source="home" />
          </div>
        </div>
      </section>
    </>
  );
}
