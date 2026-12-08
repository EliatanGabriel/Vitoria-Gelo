(function (root) {
  "use strict";

  const DATA_IMAGE_RE =
    /^data:image\/(?:jpeg|jpg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/i;
  const SAFE_IMAGE_URL_RE = /^[a-zA-Z0-9_./-]+$/;
  const UNSAFE_CSS_URL_RE = /[\s'"()\\<>`]/;

  function esc(value) {
    return String(value == null ? "" : value).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }

  function urlOk(value) {
    if (
      typeof value !== "string" ||
      !value.trim() ||
      /[\s\u0000-\u001f\u007f"'`]/.test(value)
    )
      return false;
    try {
      const parsed = new URL(value);
      return (
        (parsed.protocol === "http:" || parsed.protocol === "https:") &&
        !parsed.username &&
        !parsed.password
      );
    } catch (_) {
      return false;
    }
  }

  function base64Ok(value) {
    if (!value || value.length % 4 !== 0) return false;
    try {
      if (typeof atob === "function") atob(value);
      else if (typeof Buffer !== "undefined") Buffer.from(value, "base64");
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeImagePath(value) {
    return (
      value.startsWith("assets/") &&
      SAFE_IMAGE_URL_RE.test(value) &&
      !value.includes("..")
    );
  }

  function fotoOk(value) {
    if (typeof value !== "string" || !value || UNSAFE_CSS_URL_RE.test(value))
      return "";

    const dataMatch = value.match(DATA_IMAGE_RE);
    if (dataMatch && base64Ok(dataMatch[1])) return value;
    if (safeImagePath(value)) return value;
    if (urlOk(value)) return value;
    return "";
  }

  function parsePreco(value) {
    let raw = String(value || "").trim();
    if (!raw) return { ok: true, value: null };
    raw = raw.replace(/\s/g, "");
    if (raw.includes(",") && raw.includes(".")) {
      if (raw.lastIndexOf(",") > raw.lastIndexOf("."))
        raw = raw.replace(/\./g, "").replace(/,/g, ".");
      else raw = raw.replace(/,/g, "");
    } else if (raw.includes(",")) raw = raw.replace(/,/g, ".");
    else if (/^\d{1,3}(?:\.\d{3})+$/.test(raw)) raw = raw.replace(/\./g, "");
    if (!/^\d+(?:\.\d+)?$/.test(raw)) return { ok: false, value: null };
    const numero = Number(raw);
    if (!isFinite(numero) || numero < 0) return { ok: false, value: null };
    return {
      ok: true,
      value: Math.round((numero + Number.EPSILON) * 100) / 100,
    };
  }

  function opcoes(obj, atual) {
    return Object.entries(obj || {})
      .map(
        ([key, title]) =>
          `<option value="${esc(key)}"${key === atual ? " selected" : ""}>${esc(title)}</option>`,
      )
      .join("");
  }

  const api = { esc, urlOk, fotoOk, opcoes, parsePreco };
  root.GeloUtils = api;
  if (typeof module === "object" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
