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

revoke all on function private.handle_new_user() from public, anon, authenticated;
grant execute on function private.handle_new_user() to supabase_auth_admin;

drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (
    id = (select auth.uid())
    and (
      track is null
      or track in ('hsc', 'ssc', 'bcs', 'medical')
    )
  );

drop policy if exists topics_insert on public.topics;
drop policy if exists topics_update on public.topics;
drop policy if exists topics_delete on public.topics;
drop policy if exists topics_seed_write on public.topics;

revoke all on table public.topics from anon, authenticated;
grant select on table public.topics to anon, authenticated;
grant all on table public.topics to service_role;
