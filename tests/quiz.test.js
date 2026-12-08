"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { MAX_PONTOS, pontos, calcular } = require("../js/quiz.js");

const respostasCompletas = {
  estilo: "acido",
  cor: "drink",
  ocasiao: "dia",
  caimento: "medio",
};

test("pontos awards the documented maximum and partial score", () => {
  const p = {
    estilo: "acido",
    corCat: "drink",
    ocasiao: "dia",
    caimento: "medio",
  };
  assert.equal(MAX_PONTOS, 10.5);
  assert.equal(pontos(p, respostasCompletas), MAX_PONTOS);
  assert.equal(pontos({ ...p, caimento: "forte" }, respostasCompletas), 9);
  assert.equal(pontos(null, null), 0);
});

test("calcular ranks matching products first, applies tie-breaker and marks company intent", () => {
  const lista = [
    {
      id: "p1",
      ordem: 1,
      estilo: "doce",
      corCat: "suco",
      ocasiao: "festa",
      caimento: "forte",
    },
    {
      id: "p2",
      ordem: 2,
      estilo: "acido",
      corCat: "drink",
      ocasiao: "dia",
      caimento: "medio",
    },
    {
      id: "p3",
      ordem: 3,
      estilo: "acido",
      corCat: "drink",
      ocasiao: "dia",
      caimento: "medio",
    },
  ];
  const resultado = calcular(lista, { ...respostasCompletas, quem: "empresa" });
  assert.equal(resultado.ranking[0].p.id, "p2");
  assert.equal(resultado.ranking[0].pct, 100);
  assert.equal(resultado.ranking[1].p.id, "p3");
  assert.equal(resultado.empresa, true);
  assert.equal(
    calcular(lista, { ...respostasCompletas, volume: "muito" }).empresa,
    true,
  );
});

test("calcular handles empty input", () => {
  assert.deepEqual(calcular([], {}), { a: {}, ranking: [], empresa: false });
});
