create table proyectos (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  nombre text not null,
  developer text,
  ciudad text,
  precio_desde numeric,
  m2 numeric,
  contacto_telefono text,
  contacto_email text,
  modelo_url text not null,
  renders_urls text[] not null default '{}',
  planos_urls text[] not null default '{}',
  es_publico boolean not null default false,
  created_at timestamptz not null default now()
);

alter table proyectos enable row level security;

create policy "proyectos are publicly readable"
  on proyectos for select
  using (true);

insert into storage.buckets (id, name, public)
values ('modelos-3d', 'modelos-3d', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('renders', 'renders', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('planos', 'planos', true)
on conflict (id) do nothing;
