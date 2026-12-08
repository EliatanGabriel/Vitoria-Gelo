# Contribuindo

1. `npm ci`
2. `git switch -c feature/descricao-curta`
3. Faça alterações pequenas, consistentes e reversíveis.
4. Rode `npm test`, `npm run check`, `npm run lint`, `npm run check:secrets`, `npm run format:check`.
5. Registre o que foi verificado e o que não foi. Não diga “RLS/Supabase/Storage verificado” sem teste real no ambiente correto.
6. Nunca inclua credenciais, dados pessoais, dumps, fotos privadas, logs sensíveis ou `.env`. Revogue segredo exposto; removê-lo do commit atual não apaga histórico.
7. Schema Supabase: teste migration em projeto/banco em branco, inclua testes RLS/Realtime, avalie dados legados, backup/restore e rollback.
8. Commits em Português ou Inglês, por etapa; push após checks. Pull request com screenshots/acessibilidade quando houver UI e nota de migration quando houver SQL.
9. Não alterar testes para esconder regressão; corrigir teste somente quando o teste estiver errado e explicar.
