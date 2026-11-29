'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { BRAND } from '@/config/brand';

import { IconClose, IconMenu } from './icons';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Fecha o menu ao navegar.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Trava o scroll do body enquanto o menu está aberto.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label="Abrir menú"
        className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-line-light text-ink md:hidden"
      >
        <IconMenu />
      </button>

      {open ? (
        <div id="mobile-nav" className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop clicável */}
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full bg-ink/50"
          />

          {/* Painel */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-paper p-6 shadow-lift"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-semibold text-ink">{BRAND.name}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-line-light text-ink"
              >
                <IconClose />
              </button>
            </div>

            <nav aria-label="Navegación móvil" className="mt-10 flex flex-col divide-y divide-line-light">
              {BRAND.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-4 font-display text-base font-medium text-ink transition-colors hover:text-muted"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={`mailto:${BRAND.contact.email}`}
                className="py-4 font-display text-base font-medium text-ink transition-colors hover:text-muted"
              >
                Contacto
              </a>
            </nav>

            <p className="mt-auto pt-8 text-xs leading-relaxed text-muted">
              Precios en pesos chilenos con IVA (19%) incluido.
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
