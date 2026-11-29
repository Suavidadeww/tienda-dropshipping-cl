import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DesignSystemShowcase } from '@/components/design-system/showcase';
import {
  isDesignSystemAuthorized,
  isDesignSystemConfigured,
} from '@/lib/design-system/access';

/**
 * Página de revisão do design system.
 *
 * - `noindex` via metadata E via header `X-Robots-Tag` (next.config.mjs).
 * - Em produção só existe com `DESIGN_SYSTEM_TOKEN` configurado na Vercel
 *   e exige cookie httpOnly obtido em POST /api/design-system/session.
 * - Fora de produção (preview, dev) fica aberta para revisão de PR.
 */
export const metadata: Metadata = {
  title: 'Design System',
  description: 'Biblioteca de componentes interna. Não indexável.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

// `cookies()` torna a rota dinâmica: a autorização é avaliada a cada request.
export const dynamic = 'force-dynamic';

export default function DesignSystemPage() {
  if (!isDesignSystemConfigured() || !isDesignSystemAuthorized()) {
    notFound();
  }

  return (
    <div className="shell py-10 sm:py-14">
      <header className="max-w-3xl">
        <p className="eyebrow">Documentación interna</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-content sm:text-4xl">
          Design System
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-content-muted">
          Preto, branco e neon. Biblioteca única de componentes com todos os estados.
          Regras completas em <code className="rounded bg-subtle px-1.5 py-0.5">docs/DESIGN.md</code>.
        </p>
      </header>

      <DesignSystemShowcase />
    </div>
  );
}
