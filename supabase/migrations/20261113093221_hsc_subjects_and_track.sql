create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  track text not null check (track in ('hsc', 'ssc', 'bcs', 'medical')),
  slug text not null,
  title_bn text not null,
  summary_bn text not null,
  sort_order integer not null check (sort_order > 0),
  ready boolean not null default false,
  unique (track, slug)
);

alter table public.profiles
  add column if not exists track text;

alter table public.profiles
  drop constraint if exists profiles_track_check;

alter table public.profiles
  add constraint profiles_track_check
  check (track is null or track in ('hsc', 'ssc', 'bcs', 'medical'));

alter table public.papers
  add column if not exists subject_id uuid references public.subjects (id);

create index if not exists papers_subject_id_idx on public.papers (subject_id);

alter table public.subjects enable row level security;

drop policy if exists subjects_select on public.subjects;
create policy subjects_select
  on public.subjects
  for select
  to anon, authenticated
  using (true);

revoke all on table public.subjects from anon, authenticated;
grant select on table public.subjects to anon, authenticated;
grant all on table public.subjects to service_role;

insert into public.subjects (track, slug, title_bn, summary_bn, sort_order, ready)
values
  ('hsc', 'bangla', 'বাংলা', 'গদ্য, পদ্য ও ব্যাকরণের প্রশ্নোত্তর।', 1, false),
  ('hsc', 'english', 'ইংরেজি', 'পাঠ ও ব্যাকরণের সমাধান।', 2, false),
  ('hsc', 'math', 'গণিত', 'অধ্যায় ধরে গাণিতিক সমস্যা।', 3, false),
  ('hsc', 'physics', 'পদার্থবিজ্ঞান', 'প্রথম ও দ্বিতীয় পত্রের গাণিতিক সমস্যা।', 4, true),
  ('hsc', 'chemistry', 'রসায়ন', 'প্রথম ও দ্বিতীয় পত্রের হিসাব ও বিক্রিয়া।', 5, false),
  ('hsc', 'biology', 'জীববিজ্ঞান', 'উদ্ভিদবিজ্ঞান ও প্রাণিবিজ্ঞানের প্রশ্ন।', 6, false)
on conflict (track, slug) do update
set
  title_bn = excluded.title_bn,
  summary_bn = excluded.summary_bn,
  sort_order = excluded.sort_order,
  ready = excluded.ready;

update public.papers
set subject_id = public.subjects.id
from public.subjects
where public.subjects.track = 'hsc'
  and public.subjects.slug = 'physics'
  and public.papers.subject_id is null;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  chosen text := new.raw_user_meta_data ->> 'track';
begin
  if chosen is null or chosen not in ('hsc', 'ssc', 'bcs', 'medical') then
    chosen := null;
  end if;

  insert into public.profiles (id, display_name, track)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)),
    chosen
  )
  on conflict (id) do nothing;

  return new;
end;
$$;
