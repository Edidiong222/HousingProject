create extension if not exists "pgcrypto";

do $$ begin
  create type user_role as enum ('LANDLORD', 'TENANT');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type inquiry_status as enum ('PENDING', 'APPROVED', 'REJECTED');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.users (
  id text primary key,
  email text not null,
  role user_role not null default 'TENANT',
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  landlord_id text not null references public.users(id) on delete cascade,
  title text not null,
  description text not null,
  price numeric not null check (price >= 0),
  location text not null,
  bedrooms int not null default 0 check (bedrooms >= 0),
  bathrooms int not null default 1 check (bathrooms >= 0),
  property_type text not null default 'Apartment',
  pet_friendly boolean not null default false,
  images text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  tenant_id text not null references public.users(id) on delete cascade,
  message text not null,
  status inquiry_status not null default 'PENDING',
  created_at timestamptz not null default now()
);

create index if not exists properties_landlord_id_idx on public.properties(landlord_id);
create index if not exists properties_location_idx on public.properties using gin (to_tsvector('english', location));
create index if not exists properties_price_idx on public.properties(price);
create index if not exists properties_property_type_idx on public.properties(property_type);
create index if not exists inquiries_property_id_idx on public.inquiries(property_id);
create index if not exists inquiries_tenant_id_idx on public.inquiries(tenant_id);

alter table public.users enable row level security;
alter table public.properties enable row level security;
alter table public.inquiries enable row level security;

drop policy if exists "public can read users" on public.users;
drop policy if exists "public can upsert users" on public.users;
drop policy if exists "public can read properties" on public.properties;
drop policy if exists "public can insert properties" on public.properties;
drop policy if exists "public can update properties" on public.properties;
drop policy if exists "public can delete properties" on public.properties;
drop policy if exists "public can read inquiries" on public.inquiries;
drop policy if exists "public can insert inquiries" on public.inquiries;
drop policy if exists "public can update inquiries" on public.inquiries;

create policy "public can read users" on public.users for select using (true);
create policy "public can upsert users" on public.users for all using (true) with check (true);
create policy "public can read properties" on public.properties for select using (true);
create policy "public can insert properties" on public.properties for insert with check (true);
create policy "public can update properties" on public.properties for update using (true) with check (true);
create policy "public can delete properties" on public.properties for delete using (true);
create policy "public can read inquiries" on public.inquiries for select using (true);
create policy "public can insert inquiries" on public.inquiries for insert with check (true);
create policy "public can update inquiries" on public.inquiries for update using (true) with check (true);
