/* Adaptador Firestore-like mínimo para Supabase + Postgres. Sem service_role no navegador. */
(function () {
  'use strict';

  let channelSeq = 0;

  function criarSupabaseDb(url, key, tableName) {
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      throw new Error('Supabase JS não carregou.');
    }

    const client = window.supabase.createClient(url, key);
    const table = tableName || 'documents';
    const schema = 'public';

    function doc(path) {
      const id = String(path || '');
      const leaf = id.split('/').pop() || id;

      return {
        id: leaf,
        path: id,

        async set(data) {
          const { error } = await client.from(table).upsert({
            id,
            data: data == null ? {} : data,
            updated_at: new Date().toISOString()
          }, { onConflict: 'id' });
          if (error) throw error;
        },

        async delete() {
          const { error } = await client.from(table).delete().eq('id', id);
          if (error) throw error;
        },

        onSnapshot(onNext, onError) {
          let active = true;
          let channel = null;
          const emitError = err => { if (active && typeof onError === 'function') onError(err); };

          async function refresh() {
            try {
              const { data: row, error } = await client
                .from(table)
                .select('id,data')
                .eq('id', id)
                .maybeSingle();
              if (error) throw error;
              if (!active) return;

              const value = row && row.data ? row.data : {};
              onNext({
                id: leaf,
                path: id,
                exists: !!row,
                data: () => value,
                get value() { return value; }
              });
            } catch (err) { emitError(err); }
          }

          refresh();
          channel = client
            .channel('documents-doc-' + (++channelSeq) + '-' + id.replace(/[^a-zA-Z0-9_-]/g, '_'))
            .on('postgres_changes', { event: '*', schema, table }, refresh)
            .subscribe();

          return function unsubscribe() {
            active = false;
            if (channel) client.removeChannel(channel);
            channel = null;
          };
        }
      };
    }

    function collection(name) {
      const prefix = String(name || '').replace(/\/$/, '') + '/';

      return {
        onSnapshot(onNext, onError) {
          let active = true;
          let channel = null;
          const emitError = err => { if (active && typeof onError === 'function') onError(err); };

          async function refresh() {
            try {
              const { data: rows, error } = await client
                .from(table)
                .select('id,data')
                .like('id', prefix + '%');
              if (error) throw error;
              if (!active) return;

              const docs = (rows || []).map(row => {
                const id = String(row.id || '');
                const value = row.data || {};
                return {
                  id: id.split('/').pop() || id,
                  path: id,
                  exists: true,
                  data: () => value
                };
              });

              onNext({ docs, size: docs.length, empty: docs.length === 0 });
            } catch (err) { emitError(err); }
          }

          refresh();
          channel = client
            .channel('documents-collection-' + (++channelSeq) + '-' + prefix.replace(/[^a-zA-Z0-9_-]/g, '_'))
            .on('postgres_changes', { event: '*', schema, table }, refresh)
            .subscribe();

          return function unsubscribe() {
            active = false;
            if (channel) client.removeChannel(channel);
            channel = null;
          };
        }
      };
    }

    return {
      __supabase: client,
      __supabaseTable: table,
      doc,
      collection
    };
  }

  window.criarSupabaseDb = criarSupabaseDb;
})();
