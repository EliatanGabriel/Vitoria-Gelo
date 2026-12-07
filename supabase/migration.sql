-- Supabase shared persistence for Vitória Gelo.
-- Run once in Supabase Dashboard > SQL Editor (or as a Supabase migration).

create table if not exists public.documents (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.documents enable row level security;

revoke all on table public.documents from anon, authenticated;

grant select on table public.documents to anon, authenticated;
grant insert, update, delete on table public.documents to authenticated;

drop policy if exists "documents_public_read" on public.documents;
drop policy if exists "documents_admin_insert" on public.documents;
drop policy if exists "documents_admin_update" on public.documents;
drop policy if exists "documents_admin_delete" on public.documents;

create policy "documents_public_read"
on public.documents for select
to anon, authenticated
using (true);

-- Requires an authenticated Supabase user whose app_metadata.role is 'admin'.
-- app_metadata cannot be changed by regular authenticated users.
create policy "documents_admin_insert"
on public.documents for insert
to authenticated
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "documents_admin_update"
on public.documents for update
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "documents_admin_delete"
on public.documents for delete
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Realtime. On Supabase this publication normally already exists.
alter table public.documents replica identity full;
alter publication supabase_realtime add table public.documents;

-- Local-password hash is only for the non-Supabase fallback, not Supabase Auth.
update public.documents
set data = data - 'senhaHash'
where id = 'config/site'
  and data ? 'senhaHash';
