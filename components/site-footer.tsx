import Link from 'next/link';

import { BRAND } from '@/config/brand';
import { IconInstagram, IconMail } from '@/components/icons';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-light bg-paper">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <p className="font-display text-lg font-semibold text-ink">{BRAND.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {BRAND.tagline}. Precios en pesos chilenos con IVA (19%) incluido.
            </p>
            <ul className="mt-6 space-y-2">
              {BRAND.valueProps.map((prop) => (
                <li key={prop.title} className="text-xs text-muted">
                  {prop.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Navegação */}
          <nav aria-label="Enlaces del sitio">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-muted">Tienda</p>
            <ul className="mt-4 space-y-3">
              {BRAND.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-ink transition-colors hover:text-muted">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/catalogo" className="text-sm text-ink transition-colors hover:text-muted">
                  Todo el catálogo
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <p className="font-display text-xs uppercase tracking-[0.2em] text-muted">Contacto</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-muted"
                >
                  <IconMail className="h-4 w-4" />
                  {BRAND.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-muted"
                >
                  <IconInstagram className="h-4 w-4" />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line-light pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {year} {BRAND.legalName}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted">{BRAND.country} · Precios con IVA incluido</p>
        </div>
      </div>
    </footer>
  );
}
