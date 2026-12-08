# Vitória Gelo

Site e administração da Vitória Gelo. Aplicação estática, sem build obrigatório, com persistência local ou Supabase. Conteúdo público: produtos, categorias, fotos, horários, links, textos, tema, quiz e contato por WhatsApp. Área `#adm` para administração.

## Como rodar localmente

Requer Node.js para testes/lint; para só abrir o site, qualquer servidor HTTP estático.

```bash
python3 -m http.server 8000
# http://127.0.0.1:8000/
```

Alternativa: `npx serve .`. Não abra `index.html` com `file://`, porque CSP/imagens e `fetch` de integrações podem não funcionar. O app renderiza a rota inicial e responde a `hashchange`.

```bash
npm ci
npm test
npm run check
npm run lint
npm run check:secrets
npm run format:check
```

- `npm run check`: sintaxe JS + testes.
- `npm run build`: checks + verificação de secrets.
- `npm run format`: formata HTML/CSS/JS/testes/docs JSON com Prettier.
- `npm run lint`: ESLint.
- `npm run check:secrets`: varredura simples por credenciais conhecidas; não substitui scanner profissional.
- `.gitignore`, `.gitattributes`, `CONTRIBUTING` convenções: commits pequenos; testes; sem secrets.

## Deploy na Vercel

Projeto `framework: null`, `outputDirectory: "."`. Sem build step. `vercel.json` aplica CSP e headers de segurança, e permite Supabase, Google Fonts e CDN pinado. Se adicionar `MONITORING_ENDPOINT`, ajuste `connect-src` na CSP; secrets de monitoramento devem ser server-side.

`js/supabase-config.js` contém somente URL + chave **publishable/anon**. Publishable key pode ficar no cliente **somente se RLS estiver correta**. Nunca colocar `service_role`, `sb_secret_`, senha Supabase, `SUPABASE_SERVICE_ROLE_KEY`, chaves de IA ou secrets de deploy no repositório, browser ou logs. `.env*` está ignorado, exceto `.env.example`.

Em deploys reais, prefira gerar `js/supabase-config.js`, injetar `window.SUPABASE_URL`, `window.SUPABASE_ANON_KEY`, `window.SUPABASE_ADMIN_EMAIL`, `window.MONITORING_ENDPOINT`, ou adicionar build step. `SUPABASE_URL`/`SUPABASE_ANON_KEY` no Vercel não são lidos automaticamente por site estático. `SUPABASE_ADMIN_EMAIL` é opcional e só pré-preenche login.

Sem Supabase, o app usa `window.claude`, se disponível, ou `localStorage`. Nesse modo os dados são locais por navegador, não compartilhados; fotos ficam em base64; admin local legado **não equivale a segurança server-side**. Não use para produção com conteúdo compartilhado.

## Supabase

1. Criar projeto e aplicar `supabase/migration.sql` em projeto Supabase de teste e depois produção. Reaplicar migration após atualizações; conferir dados legados antes de constraints.
2. Aplicar migration `merge_document`, Storage `fotos`, RLS `documents_*`, `fotos_*`, Realtime.
3. Criar admin em Authentication; confirmar e-mail; `app_metadata.role = 'admin'` (não `user_metadata`); renovar sessão; desativar cadastro público. MFA recomendado.
4. Conteúdo `config/site`, `produtos/<id>`, `fotos/<slot>`, `fotos/link-<id>`, `fotos/produto-<id>`; fotos no bucket público `fotos`; legados base64 podem ser migrados em **ADM → Fotos**.
5. RLS test matrix + `supabase/tests/rls.sql`; Realtime `insert/update/delete`; login/logout; renovação de token; role removida. RLS de produção não pode ser assumida apenas pelo frontend.
6. Backup/restore em `supabase/BACKUP_RESTORE.md`, incluindo Postgres + Storage + Auth; teste restauração em projeto em branco.
7. Detalhes em `supabase/README.md`, inclusive scoring/admin e dados legados.

## Arquitetura

```text
index.html
css/styles.css
assets/                 logo e imagens
js/script.js            roteamento, renderização, admin e eventos
js/supabase-db.js       adaptador `documents`, Realtime, patch atômico
js/supabase-config.js   URL + chave publishable
js/utils.js             escaping, URLs, imagens, preço
js/forms.js             máscaras, CNPJ, categorias, horários
js/quiz.js              scoring puro
js/monitoring.js        erros + reporting opcional sanitizado
supabase/               migration, testes, backup
tests/                  Node test runner
```

Renderização insere HTML confiável construído internamente; **todo** dado editável/externo deve passar por `esc`, `urlOk`, `fotoOk`, validação de URL/imagem. URLs `http(s)`, imagens base64 JPEG/PNG/WebP, URLs públicas e assets locais são restritas; `javascript:`, SVG base64 e injeção são rejeitados. Fotos são reduzidas no navegador; Storage é usado quando `store.db.__supabase`. Progressão do quiz, formulários, Realtime e full-document updates têm testes; o `merge_document` permite patch atômico.

## Monitoring e privacidade

`app:error`, `window error`, `unhandledrejection`, route render errors e `window.reportarErro(err, context)`. Eventos sanitizados (e-mail/telefone scrub, query/hash removidos, tamanho limitado) são logados; com `window.MONITORING_ENDPOINT` HTTPS, eventos podem ser enviados por `sendBeacon`/`fetch`. Nunca incluir valores de formulários, senhas, tokens, fotos, mensagens ou dados pessoais. Configurar retenção, RPO/RTO, responsável e teste. Sem endpoint, erros só aparecem no console + toast + renderização segura.

## Conteúdo, legal e operação

- Revisar textos de exemplo, horários, endereço, telefone, Instagram, produtos, preços, fotos `alt`, `frase`, `footer`, rodapé, SEO `description`/`og`, LGPD, termos, privacidade, cookies, consentimento, acessibilidade e contraste.
- `form-parceiro` envia dados ao WhatsApp; não coletar mais que o atendimento precisa; informar finalidade, retenção e responsável. Formulários não armazenam CNPJ/CPF em Supabase no fluxo atual; mensagens WhatsApp são processadas pelo WhatsApp.
- Revisar responsividade, keyboard, `aria`, screen reader, dark/high contrast, browser support, cache, performance, Realtime e multi-admin conflict handling. `merge_document` reduz perda de campos, mas edições concorrentes no mesmo campo/seção podem ainda conflitar sem histórico.
- Backups, rollback, incident response, rate limiting/CAPTCHA, admin audit log, monitoring, status page e verificação de secrets em CI. Não executar testes contra produção.

## Contribuindo

Use `git switch -c feature/...`, testes, checks, commits pequenos. Schema SQL e conteúdo de produção precisam revisão separada. Não reescrever histórico nem expor dados.
