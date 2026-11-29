-- ============================================================================
-- seed.sql — Categorias iniciais do catálogo chileno.
-- Idempotente: pode ser executado mais de uma vez.
-- NÃO insere produtos fictícios — o catálogo é alimentado pela operação.
-- ============================================================================

insert into public.categories (slug, name, description, sort_order)
values
  (
    'relojes-hombre',
    'Relojes de hombre',
    'Relojes de pulsera y correa de cuero para el uso diario.',
    10
  ),
  (
    'pulseras-cadenas',
    'Pulseras y cadenas',
    'Pulseras, cadenas y dijes en acero inoxidable.',
    20
  ),
  (
    'billeteras-compactas',
    'Billeteras compactas',
    'Billeteras minimalistas para tarjetas y efectivo.',
    30
  ),
  (
    'lentes-sol',
    'Lentes de sol',
    'Lentes de sol con protección UV para el día a día.',
    40
  ),
  (
    'mochilas',
    'Mochilas',
    'Mochilas urbanas para el trabajo y la universidad.',
    50
  )
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order,
  is_active = true;
