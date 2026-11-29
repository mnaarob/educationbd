-- HSC Physics library: chapter map, problems, and per-student progress.
-- Run once in the Supabase SQL editor. Safe to run again.

create schema if not exists private;

revoke all on schema private from public, anon, authenticated;
grant usage on schema private to postgres, supabase_auth_admin;

create table if not exists public.papers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_bn text not null,
  subtitle_bn text not null,
  sort_order integer not null unique check (sort_order > 0)
);

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null references public.papers (id) on delete cascade,
  slug text not null,
  number integer not null check (number > 0),
  title_bn text not null,
  summary_bn text not null,
  sort_order integer not null check (sort_order > 0),
  unique (paper_id, slug),
  unique (paper_id, number)
);

create table if not exists public.problems (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.chapters (id) on delete cascade,
  slug text not null unique,
  title_bn text not null,
  reference_label text,
  statement_md text not null default '',
  hint_md text,
  solution_md text not null default '',
  sort_order integer not null default 1 check (sort_order > 0),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (char_length(slug) between 1 and 80),
  check (reference_label is null or char_length(reference_label) <= 80)
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade,
  problem_id uuid not null references public.problems (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, problem_id)
);

create table if not exists public.problem_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  problem_id uuid not null references public.problems (id) on delete cascade,
  solved_at timestamptz,
  last_opened_at timestamptz not null default now(),
  primary key (user_id, problem_id)
);

create index if not exists chapters_paper_id_idx on public.chapters (paper_id, sort_order);
create index if not exists problems_chapter_id_idx on public.problems (chapter_id, sort_order);
create index if not exists problems_published_chapter_idx
  on public.problems (chapter_id, sort_order)
  where published;
create index if not exists bookmarks_problem_id_idx on public.bookmarks (problem_id);
create index if not exists problem_progress_problem_id_idx on public.problem_progress (problem_id);
create index if not exists problem_progress_user_opened_idx
  on public.problem_progress (user_id, last_opened_at desc);

create or replace function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists problems_set_updated_at on public.problems;
create trigger problems_set_updated_at
  before update on public.problems
  for each row
  execute function private.set_updated_at();

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;
grant execute on function private.handle_new_user() to supabase_auth_admin;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function private.handle_new_user();

revoke all on table public.papers from anon, authenticated;
revoke all on table public.chapters from anon, authenticated;
revoke all on table public.problems from anon, authenticated;
revoke all on table public.profiles from anon, authenticated;
revoke all on table public.bookmarks from anon, authenticated;
revoke all on table public.problem_progress from anon, authenticated;

grant select on table public.papers to anon, authenticated;
grant select on table public.chapters to anon, authenticated;
grant select on table public.problems to anon, authenticated;
grant insert, update, delete on table public.problems to authenticated;
grant select, update on table public.profiles to authenticated;
grant select, insert, delete on table public.bookmarks to authenticated;
grant select, insert, update, delete on table public.problem_progress to authenticated;

grant all on table public.papers, public.chapters, public.problems, public.profiles, public.bookmarks, public.problem_progress to service_role;

alter table public.papers enable row level security;
alter table public.chapters enable row level security;
alter table public.problems enable row level security;
alter table public.profiles enable row level security;
alter table public.bookmarks enable row level security;
alter table public.problem_progress enable row level security;

drop policy if exists papers_select on public.papers;
create policy papers_select on public.papers
  for select to anon, authenticated
  using (true);

drop policy if exists chapters_select on public.chapters;
create policy chapters_select on public.chapters
  for select to anon, authenticated
  using (true);

drop policy if exists problems_select on public.problems;
create policy problems_select on public.problems
  for select to anon, authenticated
  using (published or (select public.is_admin()));

drop policy if exists problems_insert on public.problems;
create policy problems_insert on public.problems
  for insert to authenticated
  with check ((select public.is_admin()));

drop policy if exists problems_update on public.problems;
create policy problems_update on public.problems
  for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists problems_delete on public.problems;
create policy problems_delete on public.problems
  for delete to authenticated
  using ((select public.is_admin()));

drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists bookmarks_select on public.bookmarks;
create policy bookmarks_select on public.bookmarks
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists bookmarks_insert on public.bookmarks;
create policy bookmarks_insert on public.bookmarks
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.problems
      where id = problem_id and published
    )
  );

drop policy if exists bookmarks_delete on public.bookmarks;
create policy bookmarks_delete on public.bookmarks
  for delete to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists progress_select on public.problem_progress;
create policy progress_select on public.problem_progress
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists progress_insert on public.problem_progress;
create policy progress_insert on public.problem_progress
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.problems
      where id = problem_id and published
    )
  );

drop policy if exists progress_update on public.problem_progress;
create policy progress_update on public.problem_progress
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.problems
      where id = problem_id and published
    )
  );

drop policy if exists progress_delete on public.problem_progress;
create policy progress_delete on public.problem_progress
  for delete to authenticated
  using (user_id = (select auth.uid()));

with seeded as (
  insert into public.papers (slug, title_bn, subtitle_bn, sort_order)
  values
    (
      'prothom',
      'প্রথম পত্র',
      'বল, গতি, তরঙ্গ ও গ্যাস — অধ্যায় ধরে গাণিতিক সমস্যা।',
      1
    ),
    (
      'ditiyo',
      'দ্বিতীয় পত্র',
      'তাপ, তড়িৎ, আলো ও আধুনিক পদার্থবিজ্ঞান — অধ্যায় ধরে গাণিতিক সমস্যা।',
      2
    )
  on conflict (slug) do update
    set title_bn = excluded.title_bn,
        subtitle_bn = excluded.subtitle_bn,
        sort_order = excluded.sort_order
  returning id, slug
)
insert into public.chapters (paper_id, slug, number, title_bn, summary_bn, sort_order)
select seeded.id, chapter.slug, chapter.number, chapter.title_bn, chapter.summary_bn, chapter.number
from seeded
join (
  values
    ('prothom'::text, 'voutojagat'::text, 1, 'ভৌতজগৎ ও পরিমাপ'::text, 'একক, মাত্রা ও পরিমাপের ত্রুটি নিয়ে হিসাব।'::text),
    ('prothom', 'vector', 2, 'ভেক্টর', 'যোগ, বিয়োগ ও উপাংশ বের করার অঙ্ক।'),
    ('prothom', 'gotibidda', 3, 'গতিবিদ্যা', 'সরলরেখা, প্রাস ও বৃত্তীয় গতির সমস্যা।'),
    ('prothom', 'newton', 4, 'নিউটনীয় বলবিদ্যা', 'বল, ভরবেগ ও ঘর্ষণ নিয়ে হিসাব।'),
    ('prothom', 'kaj-shokti', 5, 'কাজ, শক্তি ও ক্ষমতা', 'কাজ-শক্তি উপপাদ্য ও ক্ষমতার অঙ্ক।'),
    ('prothom', 'mohakorsho', 6, 'মহাকর্ষ ও অভিকর্ষ', 'মহাকর্ষ সূত্র, কক্ষপথ ও অভিকর্ষজ ত্বরণ।'),
    ('prothom', 'gathonik', 7, 'পদার্থের গাঠনিক ধর্ম', 'স্থিতিস্থাপকতা, পৃষ্ঠটান ও সান্দ্রতার হিসাব।'),
    ('prothom', 'porjaybritto', 8, 'পর্যায়বৃত্ত গতি', 'সরল ছন্দিত স্পন্দন ও দোলকের অঙ্ক।'),
    ('prothom', 'torongo', 9, 'তরঙ্গ', 'তরঙ্গবেগ, কম্পাঙ্ক ও শব্দের সমস্যা।'),
    ('prothom', 'adorsho-gas', 10, 'আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব', 'গ্যাস সূত্র ও গড় গতিশক্তির হিসাব।'),
    ('ditiyo', 'tapogotibidda', 1, 'তাপগতিবিদ্যা', 'তাপ, কাজ, ইঞ্জিন ও এনট্রপির অঙ্ক।'),
    ('ditiyo', 'sthir-torit', 2, 'স্থির তড়িৎ', 'কুলম্ব, বিভব ও ধারকের হিসাব।'),
    ('ditiyo', 'chol-torit', 3, 'চল তড়িৎ', 'ওহম, কার্শফ ও হুইটস্টোন ব্রিজের সমস্যা।'),
    ('ditiyo', 'chumbok', 4, 'তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চুম্বকত্ব', 'লোরেন্টজ বল ও চৌম্বক ক্ষেত্রের অঙ্ক।'),
    ('ditiyo', 'abesh', 5, 'তড়িৎচুম্বকীয় আবেশ ও পরবর্তী প্রবাহ', 'ফ্যারাডে, LCR বর্তনী ও ট্রান্সফরমার।'),
    ('ditiyo', 'jyamitik-alok', 6, 'জ্যামিতিক আলোকবিজ্ঞান', 'প্রতিসরণ, প্রিজম ও লেন্সের হিসাব।'),
    ('ditiyo', 'voutik-alok', 7, 'ভৌত আলোকবিজ্ঞান', 'ব্যতিচার, অপবর্তন ও সমবর্তনের অঙ্ক।'),
    ('ditiyo', 'adhunik', 8, 'আধুনিক পদার্থবিজ্ঞান', 'আলোকতড়িৎ, দ্য ব্রগলি ও এক্স-রের সমস্যা।'),
    ('ditiyo', 'poromanu', 9, 'পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান', 'বোর মডেল, তেজস্ক্রিয়তা ও বন্ধন শক্তি।'),
    ('ditiyo', 'semiconductor', 10, 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স', 'ডায়োড, ট্রানজিস্টর ও লজিক গেটের হিসাব।'),
    ('ditiyo', 'jyotirbigyan', 11, 'জ্যোতির্বিজ্ঞান', 'দূরত্বের একক, নক্ষত্র ও হাবলের অঙ্ক।')
) as chapter (paper_slug, slug, number, title_bn, summary_bn)
  on seeded.slug = chapter.paper_slug
on conflict (paper_id, slug) do update
  set number = excluded.number,
      title_bn = excluded.title_bn,
      summary_bn = excluded.summary_bn,
      sort_order = excluded.sort_order;
