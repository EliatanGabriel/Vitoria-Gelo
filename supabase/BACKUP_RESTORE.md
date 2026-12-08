# Backup e restauração

Não execute testes destrutivos ou restaurações em produção. Use um projeto Supabase de teste ou um banco local em branco. Confirme retenção, PITR e permissões no plano/projeto Supabase. **Nenhum backup real foi criado nem testado para este projeto.**

## Conteúdo

Backup precisa incluir, conforme aplicável:

- **Postgres:** `public.documents`, migration/schema, `auth.users`, `auth.identities`, permissões `app_metadata`, RLS policies, funções, publication Realtime, configuração de Auth e secrets (em cofre, não no repositório). `documents` contém configuração, produtos, categorias, links, tema, textos, mensagens, horários e referências de fotos.
- **Supabase Storage:** bytes do bucket `fotos`, incluindo nomes/objetos e metadados/MIME; bucket `fotos`, policies e cache. `pg_dump` **não** copia bytes de objetos.
- **Compatibilidade:** backups de banco e Storage devem ser tomados de forma consistente; aplicação deve ficar em modo somente leitura durante backup/restauração se houver escritas.
- **Repo:** `supabase/migration.sql`, `js/supabase-config.js` (sem secrets; URL/publishable key podem ser públicas somente com RLS), e backups de conteúdo não armazenado em `documents`.
- Fotos legadas em base64 dentro de `documents.data`, se a migration ainda não tiver sido executada, já fazem parte do dump do banco; após migrar, os bytes precisam do backup de Storage.

## Backup lógico de `documents`

Ajuste `DB_URL`, nunca cole a URL com senha em logs ou no Git. `PG*` também pode ser usado.

```bash
# Somente tabela pública do app; não inclui auth nem Storage.
pg_dump "$DB_URL" \
  --format=custom \
  --no-owner \
  --no-privileges \
  --table=public.documents \
  --file="documents-$(date -u +%Y%m%dT%H%M%SZ).dump"

# Backup completo de schema + dados públicos/app; Auth e Storage tratados separadamente.
pg_dump "$DB_URL" \
  --format=custom \
  --no-owner \
  --file="database-$(date -u +%Y%m%dT%H%M%SZ).dump"
```

Para backup só dos dados após aplicar a schema separadamente:

```bash
pg_dump "$DB_URL" --format=custom --no-owner --no-privileges \
  --table=public.documents --file="documents-data.dump"
# Ao restaurar, use --data-only se a schema já estiver no banco em branco.
```

## Backup de Storage

Use as ferramentas oficiais/credenciais temporárias com acesso mínimo, ou `supabase storage` quando disponível. A regra invariável é copiar **todos** os objetos de `fotos`, não apenas registros `documents`. Guarde `bucket_id`, `name`, MIME, `cacheControl`, metadados e bytes. Preserve nomes para que URLs públicas `.../storage/v1/object/public/fotos/<name>` continuem funcionando. Nunca inclua `service_role` no browser nem em `js/supabase-config.js`.

Exemplo com `rclone`, apenas se um remote Supabase Storage S3 compatível já estiver configurado:

```bash
rclone copy supabase-fotos:fotos backups/fotos --checksum
```

## Restore em banco de teste em branco

1. Criar projeto Supabase/banco isolado; **não** sobrescrever produção.
2. Aplicar `supabase/migration.sql` em schema em branco.
3. Restaurar backup:

```bash
# Backup só documents, com schema já aplicada.
pg_restore --dbname="$RESTORE_DB_URL" \
  --no-owner --no-privileges --data-only \
  documents-data.dump

# Backup completo em schema em branco.
pg_restore --dbname="$RESTORE_DB_URL" \
  --no-owner --no-privileges \
  database.dump
```

Cuidado com `--clean`: em banco de teste pode limpar objetos; em produção não use. Se restaurar `documents` sobre schema em branco, restaure só dados. Se restaurar backup completo, não reaplicar tabelas/policies de forma incompatível.

4. Restaurar bytes no bucket `fotos`, recriar policy `fotos_*`, confirmar `public=true`, `file_size_limit`, `allowed_mime_types`, cache e URLs.
5. Restaurar Auth admin e `app_metadata.role='admin'`, renovar sessão; verificar segredos/chaves publicáveis no ambiente, **sem** commitar `service_role`.
6. Reaplicar `migration.sql` somente se necessário para `drop policy/create policy`, `create or replace`, etc.; verificar `ON CONFLICT`, constraints e dados legados antes.
7. Rodar `supabase test db`, teste RLS, login/logout, leitura pública, escrita admin, produtos, fotos, config, Realtime e abertura das URLs de imagens; comparar `select count(*), max(updated_at)`, documentos e checksums de objetos.
8. Só depois restaurar em produção com rollback plan, aplicação brevemente em somente leitura e registro de auditoria.

## RPO/RTO

Definir retenção, frequência, destino externo criptografado, teste periódico, RPO/RTO e responsável. Testar restauração, não apenas existência de arquivos. Backups no mesmo projeto/snapshot não protegem contra erro administrativo ou perda total.
