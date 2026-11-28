-- TKC growth upgrades: product costs, moderated customer reviews
alter table public.products add column if not exists cost_price numeric(10,2) not null default 0 check (cost_price >= 0);
create table if not exists public.reviews (
 id uuid primary key default gen_random_uuid(),
 customer_name text not null,
 rating integer not null check (rating between 1 and 5),
 review_text text not null,
 approved boolean not null default false,
 created_at timestamptz not null default now()
);
create index if not exists reviews_approved_created_idx on public.reviews(approved,created_at desc);
alter table public.reviews enable row level security;
-- Public reads and submissions go through server routes using the service-role key.
-- Do not add anonymous table policies.
