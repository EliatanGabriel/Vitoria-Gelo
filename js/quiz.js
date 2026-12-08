(function (root) {
  "use strict";

  const MAX_PONTOS = 10.5;

  function pontos(produto, respostas) {
    if (!produto || !respostas) return 0;
    const p = produto;
    const a = respostas;
    let score = 0;
    if (p.estilo === a.estilo) score += 4;
    if (p.corCat === a.cor) score += 3;
    if (p.ocasiao === a.ocasiao) score += 2;
    if (p.caimento === a.caimento) score += 1.5;
    return score;
  }

  function calcular(listaProdutos, respostas) {
    const a = respostas || {};
    const ranking = (listaProdutos || [])
      .map((p) => ({ p, pct: Math.round((pontos(p, a) / MAX_PONTOS) * 100) }))
      .sort((x, y) => y.pct - x.pct || (x.p.ordem || 0) - (y.p.ordem || 0));
    return {
      a,
      ranking,
      empresa: a.quem === "empresa" || a.volume === "muito",
    };
  }

  const api = { MAX_PONTOS, pontos, calcular };
  root.GeloQuiz = api;
  if (typeof module === "object" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
