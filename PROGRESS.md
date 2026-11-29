# PROGRESS

## Roadmap de entrega

| Parte | Escopo                                                          | Status |
| ----- | --------------------------------------------------------------- | ------ |
| 1     | Fundação: design system, layout, home, catálogo, base Supabase   | ✔ entregue |
| 2     | Design system: tokens, biblioteca de componentes e `/design-system` | ✔ entregue |
| 3     | Página de produto, busca, carrinho (visitante + logado)          | pendente |
| 4     | Checkout, endereços, pagamento (Webpay/Transbank), pedidos       | pendente |
| 5     | Auth, conta, histórico de pedidos, wishlist                      | pendente |
| 6     | Admin: produtos, pedidos, configurações, e-mails transacionais   | pendente |
| 7     | Performance, SEO, acessibilidade, observabilidade                | pendente |

## PARTE 2 — concluída

### Decisões tomadas

- **Nenhuma cor nova.** Os tokens semânticos são alias para as 8 cores já existentes.
  O único ajuste de valor foi trocar `#737373` por **branco com alpha** em superfícies
  escuras — `#737373` sobre `#0A0A0A` dá 4,43:1 e falha AA. O novo valor dá 10,4:1.
- **Erro sem cor.** A paleta não tem vermelho nem âmbar. O estado de erro usa três
  canais independentes (borda 2px, ícone, peso do texto) + `aria-invalid` + `role="alert"`.
  Isso cumpre WCAG 1.4.1 sem introduzir uma cor de estado.
- **Foco neon com contorno preto.** Anel neon 2px + halo preto 4px garante ≥ 3:1
  em qualquer superfície. Um neon puro sobre branco seria invisível (1,36:1).
- **Breakpoints sobrescritos** para 360/768/1024/1280/1536 conforme especificação.
  A grade do catálogo foi ajustada para `2 → 3 → 4` colunas compensar a mudança.
- **Lucide via wrapper.** `components/icons.tsx` passa a encapsular o Lucide com
  traço 1.5px, preservando a API da Parte 1 — nenhum import quebrou.
- **`/design-system` protegida por cookie httpOnly**, não por query string, para o
  token não aparecer em logs de acesso ou histórico do navegador.
- **Rating não renderiza com `count <= 0`.** É a forma mais forte de garantir que
  nenhuma avaliação inventada chegue à tela.

### Próximos passos (PARTE 3)
- Rota `/producto/[slug]` com galeria, abas (Tabs) e FAQ (Accordion).
- Busca com índice `pg_trgm` e estado de "sem resultados".
- Carrinho: cookie `cart_id` + `carts`/`cart_items`, drawer lateral.
