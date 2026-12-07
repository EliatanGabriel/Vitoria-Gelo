/* Opcional. Vazio = localStorage. Preencha com URL + chave pública/anon/publishable. NUNCA service_role/secret. */
window.SUPABASE_URL = window.SUPABASE_URL || '';
window.SUPABASE_ANON_KEY = window.SUPABASE_ANON_KEY || window.SUPABASE_PUBLISHABLE_KEY || '';
window.SUPABASE_ADMIN_EMAIL = window.SUPABASE_ADMIN_EMAIL || '';
/* Chave pública pode ficar no cliente somente com RLS correto. */
