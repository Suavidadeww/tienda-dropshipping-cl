-- ============================================================================
-- 0001_init.sql — Esquema base
-- Executar no SQL Editor do Supabase (Database → SQL) ANTES do primeiro deploy.
--
-- Convenções:
--   • Preços em CLP como INTEGER, sem decimais (o peso chileno não tem centavos).
--   • Todo preço exibido já inclui IVA de 19%.
--   • RLS habilitado em TODAS as tabelas.
--   • Comentários em português (padrão do projeto); dados em espanhol.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Utilitários
-- ----------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- Profiles
-- ----------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  locale text not null default 'es-CL',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_read_own"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

-- UPDATE restrito a colunas seguras: o usuário NÃO pode promover a própria role.
revoke update on table public.profiles from authenticated;
grant update (full_name, phone, locale) on table public.profiles to authenticated;

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Cria o profile automaticamente no signup.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper de admin: security definer para não vazar leitura de profiles.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ----------------------------------------------------------------------------
-- Categorias
-- ----------------------------------------------------------------------------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  description text,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.categories enable row level security;

create policy "categories_read_active"
  on public.categories for select
  to anon, authenticated
  using (is_active = true);

create policy "categories_write_admin"
  on public.categories for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- Produtos
-- ----------------------------------------------------------------------------
create type public.product_stock_status as enum ('in_stock', 'out_of_stock', 'preorder');

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  description text,
  brand text,
  price integer not null check (price >= 0),            -- CLP, IVA incluido, sem decimais
  compare_at_price integer check (compare_at_price is null or compare_at_price > 0),
  currency text not null default 'CLP' check (currency = 'CLP'),
  sku text unique,
  images jsonb not null default '[]'::jsonb,            -- array de caminhos do bucket `products`
  stock_status public.product_stock_status not null default 'in_stock',
  is_active boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Garante no banco o que a UI promete: "antes" só com desconto real.
  constraint products_compare_at_gt_price
    check (compare_at_price is null or compare_at_price > price)
);

alter table public.products enable row level security;

create policy "products_read_active"
  on public.products for select
  to anon, authenticated
  using (is_active = true);

create policy "products_write_admin"
  on public.products for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create index products_category_idx on public.products (category_id);
create index products_active_featured_idx on public.products (is_active, is_featured);

-- ----------------------------------------------------------------------------
-- Carrinho (visitante = cookie + cart_token; usuário logado = user_id)
-- ----------------------------------------------------------------------------
create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  cart_token text not null default gen_random_uuid()::text unique,
  status text not null default 'open' check (status in ('open', 'converted', 'abandoned')),
  currency text not null default 'CLP' check (currency = 'CLP'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.carts enable row level security;

-- Token lido do header customizado enviado pelo cliente do navegador.
create or replace function public.current_cart_token()
returns text
language sql
stable
as $$
  select coalesce(
    current_setting('request.headers', true)::jsonb ->> 'x-cart-token',
    ''
  );
$$;

create policy "carts_select_guest"
  on public.carts for select to anon
  using (cart_token = public.current_cart_token());

create policy "carts_insert_guest"
  on public.carts for insert to anon
  with check (cart_token = public.current_cart_token());

create policy "carts_update_guest"
  on public.carts for update to anon
  using (cart_token = public.current_cart_token())
  with check (cart_token = public.current_cart_token());

create policy "carts_select_user"
  on public.carts for select to authenticated
  using (user_id = auth.uid());

create policy "carts_insert_user"
  on public.carts for insert to authenticated
  with check (user_id = auth.uid());

create policy "carts_update_user"
  on public.carts for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- Itens do carrinho
-- ----------------------------------------------------------------------------
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  quantity integer not null default 1 check (quantity > 0 and quantity <= 99),
  unit_price integer not null,                            -- preço congelado ao adicionar
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (cart_id, product_id)
);

alter table public.cart_items enable row level security;

create policy "cart_items_read"
  on public.cart_items for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.carts c
      where c.id = cart_items.cart_id
        and (
          c.cart_token = public.current_cart_token()
          or (c.user_id is not null and c.user_id = auth.uid())
        )
    )
  );

create policy "cart_items_write"
  on public.cart_items for insert
  to anon, authenticated
  with check (
    exists (
      select 1 from public.carts c
      where c.id = cart_items.cart_id
        and (
          c.cart_token = public.current_cart_token()
          or (c.user_id is not null and c.user_id = auth.uid())
        )
    )
  );

create policy "cart_items_update"
  on public.cart_items for update
  to anon, authenticated
  using (
    exists (
      select 1 from public.carts c
      where c.id = cart_items.cart_id
        and (
          c.cart_token = public.current_cart_token()
          or (c.user_id is not null and c.user_id = auth.uid())
        )
    )
  )
  with check (
    exists (
      select 1 from public.carts c
      where c.id = cart_items.cart_id
        and (
          c.cart_token = public.current_cart_token()
          or (c.user_id is not null and c.user_id = auth.uid())
        )
    )
  );

create policy "cart_items_delete"
  on public.cart_items for delete
  to anon, authenticated
  using (
    exists (
      select 1 from public.carts c
      where c.id = cart_items.cart_id
        and (
          c.cart_token = public.current_cart_token()
          or (c.user_id is not null and c.user_id = auth.uid())
        )
    )
  );

-- ----------------------------------------------------------------------------
-- Endereços
-- ----------------------------------------------------------------------------
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text,
  receiver_name text not null,
  line1 text not null,
  line2 text,
  comuna text not null,
  region text not null,
  postal_code text,
  phone text,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.addresses enable row level security;

create policy "addresses_read_own"
  on public.addresses for select to authenticated
  using (user_id = auth.uid());

create policy "addresses_insert_own"
  on public.addresses for insert to authenticated
  with check (user_id = auth.uid());

create policy "addresses_update_own"
  on public.addresses for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "addresses_delete_own"
  on public.addresses for delete to authenticated
  using (user_id = auth.uid());

create index addresses_user_idx on public.addresses (user_id);

-- ----------------------------------------------------------------------------
-- Pedidos
-- ----------------------------------------------------------------------------
create sequence public.order_number_seq;

create or replace function public.generate_order_number()
returns text
language sql
volatile
as $$
  select 'CL-' || to_char(now(), 'YYYYMMDD') || '-' || lpad(nextval('public.order_number_seq')::text, 6, '0');
$$;

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default public.generate_order_number(),
  user_id uuid references auth.users(id) on delete set null,
  email text not null,
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'authorized', 'paid', 'failed', 'refunded')),
  currency text not null default 'CLP',
  subtotal integer not null default 0,
  discount integer not null default 0,
  shipping integer not null default 0,
  tax integer not null default 0,        -- IVA 19%
  total integer not null default 0,
  shipping_address jsonb,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_total_positive check (total >= 0)
);

alter table public.orders enable row level security;

create policy "orders_read_own"
  on public.orders for select to authenticated
  using (user_id = auth.uid());

create policy "orders_read_admin"
  on public.orders for select to authenticated
  using (public.is_admin());

create index orders_user_idx on public.orders (user_id);
create index orders_status_idx on public.orders (status);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,           -- snapshot: o nome não muda se o produto for editado
  sku text,
  quantity integer not null check (quantity > 0),
  unit_price integer not null,
  total integer not null,
  created_at timestamptz not null default now()
);

alter table public.order_items enable row level security;

create policy "order_items_read_owner"
  on public.order_items for select to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and (o.user_id = auth.uid() or public.is_admin())
    )
  );

create index order_items_order_idx on public.order_items (order_id);

-- ----------------------------------------------------------------------------
-- Newsletter — SEM policy de escrita: apenas service role (route handler)
-- ----------------------------------------------------------------------------
create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  source text,
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;
-- Intencionalmente sem policies: anon e authenticated não leem nem escrevem.

-- ----------------------------------------------------------------------------
-- Configurações do site (frete, manutenção, banners)
-- ----------------------------------------------------------------------------
create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create policy "site_settings_read_public"
  on public.site_settings for select
  to anon, authenticated
  using (is_public = true);

create policy "site_settings_write_admin"
  on public.site_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- Storage — bucket público de imagens de produto
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

create policy "products_images_read"
  on storage.objects for select
  to public
  using (bucket_id = 'products');

create policy "products_images_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'products' and public.is_admin());

create policy "products_images_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'products' and public.is_admin())
  with check (bucket_id = 'products' and public.is_admin());

-- ----------------------------------------------------------------------------
-- Triggers de updated_at
-- ----------------------------------------------------------------------------
create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

create trigger products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

create trigger carts_updated_at
  before update on public.carts
  for each row execute function public.set_updated_at();

create trigger cart_items_updated_at
  before update on public.cart_items
  for each row execute function public.set_updated_at();

create trigger addresses_updated_at
  before update on public.addresses
  for each row execute function public.set_updated_at();

create trigger orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

create trigger newsletter_updated_at
  before update on public.newsletter_subscribers
  for each row execute function public.set_updated_at();

create trigger site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();
