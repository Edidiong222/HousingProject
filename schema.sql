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

insert into public.users (id, email, role, full_name, avatar_url)
values
  (
    'demo-landlord',
    'landlord@hearthlane.test',
    'LANDLORD',
    'Mara Elian',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=85'
  )
on conflict (id) do update set
  email = excluded.email,
  role = excluded.role,
  full_name = excluded.full_name,
  avatar_url = excluded.avatar_url;

insert into public.properties (
  id,
  landlord_id,
  title,
  description,
  price,
  location,
  bedrooms,
  bathrooms,
  property_type,
  pet_friendly,
  images
)
values
  (
    '11111111-1111-4111-8111-111111111111',
    'demo-landlord',
    'Atelier Loft with Private Courtyard',
    'A refined loft designed for tenants who want quiet, light, and a landlord relationship built around responsive communication.',
    4200,
    'Brooklyn Heights, New York',
    2,
    2,
    'Loft',
    true,
    array[
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85'
    ]
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    'demo-landlord',
    'Crescent Residence near the Arts District',
    'A polished one-bedroom with strong transit access, calm amenities, and predictable digital lease management.',
    3650,
    'Downtown Los Angeles, California',
    1,
    1,
    'Apartment',
    false,
    array[
      'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85'
    ]
  ),
  (
    '33333333-3333-4333-8333-333333333333',
    'demo-landlord',
    'Willow Townhouse with Garden Suite',
    'A thoughtful townhouse for a settled household, with flexible storage and efficient maintenance coordination.',
    5400,
    'Capitol Hill, Washington DC',
    3,
    2.5,
    'Townhouse',
    true,
    array[
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1400&q=85'
    ]
  )
on conflict (id) do update set
  landlord_id = excluded.landlord_id,
  title = excluded.title,
  description = excluded.description,
  price = excluded.price,
  location = excluded.location,
  bedrooms = excluded.bedrooms,
  bathrooms = excluded.bathrooms,
  property_type = excluded.property_type,
  pet_friendly = excluded.pet_friendly,
  images = excluded.images;
