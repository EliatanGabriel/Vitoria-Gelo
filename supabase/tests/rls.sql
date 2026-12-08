-- Executar com `supabase test db` ou pgTAP contra um projeto Supabase de teste.
-- Nunca executar testes que alteram dados contra produção.
BEGIN;

CREATE EXTENSION IF NOT EXISTS pgtap;
SELECT plan(19);

SET LOCAL ROLE postgres;
INSERT INTO public.documents (id, data) VALUES
  ('config/site', '{"marca":"Teste"}'::jsonb),
  ('produtos/p1', '{"nome":"Produto"}'::jsonb),
  ('fotos/hero', '{"data":"https://example.com/hero.jpg"}'::jsonb),
  ('documento-privado', '{"segredo":true}'::jsonb)
ON CONFLICT (id) DO NOTHING;

SET LOCAL request.jwt.claims = '{}'::json;
SET LOCAL ROLE anon;

SELECT ok((SELECT data FROM public.documents WHERE id = 'config/site') = '{"marca":"Teste"}'::jsonb, 'anon lê config/site');
SELECT ok((SELECT data FROM public.documents WHERE id = 'produtos/p1') = '{"nome":"Produto"}'::jsonb, 'anon lê produtos');
SELECT ok((SELECT data FROM public.documents WHERE id = 'fotos/hero') = '{"data":"https://example.com/hero.jpg"}'::jsonb, 'anon lê fotos');
SELECT ok(NOT EXISTS (SELECT 1 FROM public.documents WHERE id = 'documento-privado'), 'anon não lê documentos privados');
SELECT throws_ok($$INSERT INTO public.documents (id, data) VALUES ('anon-test', '{}'::jsonb)$$, NULL, 'anon não insere');

UPDATE public.documents SET data = '{"alterado":true}'::jsonb WHERE id = 'config/site';
SELECT is((SELECT data FROM public.documents WHERE id = 'config/site'), '{"marca":"Teste"}'::jsonb, 'anon não atualiza');

DELETE FROM public.documents WHERE id = 'config/site';
SELECT ok(EXISTS (SELECT 1 FROM public.documents WHERE id = 'config/site'), 'anon não apaga');

SELECT throws_ok($$SELECT public.merge_document('config/site', '{"x":1}'::jsonb)$$, NULL, 'anon não chama merge_document');

SET LOCAL request.jwt.claims = '{"app_metadata":{"role":"user"}}'::json;
SET LOCAL ROLE authenticated;

SELECT ok(NOT EXISTS (SELECT 1 FROM public.documents WHERE id = 'documento-privado'), 'authenticated sem admin não lê privado');
SELECT throws_ok($$INSERT INTO public.documents (id, data) VALUES ('user-test', '{}'::jsonb)$$, NULL, 'authenticated sem admin não insere');

UPDATE public.documents SET data = '{"alterado":true}'::jsonb WHERE id = 'documento-privado';
SELECT is((SELECT data FROM public.documents WHERE id = 'documento-privado'), '{"segredo":true}'::jsonb, 'authenticated sem admin não atualiza');

DELETE FROM public.documents WHERE id = 'documento-privado';
SELECT ok(EXISTS (SELECT 1 FROM public.documents WHERE id = 'documento-privado'), 'authenticated sem admin não apaga');

SELECT throws_ok($$SELECT public.merge_document('config/site', '{"x":1}'::jsonb)$$, NULL, 'authenticated sem admin não chama merge_document');

SET LOCAL request.jwt.claims = '{"app_metadata":{"role":"admin"}}'::json;
SET LOCAL ROLE authenticated;

SELECT ok((SELECT data FROM public.documents WHERE id = 'documento-privado') = '{"segredo":true}'::jsonb, 'admin lê privado');
SELECT lives_ok($$INSERT INTO public.documents (id, data) VALUES ('admin-test', '{}'::jsonb)$$, 'admin insere');

UPDATE public.documents SET data = '{"ok":true}'::jsonb WHERE id = 'admin-test';
SELECT is((SELECT data FROM public.documents WHERE id = 'admin-test'), '{"ok":true}'::jsonb, 'admin atualiza');

SELECT lives_ok($$SELECT public.merge_document('admin-test', '{"extra":1}'::jsonb)$$, 'admin chama merge_document');
SELECT is((SELECT data FROM public.documents WHERE id = 'admin-test'), '{"ok":true, "extra":1}'::jsonb, 'merge_document preserva campos');
DELETE FROM public.documents WHERE id = 'admin-test';
SELECT ok(NOT EXISTS (SELECT 1 FROM public.documents WHERE id = 'admin-test'), 'admin apaga');

SELECT * FROM finish();
ROLLBACK;
