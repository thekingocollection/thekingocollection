-- TKC Phase 1: multi-channel order intake foundation
-- Adds source attribution and external order identity without changing existing checkout behavior.

alter table public.orders
  add column if not exists order_source text not null default 'website',
  add column if not exists external_order_id text,
  add column if not exists source_order_status text not null default '',
  add column if not exists source_synced_at timestamptz;

alter table public.orders
  drop constraint if exists orders_order_source_check;

alter table public.orders
  add constraint orders_order_source_check
  check (order_source in ('website', 'meesho', 'flipkart', 'whatsapp', 'instagram', 'manual'));

-- Prevent the same platform order from being imported more than once.
create unique index if not exists orders_source_external_order_uidx
  on public.orders (order_source, external_order_id)
  where external_order_id is not null;

create index if not exists orders_source_created_at_idx
  on public.orders (order_source, created_at desc);

comment on column public.orders.order_source is
  'Origin channel for this order: website, meesho, flipkart, whatsapp, instagram, or manual.';
comment on column public.orders.external_order_id is
  'Original order identifier supplied by the external sales channel; unique within that channel.';
comment on column public.orders.source_order_status is
  'Latest order status as reported by the originating channel.';
comment on column public.orders.source_synced_at is
  'Timestamp when this order was last imported or reconciled from its originating channel.';
