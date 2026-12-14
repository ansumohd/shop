create table if not exists items (id text primary key, ts bigint not null default 0, data jsonb not null);
create table if not exists sales (id text primary key, ts bigint not null default 0, data jsonb not null);
create table if not exists purchases (id text primary key, ts bigint not null default 0, data jsonb not null);
create index if not exists sales_ts on sales (ts desc);
create index if not exists purchases_ts on purchases (ts desc);

alter table items enable row level security;
alter table sales enable row level security;
alter table purchases enable row level security;

create policy "staff items" on items for all to authenticated using (true) with check (true);
create policy "staff sales" on sales for all to authenticated using (true) with check (true);
create policy "staff purchases" on purchases for all to authenticated using (true) with check (true);

alter publication supabase_realtime add table items, sales, purchases;
