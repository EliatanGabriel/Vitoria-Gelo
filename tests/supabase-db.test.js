"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

function carregarAdaptador(client) {
  global.window = { supabase: { createClient: () => client } };
  const modulePath = require.resolve("../js/supabase-db.js");
  delete require.cache[modulePath];
  require(modulePath);
  return global.window.criarSupabaseDb(
    "https://example.supabase.co",
    "public-key",
  );
}

function queryFake(maybeSingle, extras = {}) {
  const query = {
    select() {
      return query;
    },
    eq() {
      return query;
    },
    like() {
      return query;
    },
    maybeSingle,
    ...extras,
  };
  return query;
}

test("doc.patch uses atomic merge_document RPC with patch and remove_keys", async () => {
  let received;
  const db = carregarAdaptador({
    rpc: async (name, args) => {
      received = { name, args };
      return { error: null };
    },
  });
  await db.doc("config/site").patch({ marca: "Nova" }, ["tema", "senhaHash"]);
  assert.deepEqual(received, {
    name: "merge_document",
    args: {
      doc_id: "config/site",
      patch: { marca: "Nova" },
      remove_keys: ["tema", "senhaHash"],
    },
  });
});

test("doc.patch falls back to read-merge-set when merge_document is not installed", async () => {
  let upserted;
  let upsertOptions;
  const query = queryFake(async () => ({
    data: { id: "config/site", data: { a: 1, b: 2 } },
    error: null,
  }));
  query.upsert = async (payload, options) => {
    upserted = payload;
    upsertOptions = options;
    return { error: null };
  };
  const client = {
    rpc: async () => ({
      error: {
        code: "PGRST202",
        message: "Could not find the function public.merge_document",
      },
    }),
    from() {
      return query;
    },
  };
  const db = carregarAdaptador(client);
  await db.doc("config/site").patch({ a: 3 }, ["b"]);
  assert.deepEqual(upserted.data, { a: 3 });
  assert.equal(upserted.id, "config/site");
  assert.deepEqual(upsertOptions, { onConflict: "id" });
});

test("doc snapshots discard stale responses (latest request wins)", async (t) => {
  const responders = [];
  let channel;
  const client = {
    from() {
      return queryFake(
        () => new Promise((resolve) => responders.push(resolve)),
      );
    },
    channel() {
      channel = {
        on(_event, _options, callback) {
          this.callback = callback;
          return this;
        },
        subscribe() {
          return this;
        },
      };
      return channel;
    },
    removeChannel() {},
  };
  const db = carregarAdaptador(client);
  const snapshots = [];
  const unsubscribe = db
    .doc("config/site")
    .onSnapshot((snapshot) => snapshots.push(snapshot.data()));
  t.after(unsubscribe);

  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(responders.length, 1);
  snapshots.length = 0;

  channel.callback({ eventType: "UPDATE", new: { id: "config/site" } });
  await new Promise((resolve) => setTimeout(resolve, 60));
  assert.equal(responders.length, 2);

  responders[1]({ data: { id: "config/site", data: { version: 3 } } });
  await new Promise((resolve) => setImmediate(resolve));
  responders[0]({ data: { id: "config/site", data: { version: 1 } } });
  await new Promise((resolve) => setImmediate(resolve));

  assert.deepEqual(snapshots, [{ version: 3 }]);
});

test("Realtime events unrelated to a document or collection do not trigger re-fetch", async (t) => {
  let fetchCount = 0;
  let channel;
  let query;
  const client = {
    from() {
      query = queryFake(async () => ({ data: [] }));
      query.select = () => query;
      query.like = async () => {
        fetchCount++;
        return { data: [] };
      };
      return query;
    },
    channel() {
      channel = {
        on(_event, _options, callback) {
          this.callback = callback;
          return this;
        },
        subscribe() {
          return this;
        },
      };
      return channel;
    },
    removeChannel() {},
  };
  const db = carregarAdaptador(client);
  const unsubscribe = db.collection("produtos").onSnapshot(() => {});
  t.after(unsubscribe);
  await new Promise((resolve) => setImmediate(resolve));
  const inicial = fetchCount;

  channel.callback({ eventType: "UPDATE", new: { id: "fotos/hero" } });
  await new Promise((resolve) => setTimeout(resolve, 60));
  assert.equal(fetchCount, inicial);

  channel.callback({ eventType: "UPDATE", new: { id: "produtos/p1" } });
  await new Promise((resolve) => setTimeout(resolve, 60));
  assert.equal(fetchCount, inicial + 1);
});
