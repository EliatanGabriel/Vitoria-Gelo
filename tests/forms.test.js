"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  soDigitos,
  fmtTel,
  mascTel,
  mascCnpj,
  cnpjValido,
  slugCat,
  horariosLista,
} = require("../js/forms.js");

test("phone helpers mask Brazilian numbers and normalize country code", () => {
  assert.equal(soDigitos("(11) 99999-9999"), "11999999999");
  assert.equal(mascTel("11999999999"), "(11) 99999-9999");
  assert.equal(mascTel("1199999999"), "(11) 9999-9999");
  assert.equal(fmtTel("5511999999999"), "(11) 99999-9999");
  assert.equal(fmtTel("551199999999"), "(11) 9999-9999");
});

test("CNPJ masking and checksum validation", () => {
  assert.equal(mascCnpj("11444777000161"), "11.444.777/0001-61");
  assert.equal(cnpjValido("11.444.777/0001-61"), true);
  assert.equal(cnpjValido("11.444.777/0001-62"), false);
  assert.equal(cnpjValido("11111111111111"), false);
  assert.equal(cnpjValido("123"), false);
});

test("slugCat normalizes diacritics, removes unsafe characters and avoids collisions", () => {
  assert.equal(slugCat("Gelo em Escama!"), "gelo-em-escama");
  assert.equal(slugCat("  Maçã verde  ", ["maca-verde"]), "maca-verde-2");
  assert.equal(slugCat("<img src=x>"), "img-src-x");
  assert.equal(slugCat(""), "cat");
});

test("horariosLista preserves free-form lines and splits day/time on last colon", () => {
  assert.deepEqual(
    horariosLista(
      "Segunda a sexta-feira: 07h às 18h\nSábado: 08h às 14h\nDomingos e feriados: sob consulta\n\nFeriado: dia 7",
    ),
    [
      ["Segunda a sexta-feira", "07h às 18h"],
      ["Sábado", "08h às 14h"],
      ["Domingos e feriados: sob consulta", ""],
      ["Feriado", "dia 7"],
    ],
  );
});
