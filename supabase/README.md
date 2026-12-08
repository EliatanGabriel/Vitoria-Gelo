# Supabase opcional

Sem `SUPABASE_URL` + chave pública, o app continua usando `window.claude`, se existir, ou `localStorage`, sem precisar de Supabase.

## 1. Criar projeto

Crie um projeto no Supabase. Pegue, em **Project Settings > API**:

- `SUPABASE_URL`: URL do projeto (`https://SEU_PROJETO.supabase.co`);
- `SUPABASE_ANON_KEY` / `SUPABASE_PUBLISHABLE_KEY`: chave pública **anon / publishable**.

**Nunca coloque `service_role` / secret key no navegador, no `js/supabase-config.js`, no Git ou na Vercel pública.**  
A chave pública pode ficar no cliente somente porque **RLS** protege os dados.

## 2. Rodar a migration

No **SQL Editor**, rode `supabase/migration.sql`, ou adicione como migration no projeto Supabase.

Cria `public.documents`:

```sql
id text primary key
data jsonb
updated_at timestamptz
```

Documentos usados pelo app:

- `config/site` → `data` = `cfg`, incluindo `endereco`, `mapaUrl`, `sobre`, `links`, `iniciado`, `tema`, `textos`, `quiz`, `msgs` etc.
- `produtos/<id>` → `data` = produto
- `fotos/<slot>` → `data` = `{ "data": "https://...supabase.co/storage/v1/object/public/fotos/..." }`
- `fotos/link-<id>` → `data` = `{ "data": "https://...supabase.co/storage/v1/object/public/fotos/..." }`

O app usa Realtime `postgres_changes`. A migration adiciona `public.documents` à publication `supabase_realtime`, se ainda não existir, e habilita `replica identity full`.
A verificação em `pg_publication_tables` torna essa parte idempotente.

Com Supabase, uploads novos são reduzidos no navegador e enviados ao bucket público `fotos` (JPEG/PNG/WebP, limite de 512 KiB); `documents` guarda apenas a URL pública. Fotos em base64 legadas ainda podem ser exibidas e são migradas em **ADM → Fotos → Migrar fotos antigas para Storage**. No fallback `localStorage`, imagens reduzidas continuam embutidas.

A migration cria o bucket e policies: leitura pública; insert/update/delete apenas para `app_metadata.role = 'admin'`. Sem Supabase, `fotoOk` também aceita imagens base64 seguras (JPEG/PNG/WebP) e assets locais.

## 3. Criar admin

1. **Authentication > Users**: crie um usuário com e-mail + senha; confirme o e-mail.
2. Desative cadastro público de novos usuários.
3. No usuário admin, defina `app_metadata`:

```json
{ "role": "admin" }
```

Equivalente SQL, executado por `service_role`/SQL Editor, nunca pelo navegador:

```sql
update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb) || jsonb_build_object('role', 'admin')
where email = 'admin@example.com';
```

Faça logout/login ou renove a sessão para o JWT receber `app_metadata.role`.  
O usuário precisa ter `app_metadata.role = 'admin'`; não use `user_metadata`, que o próprio usuário pode alterar.

RLS permite:

- `anon` + `authenticated`: **ler** `config/site`, `produtos/*`, `fotos/*`;
- `authenticated` + `app_metadata.role = 'admin'`: **ler tudo / inserir / alterar / apagar**;
- `anon` não tem `insert`, `update` nem `delete`; `authenticated` sem `app_metadata.role='admin'` também não.

O app também confere `app_metadata.role === 'admin'` no login. Usuários `authenticated` sem esse papel não conseguem salvar.

## 4. Configurar o frontend

Edite `js/supabase-config.js`, sem commitar secrets:

```js
window.SUPABASE_URL = 'https://SEU_PROJETO.supabase.co';
window.SUPABASE_ANON_KEY = 'SUA_CHAVE_PUBLICA_ANON_OR_PUBLISHABLE';
window.SUPABASE_ADMIN_EMAIL = 'admin@example.com'; // opcional, só pré-preenche o formulário
```

Com Vercel + site estático, não há build step automático que converta variáveis de ambiente em JS. É preciso gerar `js/supabase-config.js`, injetar esses `window.*`, ou adicionar um pequeno build step.  
Variáveis `SUPABASE_URL` / `SUPABASE_ANON_KEY` por si só **não são lidas pelo navegador**.

No Supabase, `window.claude`, se existir, só é usado quando Supabase não está configurado. Com Supabase configurado, `store.db` aponta para o adaptador Supabase.

## 5. Login e senha

Em `#adm`, entre com o e-mail + senha **do Supabase Auth**, não com `SENHA_PADRAO_HASH` nem `cfg.senhaHash`.  
**Trocar a senha** usa `supabase.auth.updateUser({ password })`.  
O `senhaHash` legado permanece apenas para o fallback `localStorage` / `window.claude`; no Supabase ele é removido/ignorado.

## 6. Testar antes de produção

Teste explicitamente:

- visitante `anon` consegue ler `config/site`, `produtos/*`, `fotos/*`, mas não inserir/alterar/apagar;
- usuário `authenticated` **sem** `app_metadata.role='admin'` não consegue inserir/alterar/apagar;
- admin consegue salvar `config/site`, `produtos/*`, `fotos/*`;
- `config/site.endereco`, `mapaUrl`, `iniciado`, `senhaHash`, `tema`, `textos`, `quiz` e `msgs` estão corretos;
- valor antigo `Rua Exemplo, 123 – Centro\nCidade – UF` é migrado para `Rua das Acácias, 245 – Jardim Paulista\nSão Paulo – SP`, se presente;
- `config/site.mapaUrl`, se vazio, é preenchido quando o valor antigo de exemplo for migrado; endereço customizado e `mapaUrl` customizado não são sobrescritos;
- Realtime propaga `insert`, `update`, `delete` para outro navegador;
- dados `localStorage` antigos precisam ser reinseridos/exportados manualmente; não há migração automática de `bella-bio-demo-v1` para Supabase.
