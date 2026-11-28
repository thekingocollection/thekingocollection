-- THE KINGO COLLECTION production database schema
create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  category text not null,
  description text not null default '',
  image_url text not null default '',
  price numeric(10,2) not null check (price >= 0),
  active boolean not null default true,
  stock integer not null default 0 check (stock >= 0),
  personalization boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  address text not null,
  pincode text not null,
  city text not null default '',
  state text not null default '',
  customer_note text not null default '',
  items jsonb not null,
  total_amount numeric(10,2) not null check (total_amount >= 0),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  order_status text not null default 'payment_pending' check (order_status in ('payment_pending','confirmed','preparing','ready_to_ship','shipped','delivered','cancelled')),
  razorpay_order_id text unique,
  razorpay_payment_id text,
  tracking_courier text,
  tracking_number text,
  tracking_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists orders_phone_idx on public.orders(phone);
create index if not exists products_active_category_idx on public.products(active, category);

alter table public.products enable row level security;
alter table public.orders enable row level security;
drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products" on public.products for select using (active = true);
-- Orders are intentionally inaccessible to anonymous clients. Server routes use the service role key.
-- Never expose SUPABASE_SERVICE_ROLE_KEY in browser code.
