/* Adaptador Firestore-like mínimo para Supabase + Postgres. Sem service_role no navegador. */
(function () {
  "use strict";

  let channelSeq = 0;

  function mergeDocumentAusente(error) {
    if (!error) return false;
    const message = String(error.message || error.details || error.hint || "");
    return (
      error.code === "PGRST202" ||
      error.code === "42883" ||
      /merge_document[\s\S]*(not find|not exist|does not exist|could not find)|(?:not find|not exist|does not exist|could not find)[\s\S]*merge_document/i.test(
        message,
      )
    );
  }

  function idsDoEvento(payload) {
    if (!payload || typeof payload !== "object") return [];
    return [
      payload.new && payload.new.id,
      payload.old && payload.old.id,
      payload.id,
    ]
      .filter((value) => value != null && value !== "")
      .map(String);
  }

  function eventoAfetaDoc(payload, id) {
    const ids = idsDoEvento(payload);
    return !ids.length || ids.includes(id);
  }

  function eventoAfetaColecao(payload, prefix) {
    const ids = idsDoEvento(payload);
    return !ids.length || ids.some((id) => id.startsWith(prefix));
  }

  function criarSupabaseDb(url, key, tableName) {
    if (
      !window.supabase ||
      typeof window.supabase.createClient !== "function"
    ) {
      throw new Error("Supabase JS não carregou.");
    }

    const client = window.supabase.createClient(url, key);
    const table = tableName || "documents";
    const schema = "public";

    function doc(path) {
      const id = String(path || "");
      const leaf = id.split("/").pop() || id;

      return {
        id: leaf,
        path: id,

        async patch(patchData, removeKeys) {
          const patch = patchData == null ? {} : patchData;
          const keysToRemove = Array.isArray(removeKeys) ? removeKeys : [];
          const { error } = await client.rpc("merge_document", {
            doc_id: id,
            patch,
            remove_keys: keysToRemove,
          });
          if (!error) return;
          if (!mergeDocumentAusente(error)) throw error;

          // Compatibilidade com production antes da migration. Sem RPC, não há atomicidade.
          const { data: row, error: readError } = await client
            .from(table)
            .select("id,data")
            .eq("id", id)
            .maybeSingle();
          if (readError) throw readError;
          const merged = {
            ...((row && row.data) || {}),
            ...patch,
          };
          keysToRemove.forEach((key) => {
            delete merged[key];
          });
          await this.set(merged);
        },

        async set(data) {
          const { error } = await client.from(table).upsert(
            {
              id,
              data: data == null ? {} : data,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "id" },
          );
          if (error) throw error;
        },

        async delete() {
          const { error } = await client.from(table).delete().eq("id", id);
          if (error) throw error;
        },

        onSnapshot(onNext, onError) {
          let active = true;
          let channel = null;
          let requestSeq = 0;
          let refreshTimer = null;
          const emitError = (err) => {
            if (active && typeof onError === "function") onError(err);
          };

          async function refresh() {
            const myRequest = ++requestSeq;
            try {
              const { data: row, error } = await client
                .from(table)
                .select("id,data")
                .eq("id", id)
                .maybeSingle();
              if (error) throw error;
              if (!active || myRequest !== requestSeq) return;

              const value = row && row.data ? row.data : {};
              onNext({
                id: leaf,
                path: id,
                exists: !!row,
                data: () => value,
                get value() {
                  return value;
                },
              });
            } catch (err) {
              if (active && myRequest === requestSeq) emitError(err);
            }
          }

          function scheduleRefresh(payload) {
            if (!eventoAfetaDoc(payload, id)) return;
            if (refreshTimer) clearTimeout(refreshTimer);
            refreshTimer = setTimeout(() => {
              refreshTimer = null;
              refresh();
            }, 40);
          }

          refresh();
          channel = client
            .channel(
              "documents-doc-" +
                ++channelSeq +
                "-" +
                id.replace(/[^a-zA-Z0-9_-]/g, "_"),
            )
            .on(
              "postgres_changes",
              { event: "*", schema, table },
              scheduleRefresh,
            )
            .subscribe();

          return function unsubscribe() {
            active = false;
            requestSeq++;
            if (refreshTimer) clearTimeout(refreshTimer);
            refreshTimer = null;
            if (channel) client.removeChannel(channel);
            channel = null;
          };
        },
      };
    }

    function collection(name) {
      const prefix = String(name || "").replace(/\/$/, "") + "/";

      return {
        onSnapshot(onNext, onError) {
          let active = true;
          let channel = null;
          let requestSeq = 0;
          let refreshTimer = null;
          const emitError = (err) => {
            if (active && typeof onError === "function") onError(err);
          };

          async function refresh() {
            const myRequest = ++requestSeq;
            try {
              const { data: rows, error } = await client
                .from(table)
                .select("id,data")
                .like("id", prefix + "%");
              if (error) throw error;
              if (!active || myRequest !== requestSeq) return;

              const docs = (rows || []).map((row) => {
                const id = String(row.id || "");
                const value = row.data || {};
                return {
                  id: id.split("/").pop() || id,
                  path: id,
                  exists: true,
                  data: () => value,
                };
              });

              onNext({ docs, size: docs.length, empty: docs.length === 0 });
            } catch (err) {
              if (active && myRequest === requestSeq) emitError(err);
            }
          }

          function scheduleRefresh(payload) {
            if (!eventoAfetaColecao(payload, prefix)) return;
            if (refreshTimer) clearTimeout(refreshTimer);
            refreshTimer = setTimeout(() => {
              refreshTimer = null;
              refresh();
            }, 40);
          }

          refresh();
          channel = client
            .channel(
              "documents-collection-" +
                ++channelSeq +
                "-" +
                prefix.replace(/[^a-zA-Z0-9_-]/g, "_"),
            )
            .on(
              "postgres_changes",
              { event: "*", schema, table },
              scheduleRefresh,
            )
            .subscribe();

          return function unsubscribe() {
            active = false;
            requestSeq++;
            if (refreshTimer) clearTimeout(refreshTimer);
            refreshTimer = null;
            if (channel) client.removeChannel(channel);
            channel = null;
          };
        },
      };
    }

    return {
      __supabase: client,
      __supabaseTable: table,
      doc,
      collection,
    };
  }

  window.criarSupabaseDb = criarSupabaseDb;
})();
