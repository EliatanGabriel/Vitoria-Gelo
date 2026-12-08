
-- Supabase shared persistence for Vitória Gelo.

create table if not exists public.documents (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.documents enable row level security;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'documents_id_nonempty') then
    alter table public.documents add constraint documents_id_nonempty check (id <> '');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'documents_data_object') then
    alter table public.documents add constraint documents_data_object check (jsonb_typeof(data) = 'object');
  end if;
end $$;

revoke all on table public.documents from anon, authenticated;

grant select on table public.documents to anon, authenticated;
grant insert, update, delete on table public.documents to authenticated;

drop policy if exists "documents_public_read" on public.documents;
drop policy if exists "documents_admin_insert" on public.documents;
drop policy if exists "documents_admin_update" on public.documents;
drop policy if exists "documents_admin_delete" on public.documents;

-- Leitura pública apenas dos dados necessários ao site.
create policy "documents_public_read"
on public.documents
for select
to anon, authenticated
using (
  id = 'config/site'
  OR id LIKE 'produtos/%'
  OR id LIKE 'fotos/%'
  OR (
    (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
);

-- Apenas administradores podem inserir.
create policy "documents_admin_insert"
on public.documents for insert
to authenticated
with check (
  (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

-- Apenas administradores podem atualizar.
create policy "documents_admin_update"
on public.documents for update
to authenticated
using (
  (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
)
with check (
  (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

-- Apenas administradores podem excluir.
create policy "documents_admin_delete"
on public.documents for delete
to authenticated
using (
  (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

-- Configuração do Realtime (idempotente).
alter table public.documents replica identity full;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'documents'
  ) then
    execute 'alter publication supabase_realtime add table public.documents';
  end if;
end $$;

-- Remove hash de senha local dos dados armazenados.
update public.documents
set data = data - 'senhaHash'
where id = 'config/site'
  and data ? 'senhaHash';

-- Atualização atômica de campos de documentos. `||` combina o patch sem
-- sobrescrever campos não incluídos; `remove_keys` permite remover chaves.
create or replace function public.merge_document(
  doc_id text,
  patch jsonb,
  remove_keys text[] default '{}'::text[]
)
returns void
language sql
security invoker
set search_path = public
as $$
  insert into public.documents (id, data, updated_at)
  values (doc_id, coalesce(patch, '{}'::jsonb), now())
  on conflict (id) do update
  set
    data = (coalesce(public.documents.data, '{}'::jsonb) || excluded.data) - remove_keys,
    updated_at = now();
$$;

revoke all on function public.merge_document(text, jsonb, text[]) from public;
grant execute on function public.merge_document(text, jsonb, text[]) to authenticated;

-- ===== Supabase Storage para imagens =====
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'fotos',
  'fotos',
  true,
  524288,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "fotos_public_read" on storage.objects;
drop policy if exists "fotos_admin_insert" on storage.objects;
drop policy if exists "fotos_admin_update" on storage.objects;
drop policy if exists "fotos_admin_delete" on storage.objects;

create policy "fotos_public_read"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'fotos');

create policy "fotos_admin_insert"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'fotos'
  and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

create policy "fotos_admin_update"
on storage.objects for update
to authenticated
using (
  bucket_id = 'fotos'
  and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
)
with check (
  bucket_id = 'fotos'
  and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

create policy "fotos_admin_delete"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'fotos'
  and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);
