alter table public.certifications
  add column if not exists credential_id text,
  add column if not exists description text,
  add column if not exists skills text[] not null default '{}';
