-- Standalone custom gift request inbox. Existing orders/products remain untouched.
create table if not exists public.custom_gift_requests (
 id uuid primary key default gen_random_uuid(),
 customer_name text not null,
 phone text not null,
 email text not null default '',
 occasion text not null default '',
 gift_type text not null default '',
 budget text not null default '',
 required_by date,
 personalization_details text not null default '',
 reference_image_url text not null default '',
 status text not null default 'new' check (status in ('new','contacted','quoted','confirmed','in_production','completed','cancelled')),
 admin_note text not null default '',
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists custom_gift_requests_created_idx on public.custom_gift_requests(created_at desc);
create index if not exists custom_gift_requests_phone_idx on public.custom_gift_requests(phone);
alter table public.custom_gift_requests enable row level security;
