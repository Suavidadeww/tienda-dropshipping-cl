# CHANGELOG

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versão segue SemVer.

## [0.2.0] — PARTE 2 (Design System)

### Adicionado

**Tokens**

- Tokens semânticos no Tailwind: `base`, `content`, `content-muted`, `content-faint`,
  `subtle`, `edge`, `edge-strong`, `inverse`, `inverse-content`, `accent`,
  `accent-hover`, `accent-content`.
- CSS variables em `globals.css` com as classes `.surface-light` e `.surface-dark`.
- Breakpoints sobrescritos: `xs 360 · sm 768 · md 1024 · lg 1280 · xl 1536`.
- Keyframes e animações: `shimmer`, `fade-in`, `fade-out`, `slide-in-right`,
  `slide-in-bottom`, `scale-in`, `pulse-soft` — todas entre 150ms e 250ms.
- Durações de transição tokenizadas: `fast` 150ms, padrão 200ms, `slow` 250ms.
- Raios `rounded-card` (16px), `rounded-control` (12px) e `rounded-pill`.
- Sombras `card`, `lift` e `overlay`.

**Componentes**

- `Button` / `ButtonLink`: 4 variantes, 4 tamanhos, `loading`, `loadingText`, ícones.
- `Input`, `Textarea`, `Select` (Radix), com rótulo, dica e erro associados por `aria-describedby`.
- `Checkbox`, `RadioGroup`, `Switch` sobre primitives do Radix.
- `Badge` (4 variantes, 2 tamanhos) e `Chip` (selecionável e removível).
- `Card` + `CardHeader` / `CardTitle` / `CardDescription` / `CardContent` / `CardFooter`.
- `Dialog` / `Modal`, `Drawer` (bottom e right), `Tooltip`, `Tabs`, `Accordion`, `Toast`.
- `Skeleton`, `Breadcrumb`, `Pagination` com reticências.
- `Rating` somente leitura, `PriceTag`, `QuantityStepper`, `EmptyState`, `ErrorState`.
- `FieldWrapper` e `fieldControlClass` como base compartilhada dos campos.

**Página e documentação**

- `/design-system` com os 12 grupos de componentes e todos os estados.
- Proteção por token: `lib/design-system/access.ts` + `POST /api/design-system/session`
  emitindo cookie httpOnly restrito a `/design-system`.
- `docs/DESIGN.md` com paleta, contrastes medidos, grid de 12 colunas, breakpoints,
  motion, foco, estados obrigatórios, matriz de uso e anti-padrões.

### Alterado

- `components/icons.tsx` agora encapsula o Lucide com traço 1.5px (API preservada).
- `app/catalogo/page.tsx` e `loading.tsx`: grade `2 → 3 → 4` colunas.
- `components/empty-state.tsx` movido para `components/ui/empty-state.tsx`.
- `next.config.mjs`: header `X-Robots-Tag: noindex, nofollow` em `/design-system`.
- `app/robots.ts`: `/design-system` adicionado ao `disallow`.
- `.env.example`: nova variável opcional `DESIGN_SYSTEM_TOKEN`.
- `package.json`: versão `0.2.0`; dependências Radix UI e `lucide-react`.

### Decisões

- Superfícies escuras usam **branco com alpha** para texto secundário, porque
  `#737373` sobre `#0A0A0A` dá 4,43:1 e falha AA.
- Estado de erro comunicado sem cor, via borda, ícone e peso do texto.
- Foco global: anel neon 2px + contorno preto 4px.
- `Rating` retorna `null` quando `count <= 0`.
