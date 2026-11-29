create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.chapters (id) on delete cascade,
  slug text not null unique,
  title_bn text not null,
  body_md text not null default '',
  sort_order integer not null check (sort_order > 0),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  unique (chapter_id, sort_order),
  check (char_length(slug) between 1 and 80)
);

create index if not exists topics_chapter_id_idx on public.topics (chapter_id, sort_order);
create index if not exists topics_published_chapter_idx
  on public.topics (chapter_id, sort_order)
  where published;

alter table public.topics enable row level security;

revoke all on table public.topics from anon, authenticated;
grant select on table public.topics to anon, authenticated;
grant all on table public.topics to service_role;

drop policy if exists topics_select on public.topics;
create policy topics_select
  on public.topics
  for select
  to anon, authenticated
  using (published or (select public.is_admin()));
