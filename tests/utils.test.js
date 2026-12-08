"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { esc, urlOk, fotoOk, opcoes, parsePreco } = require("../js/utils.js");

test("esc escapes HTML text and attributes", () => {
  assert.equal(
    esc(`<img src=x onerror="alert(1)"> & 'test'`),
    "&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; &#39;test&#39;",
  );
});

test("opcoes escapes keys, values and selected state without allowing attribute breakouts", () => {
  const html = opcoes(
    { xss: "<img src=x>", '" onmouseover="x': "A & B" },
    "xss",
  );
  assert.doesNotMatch(html, /<img/i);
  assert.doesNotMatch(html, /onmouseover="x"/);
  assert.match(html, /value="xss" selected/);
  assert.match(html, /&lt;img src=x&gt;/);
  assert.match(html, /A &amp; B/);
  assert.match(html, /value="&quot; onmouseover=&quot;x"/);
});

test("urlOk accepts valid HTTP URLs and rejects unsafe or malformed values", () => {
  assert.equal(urlOk("https://example.com/path?a=1&b=2"), true);
  assert.equal(urlOk("http://example.com"), true);
  for (const value of [
    "",
    "javascript:alert(1)",
    "data:image/svg+xml,x",
    "https://",
    "https://example.com/a b",
    'https://example.com/" onmouseover="x',
    "https://example.com/'",
    "https://example.com/`",
    null,
    undefined,
  ])
    assert.equal(urlOk(value), false, String(value));
});

test("fotoOk accepts real base64 image formats, safe URLs and local assets only", () => {
  assert.equal(
    fotoOk("data:image/jpeg;base64,aGVsbG8="),
    "data:image/jpeg;base64,aGVsbG8=",
  );
  assert.equal(
    fotoOk("data:image/png;base64,aGVsbG8="),
    "data:image/png;base64,aGVsbG8=",
  );
  assert.equal(
    fotoOk("data:image/webp;base64,aGVsbG8="),
    "data:image/webp;base64,aGVsbG8=",
  );
  assert.equal(
    fotoOk("https://example.com/photo.jpg?x=1&y=2"),
    "https://example.com/photo.jpg?x=1&y=2",
  );
  assert.equal(fotoOk("assets/logo.webp"), "assets/logo.webp");
  assert.equal(fotoOk("assets/../secret"), "");
});

test("parsePreco accepts Brazilian/US formats, empty values and two-decimal prices; rejects invalid or negative values", () => {
  assert.deepEqual(parsePreco(""), { ok: true, value: null });
  assert.deepEqual(parsePreco("12,90"), { ok: true, value: 12.9 });
  assert.deepEqual(parsePreco("12.90"), { ok: true, value: 12.9 });
  assert.deepEqual(parsePreco("1.234,56"), { ok: true, value: 1234.56 });
  assert.deepEqual(parsePreco("1,234.56"), { ok: true, value: 1234.56 });
  assert.deepEqual(parsePreco("1.234"), { ok: true, value: 1234 });
  assert.deepEqual(parsePreco("12,34"), { ok: true, value: 12.34 });
  assert.deepEqual(parsePreco("-1"), { ok: false, value: null });
  assert.deepEqual(parsePreco("abc"), { ok: false, value: null });
  assert.deepEqual(parsePreco("1.2.3"), { ok: false, value: null });
});

test("fotoOk rejects script URLs, SVG data, invalid base64 and CSS/attribute breakouts", () => {
  for (const value of [
    "javascript:alert(1)",
    'data:image/x" onerror="x',
    "data:image/svg+xml;base64,aGVsbG8=",
    "data:image/png;base64,aGVsbG8",
    "data:image/png;base64,aGVsbG8=x",
    "https://example.com/x');position:fixed;inset:0",
    'https://example.com/x" onerror="x',
    "https://example.com/a b",
    "data:image/png;base64,aGVsbG8= ",
    "",
    null,
    undefined,
  ])
    assert.equal(fotoOk(value), "", String(value));
});
