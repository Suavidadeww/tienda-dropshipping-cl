# PROGRESS

## Roadmap de entrega

| Parte | Escopo                                                          | Status |
| ----- | --------------------------------------------------------------- | ------ |
| 1     | Fundação: design system, layout, home, catálogo, base Supabase   | ✔ entregue |
| 2     | Página de produto, busca, carrinho (visitante + logado)          | pendente |
| 3     | Checkout, endereços, pagamento (Webpay/Transbank), pedidos       | pendente |
| 4     | Auth, conta, histórico de pedidos, wishlist                      | pendente |
| 5     | Admin: produtos, pedidos, configurações, e-mails transacionais   | pendente |
| 6     | Performance, SEO, acessibilidade, observabilidade                | pendente |

## PARTE 1 — concluída

### Decisões tomadas
- Preços armazenados como `INTEGER` em CLP (o peso não tem centavos). Nenhuma conversão de centavos.
- Constraint no banco `compare_at_price > price`: impossível cadastrar "antes" sem desconto real.
- `stock_status` tem apenas 3 valores (`in_stock`, `out_of_stock`, `preorder`). Não existe
  `low_stock` — isso elimina na raiz qualquer "últimas unidades" inventada.
- Leitura de catálogo usa cliente anônimo **sem cookies**, permitindo ISR (`revalidate = 60`)
  e protegendo o LCP.
- `newsletter_subscribers` não tem nenhuma policy de escrita: só o service role grava.
- `middleware.ts` **não** foi incluído nesta parte. Sem rotas autenticadas, ele adicionaria
  uma chamada de rede por request sem benefício. Entra na PARTE 4 (auth).
- Rate limit em memória por instância (tradeoff documentado em `lib/rate-limit.ts`).

### Próximos passos (PARTE 2)
- Rota `/producto/[slug]` com galeria de imagens e envelope clicável no card.
- Busca com índice `pg_trgm` e estado de "sem resultados".
- Carrinho: cookie `cart_id` + `carts`/`cart_items`, já com as policies prontas.
