(function (root) {
  "use strict";

  function soDigitos(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function fmtTel(d) {
    d = soDigitos(d);
    if (d.startsWith("55") && d.length >= 12) {
      const n = d.slice(2),
        ddd = n.slice(0, 2),
        r = n.slice(2);
      return r.length >= 9
        ? `(${ddd}) ${r.slice(0, 5)}-${r.slice(5)}`
        : `(${ddd}) ${r.slice(0, 4)}-${r.slice(4)}`;
    }
    return d;
  }

  function mascTel(value) {
    const d = soDigitos(value).slice(0, 11);
    if (d.length > 6)
      return `(${d.slice(0, 2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}-${d.slice(d.length > 10 ? 7 : 6)}`;
    if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    return d;
  }

  function mascCnpj(value) {
    const d = soDigitos(value).slice(0, 14);
    return d
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  function cnpjValido(value) {
    const d = soDigitos(value);
    if (d.length !== 14 || /^(\d)\1+$/.test(d)) return false;
    const dv = (n) => {
      let sum = 0,
        p = n - 7;
      for (let i = 0; i < n; i++) {
        sum += Number(d[i]) * p--;
        if (p < 2) p = 9;
      }
      const rest = sum % 11;
      return rest < 2 ? 0 : 11 - rest;
    };
    return dv(12) === Number(d[12]) && dv(13) === Number(d[13]);
  }

  function slugCat(nome, usados) {
    const base =
      String(nome || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 24) || "cat";
    let slug = base,
      i = 2;
    while ((usados || []).includes(slug)) slug = base + "-" + i++;
    return slug;
  }

  function horariosLista(s) {
    return String(s || "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const i = line.lastIndexOf(":");
        return i > 0 && /\d/.test(line.slice(i + 1))
          ? [line.slice(0, i).trim(), line.slice(i + 1).trim()]
          : [line, ""];
      });
  }

  const api = {
    soDigitos,
    fmtTel,
    mascTel,
    mascCnpj,
    cnpjValido,
    slugCat,
    horariosLista,
  };
  root.GeloForms = api;
  if (typeof module === "object" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
