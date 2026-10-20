alter table public.projects
  add column if not exists live_url text;
