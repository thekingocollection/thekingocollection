-- Reconciles the affiliate tables/columns used by the current application.
-- Additive only: no existing customer, order, or product rows are modified.
create table if not exists public.affiliates (
 id uuid primary key default gen_random_uuid(),
 user_id uuid unique references auth.users(id) on delete cascade,
 affiliate_code text unique not null,
 full_name text not null,
 email text not null,
 phone text not null,
 upi_id text not null default '',
 commission_rate numeric(5,2) not null default 5 check (commission_rate between 0 and 50),
 status text not null default 'pending' check (status in ('pending','active','rejected','suspended')),
 total_clicks bigint not null default 0,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.affiliate_commissions (
 id uuid primary key default gen_random_uuid(),
 affiliate_id uuid not null references public.affiliates(id),
 order_id uuid not null unique references public.orders(id),
 order_amount numeric(10,2) not null,
 commission_rate numeric(5,2) not null,
 commission_amount numeric(10,2) not null,
 status text not null default 'pending' check (status in ('pending','approved','paid','reversed')),
 payout_reference text not null default '',
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.orders add column if not exists affiliate_id uuid references public.affiliates(id);
alter table public.orders add column if not exists affiliate_code text;
alter table public.orders add column if not exists affiliate_commission_rate numeric(5,2);
alter table public.orders add column if not exists affiliate_commission_amount numeric(10,2);
create index if not exists affiliates_status_idx on public.affiliates(status);
create index if not exists affiliate_commissions_affiliate_idx on public.affiliate_commissions(affiliate_id,status,created_at desc);
alter table public.affiliates enable row level security;
alter table public.affiliate_commissions enable row level security;
