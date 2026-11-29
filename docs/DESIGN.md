# DESIGN.md — Sistema de design

Documento vivo. Qualquer mudança de regra passa por este arquivo antes do código.

---

## 1. Filosofia

Três cores. Nenhuma variação fora delas. O verde neon existe para **marcar ação e
confirmação** — não para decorar. Se tudo for neon, nada é neon.

| Princípio | Consequência prática |
| --- | --- |
| Preto, branco e neon | Nenhum gradiente, nenhuma cor de estado, nenhum sombreamento colorido |
| Muito espaço em branco | Seções respiram; densidade só dentro de cards |
| Sombra mínima | `shadow-card` no repouso, `shadow-lift` só no hover |
| Motion curto | 150–250ms, `cubic-bezier(0.22, 1, 0.36, 1)`, nada de bounce |
| Acessibilidade primeiro | Todo estado visível também é anunciado |

---

## 2. Paleta e contraste

As oito cores permitidas. Nenhuma outra pode ser adicionada sem autorização.

| Token | Hex | Uso |
| --- | --- | --- |
| `ink` | `#0A0A0A` | Texto principal claro, fundo escuro |
| `ink-soft` | `#141414` | Hover de fundo escuro |
| `paper` | `#FFFFFF` | Fundo claro |
| `neon` | `#39FF14` | Ação primária, confirmação, foco |
| `neon-hover` | `#2EDB10` | Hover da ação primária |
| `line-light` | `#E5E5E5` | Borda em superfície clara |
| `line-dark` | `#262626` | Borda em superfície escura |
| `muted` | `#737373` | Texto secundário em superfície clara |
| `surface-light` | `#F5F5F5` | Fundo sutil claro |
| `surface-dark` | `#141414` | Fundo sutil escuro |

### Contraste medido (WCAG AA)

| Combinação | Ratio | Veredito |
| --- | --- | --- |
| `#0A0A0A` sobre `#FFFFFF` | 21,0:1 | ✔ AAA |
| `#737373` sobre `#FFFFFF` | 4,74:1 | ✔ AA texto normal |
| `#737373` sobre `#F5F5F5` | 4,35:1 | ⚠ só texto grande (≥ 18,66px) |
| `#737373` sobre `#0A0A0A` | 4,43:1 | ✘ **nunca usar** |
| branco 70% sobre `#0A0A0A` | 10,4:1 | ✔ AA |
| branco 55% sobre `#0A0A0A` | 6,6:1 | ✔ AA |
| `#39FF14` sobre `#0A0A0A` | 15,49:1 | ✔ AAA |
| `#39FF14` sobre `#FFFFFF` | 1,36:1 | ✘ **PROIBIDO como texto** |
| `#0A0A0A` sobre `#39FF14` | 15,49:1 | ✔ AAA |
| `#FFFFFF` sobre `#39FF14` | 1,36:1 | ✘ **nunca usar** |

> O valor 4,43:1 do `#737373` sobre preto é a razão de a superfície escura usar
> **branco com alpha** em vez do cinza. Não é escolha estética — é correção de AA.

### Regra do neon

**Permitido**

- Fundo de botão primário, badge e selo — sempre com texto `#0A0A0A`.
- Texto, ícone, linha e indicador sobre fundo `#0A0A0A`.
- Cor de foco (com contorno preto).
- Indicador de seleção (aba ativa, thumb de switch, estrela preenchida).

**Proibido**

- Texto neon sobre fundo branco ou `#F5F5F5`.
- Texto branco sobre fundo neon.
- Neon como cor de erro.
- Neon em mais de um elemento por bloco visual.

---

## 3. Superfícies

Duas classes trocam todos os tokens semânticos do contexto:

```tsx
<div className="surface-light">…</div>
<div className="surface-dark">…</div>
```

| Token | Claro | Escuro |
| --- | --- | --- |
| `bg-base` | `#FFFFFF` | `#0A0A0A` |
| `text-content` | `#0A0A0A` | `#FFFFFF` |
| `text-content-muted` | `#737373` | branco 70% |
| `bg-subtle` | `#F5F5F5` | `#141414` |
| `border-edge` | `#E5E5E5` | `#262626` |
| `border-edge-strong` | `#0A0A0A` | `#FFFFFF` |
| `bg-inverse` | `#0A0A0A` | `#FFFFFF` |
| `text-inverse-content` | `#FFFFFF` | `#0A0A0A` |

Como ambas as classes definem **todas** as variáveis, uma superfície clara pode
ser aninhada dentro de uma escura e o contexto interno é restaurado.

**Regra:** componentes novos usam sempre os tokens semânticos. As classes
`bg-paper` / `text-ink` ficam restritas ao shell fixo (header, footer, hero).

---

## 4. Tipografia

| Papel | Fonte | Peso | Tamanho / entrelinha |
| --- | --- | --- | --- |
| Display XL | Space Grotesk | 600 | 56 / 60 |
| Display L | Space Grotesk | 600 | 32 / 38 |
| Heading | Space Grotesk | 600 | 20 / 26 |
| Body | Inter | 400 | 16 / 26 |
| Body S | Inter | 400 | 14 / 22 |
| Caption | Inter | 500 | 12 / 18 |
| Eyebrow | Space Grotesk | 500 | 12, caixa alta, tracking 0.2em |

- `tabular-nums` em **todo** número (preço, quantidade, paginação, nota).
- Nunca mais de três níveis hierárquicos por tela.
- `font-display` para títulos e botões; `font-sans` para tudo que é leitura.

---

## 5. Espaçamento

Escala de 4px. Nenhum valor fora dela.

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 88`

| Contexto | Valor |
| --- | --- |
| Gap entre campos | 16px (`gap-4`) |
| Gap entre cards | 12–20px conforme breakpoint |
| Padding de card | 20px (`p-5`) |
| Padding de seção | 80–96px (`py-20` / `py-24`) |
| Padding de hero | 80–128px conforme breakpoint |

---

## 6. Grid de 12 colunas

Container máximo de **1200px** (`max-w-shell`), com gutters responsivos:

| Breakpoint | Gutter lateral | Colunas típicas |
| --- | --- | --- |
| 360–767 | 16px | 2 |
| 768–1023 | 24px | 3 |
| 1024–1279 | 24px | 3–4 |
| 1280–1535 | 32px | 4–5 |
| ≥ 1536 | 32px | 5–6 |

- O grid é de 12 colunas; os layouts usam subconjuntos (2, 3, 4, 5, 6).
- Nenhum elemento cruza a margem do container.
- Imagem de produto sempre em `aspect-[4/5]` — proporção fixa evita CLS.

### Breakpoints

`xs 360 · sm 768 · md 1024 · lg 1280 · xl 1536`

360 é o menor viewport suportado. Abaixo disso não existe layout dedicado —
nenhum elemento pode quebrar.

---

## 7. Raios, bordas e sombras

| Token | Valor | Uso |
| --- | --- | --- |
| `rounded-control` | 12px | Botões, inputs, chips, badges pequenos |
| `rounded-card` | 16px | Cards, modais, drawers |
| `rounded-pill` | 999px | Badges, filtros, paginação |

- Borda padrão: 1px `border-edge`.
- Borda de ênfase: 1px `border-edge-strong` (só em erro e foco).
- `shadow-card` no repouso; `shadow-lift` apenas em hover de card interativo;
  `shadow-overlay` apenas em modal, drawer e toast.

---

## 8. Motion

| Token | Duração | Uso |
| --- | --- | --- |
| `duration-fast` | 150ms | Hover, mudança de cor |
| `duration` (padrão) | 200ms | Acordeão, abas, transição de estado |
| `duration-slow` | 250ms | Entrada de modal, drawer, toast |

- Curva única: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Hover de card: `-translate-y-0.5` + `shadow-lift`. Nada além disso.
- Skeleton: shimmer de 1,6s, loop infinito.
- `prefers-reduced-motion: reduce` desliga **todas** as animações e transições
  (regra global em `globals.css`). Nenhum componente precisa tratar isso à mão.

---

## 9. Foco

```css
:focus-visible {
  outline: 2px solid var(--ds-accent);   /* neon */
  outline-offset: 2px;
  box-shadow: 0 0 0 4px var(--ds-accent-content); /* contorno preto */
}
```

O anel neon com contorno preto atinge ≥ 3:1 em **qualquer** superfície permitida.
Nunca remova o foco com `outline-none` sem substituir por um indicador equivalente.

---

## 10. Estados obrigatórios

Todo componente interativo precisa dos cinco estados abaixo.

| Estado | Como é comunicado |
| --- | --- |
| Default | — |
| Hover | Cor de fundo `bg-subtle` ou `opacity`, 150ms |
| Focus | Anel neon + contorno preto |
| Disabled | `opacity-50` + `cursor-not-allowed` + atributo `disabled` real |
| Loading | Spinner + `aria-busy="true"` + rótulo estável (sem salto de largura) |
| Error | Borda `edge-strong` + ícone + texto em peso; **sem cor** |

### Por que o erro não tem cor

A paleta não possui vermelho nem âmbar. Adicionar uma cor de estado quebraria a
identidade visual. O erro é comunicado por **três canais independentes**:

1. Borda reforçada de 2px (`border-edge-strong` + `ring-2`).
2. Ícone `IconAlertCircle` antes da mensagem.
3. Texto da mensagem em peso médio, não em cinza.

Além disso, `aria-invalid="true"` e `role="alert"` na mensagem garantem que o
erro seja anunciado. Isso atende WCAG 1.4.1 (uso de cor) por construção.

---

## 11. Ícones

- Biblioteca única: **Lucide**, traço **1.5px**, tamanho base **20px**.
- Nenhum componente importa `lucide-react` diretamente. Tudo passa por
  `components/icons.tsx`, que aplica traço e tamanho padrão.
- Todo ícone é decorativo por padrão (`aria-hidden="true"`). O significado vem
  do texto ao lado; se não houver texto, o botão precisa de `aria-label`.

---

## 12. Componentes e quando usar

| Componente | Use para | Não use para |
| --- | --- | --- |
| `Button` | Ações | Links de navegação (use `ButtonLink`) |
| `ButtonLink` | Navegação que parece botão | Ações com efeito colateral |
| `Input` / `Textarea` / `Select` | Coleta de dados | Exibição de dados |
| `Checkbox` | Múltipla escolha independente | Escolha exclusiva (use `RadioGroup`) |
| `RadioGroup` | Escolha exclusiva até ~5 opções | Listas longas (use `Select`) |
| `Switch` | Liga/desliga imediato | Escolha entre opções |
| `Badge` | Estado do produto (Agotado, Preventa) | Ações |
| `Chip` | Filtros e seleções removíveis | Status |
| `Card` | Agrupar conteúdo | Layout de página (use `shell` + grid) |
| `Modal` | Decisão bloqueante | Conteúdo longo (use `Drawer`) |
| `Drawer` | Carrinho, filtros mobile | Confirmação crítica (use `Modal`) |
| `Tabs` | Conteúdo paralelo curto | Navegação entre páginas |
| `Accordion` | FAQ, detalhes colapsáveis | Conteúdo essencial ao scroll |
| `Tooltip` | Dica complementar | Informação essencial |
| `Toast` | Confirmação de ação | Erro de formulário (use estado no campo) |
| `Pagination` | Listagens paginadas | Scrolls infinitos |
| `Rating` | Nota média **com** contagem real | Nota sem avaliações |
| `PriceTag` | Preço com desconto real | Preço sem desconto |
| `QuantityStepper` | Quantidade no carrinho | Quantidade > 99 |
| `Skeleton` | Carregamento | Estado vazio |
| `EmptyState` | Sem dados ainda | Erro |
| `ErrorState` | Falha de carregamento | Vazio |

---

## 13. Anti-padrões

| Nunca | Por quê |
| --- | --- |
| Neon como texto sobre branco | 1,36:1 — ilegível |
| Branco sobre neon | 1,36:1 — ilegível |
| Cor nova para erro/sucesso | Quebra a identidade; use ícone + borda + peso |
| Avaliação sem contagem | É uma avaliação inventada |
| Preço "antes" sem desconto real | É propaganda enganosa |
| Contador regressivo ou "últimas unidades" inventadas | Dado falso |
| Animação acima de 250ms | Agride a percepção de performance |
| `outline-none` sem substituto | Remove a acessibilidade por teclado |
| Ícone clicável sem `aria-label` | Invisível para leitores de tela |
| Número sem `tabular-nums` | Causa jitter ao atualizar |

---

## 14. Página de revisão

`/design-system` exibe todos os componentes e estados.

- **Fora de produção**: aberta (revisão de PR e preview).
- **Em produção**: só existe se `DESIGN_SYSTEM_TOKEN` estiver definido na Vercel.
  O acesso exige um cookie httpOnly emitido por `POST /api/design-system/session`.
  Sem o token configurado, a rota responde **404**.
- Nunca indexável: `metadata.robots = noindex` + header `X-Robots-Tag` + `robots.ts`.
