-- Café Admin - esquema inicial para Supabase
-- Ejecutar en SQL Editor. La autenticación mock debe reemplazarse por Supabase Auth.

create extension if not exists "pgcrypto";

create type public.app_role as enum ('owner', 'admin', 'barista', 'manager');
create type public.payment_method as enum ('cash', 'card');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.app_role not null default 'barista',
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric(10, 2) not null check (price >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.sales (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  product_id uuid not null references public.products(id),
  product_name text not null,
  quantity integer not null check (quantity > 0),
  payment_method public.payment_method not null,
  total numeric(10, 2) not null check (total >= 0),
  created_at timestamptz not null default now()
);

create table public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  quantity numeric(12, 3) not null default 0 check (quantity >= 0),
  unit text not null,
  minimum numeric(12, 3) not null default 0 check (minimum >= 0),
  updated_at timestamptz not null default now()
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  expense_date date not null default current_date,
  concept text not null,
  category text not null,
  amount numeric(10, 2) not null check (amount > 0),
  user_id uuid not null references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.cash_cuts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  initial_cash numeric(10, 2) not null,
  cash_sales numeric(10, 2) not null,
  card_sales numeric(10, 2) not null,
  expected_cash numeric(10, 2) not null,
  actual_cash numeric(10, 2) not null,
  difference numeric(10, 2) not null,
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table public.activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  action text not null,
  detail text not null default '',
  created_at timestamptz not null default now()
);

create index sales_created_at_idx on public.sales(created_at desc);
create index expenses_date_idx on public.expenses(expense_date desc);
create index activity_created_at_idx on public.activity_log(created_at desc);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.sales enable row level security;
alter table public.inventory_items enable row level security;
alter table public.expenses enable row level security;
alter table public.cash_cuts enable row level security;
alter table public.activity_log enable row level security;

-- Políticas mínimas para empezar. Antes de producción, mover la comprobación de
-- roles a funciones security definer y restringir cada operación por rol.
create policy "authenticated users read profiles"
  on public.profiles for select to authenticated using (true);
create policy "authenticated users read products"
  on public.products for select to authenticated using (true);
create policy "authenticated users read sales"
  on public.sales for select to authenticated using (true);
create policy "authenticated users create sales"
  on public.sales for insert to authenticated with check (auth.uid() = user_id);
create policy "authenticated users read inventory"
  on public.inventory_items for select to authenticated using (true);
create policy "authenticated users read expenses"
  on public.expenses for select to authenticated using (true);
create policy "authenticated users read cash cuts"
  on public.cash_cuts for select to authenticated using (true);
create policy "authenticated users read activity"
  on public.activity_log for select to authenticated using (true);
