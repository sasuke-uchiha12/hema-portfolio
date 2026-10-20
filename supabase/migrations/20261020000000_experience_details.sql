alter table public.experience
  add column if not exists details text[] not null default '{}';
