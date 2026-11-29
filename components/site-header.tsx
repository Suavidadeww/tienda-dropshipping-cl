import Link from 'next/link';

import { BRAND } from '@/config/brand';

import { MobileNav } from './mobile-nav';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-light bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/80">
      <div className="shell flex h-16 items-center justify-between gap-4">
        {/* Marca — nome vem de config/brand.ts */}
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-ink"
          aria-label={`${BRAND.name} — inicio`}
        >
          {BRAND.name}
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
          {BRAND.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink/70 transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Sinal de confiança discreto: moeda e IVA incluso */}
          <span className="hidden text-xs text-muted sm:block">CLP · IVA incluido</span>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
