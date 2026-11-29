# CHANGELOG

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versão segue SemVer.

## [0.1.0] — PARTE 1

### Adicionado
- Configuração do projeto: Next.js 14, TypeScript strict, Tailwind, ESLint.
- `config/brand.ts` como fonte única da marca (nome, contato, value props, categorias).
- Design system: paleta preto/branco/neon, tipografia Space Grotesk + Inter via `next/font`.
- Componentes de UI: Button/ButtonLink, Badge, Price, SectionHeading, EmptyState, ícones SVG.
- Layout raiz com `lang="es-CL"`, metadata, Open Graph, header sticky e footer.
- Home com hero, faixa de confiança, grade de categorias, destacados e manifesto.
- Rota `/catalogo` com filtro por categoria, skeleton de carregamento e estado vazio.
- Newsletter com React Hook Form + Zod no cliente e validação + rate limit no servidor.
- `app/error.tsx`, `app/not-found.tsx`, `app/robots.ts`, `app/sitemap.ts`.
- Infra: validação de env com Zod, formatadores CLP/data, cliente Supabase (browser, servidor, público, service role).
- Schema completo `0001_init.sql` com RLS em 10 tabelas, triggers de `updated_at` e bucket de Storage.
- `seed.sql` com as 5 categorias iniciais.
- README, PROGRESS.md e CHANGELOG.md.

### Decisões
- `stock_status` sem `low_stock` (evita escassez inventada por construção).
- Preços em CLP inteiro; constraint de banco impede "antes" sem desconto real.
- Sem `middleware.ts` nesta parte (sem rotas autenticadas; entra na PARTE 4).
