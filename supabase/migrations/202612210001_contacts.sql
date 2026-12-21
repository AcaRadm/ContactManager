begin;
create table public.contacts (
  id integer generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$')
);
create index contacts_owner_idx on public.contacts(user_id);
alter table public.contacts enable row level security;
revoke all on public.contacts from public, anon, authenticated;
grant select, delete on public.contacts to authenticated;
grant insert (name, email), update (name, email) on public.contacts to authenticated;
create policy own_contacts on public.contacts for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
commit;
