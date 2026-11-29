# {{MARCA}} — Loja online de dropshipping (Chile)

E-commerce mobile-first para o mercado chileno. Catálogo de acessórios, preços em CLP
com IVA (19%) incluso, interface em espanhol chileno.

## Stack

| Camada        | Tecnologia                                    |
| ------------- | --------------------------------------------- |
| Framework     | Next.js 14 (App Router) + React 18            |
| Linguagem     | TypeScript `strict`                           |
| Estilo        | Tailwind CSS 3 (paleta única)                 |
| Backend       | Supabase (Postgres, Auth, Storage, RLS)       |
| Formulários   | React Hook Form + Zod                         |
| Dados cliente | TanStack Query                                |
| Deploy        | Vercel (git push → deploy)                    |

## Setup (sem ambiente local)

1. Crie o projeto na Vercel e conecte o repositório.
2. Crie o projeto no [Supabase](https://supabase.com).
3. Execute `supabase/migrations/0001_init.sql` no SQL Editor do Supabase.
4. Execute `supabase/seed.sql` para criar as 5 categorias iniciais.
5. Em **Vercel → Project Settings → Environment Variables**, adicione:

```
NEXT_PUBLIC_SITE_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
```

6. Faça `git push`. O deploy é automático.

## Regras do projeto

- **Marca**: edite apenas `config/brand.ts`. Nenhum outro arquivo deve conter o nome da loja.
- **Paleta**: preto `#0A0A0A`, branco `#FFFFFF`, neon `#39FF14`. Cinzas apenas funcionais.
- **Contraste**: neon nunca como texto sobre branco. Neon é fundo de botão/badge (texto preto)
  ou texto/ícone/linha sobre preto.
- **Sem dados falsos**: sem avaliações inventadas, contadores, escassez ou prazos não confirmados.
- **Sem localStorage/sessionStorage** para dados de negócio. Tudo no Supabase.
- **Validação Zod no servidor** em toda rota que recebe input. RLS em todas as tabelas.

## Estrutura

```
app/                  Rotas (App Router)
  catalogo/           Listagem com filtro por categoria
  api/newsletter/     Endpoint com rate limit + Zod + upsert
components/           UI compartilhada
config/brand.ts       Fonte única da marca
lib/                  env, formatos, queries, supabase, validação
supabase/             Migrations e seed
```

## Scripts

```bash
npm run typecheck   # tsc --noEmit (TypeScript strict)
npm run lint        # next lint
npm run build       # build de produção (o que roda na Vercel)
```
