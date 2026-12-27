-- Tabla de publicaciones
create table if not exists posts (
  id uuid default gen_random_uuid() primary key,
  titulo text not null,
  categoria text not null,
  tipo text check (tipo in ('gratis', 'pago', 'suscripcion')) not null,
  precio integer default 0,
  resumen text not null,
  contenido text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Tabla de compras aprobadas por Mercado Pago
create table if not exists compras (
  id uuid default gen_random_uuid() primary key,
  post_id text not null,
  email_comprador text not null,
  mp_payment_id text unique not null,
  monto integer not null,
  estado text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
