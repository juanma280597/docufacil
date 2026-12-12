import { test } from "node:test";
import assert from "node:assert/strict";
import { numeroALetras } from "../src/lib/numeroALetras.ts";
import { calcularRFC, esFechaCalendarioValida } from "../src/lib/rfc.ts";

test("numeroALetras: casos pedidos", () => {
  const casos: [number, string][] = [
    [1, "UN PESO 00/100 M.N."],
    [21, "VEINTIÚN PESOS 00/100 M.N."],
    [22, "VEINTIDÓS PESOS 00/100 M.N."],
    [23, "VEINTITRÉS PESOS 00/100 M.N."],
    [26, "VEINTISÉIS PESOS 00/100 M.N."],
    [100, "CIEN PESOS 00/100 M.N."],
    [101, "CIENTO UN PESOS 00/100 M.N."],
    [1000, "MIL PESOS 00/100 M.N."],
    [1001, "MIL UN PESOS 00/100 M.N."],
    [21000, "VEINTIÚN MIL PESOS 00/100 M.N."],
    [1000000, "UN MILLÓN DE PESOS 00/100 M.N."],
    [2500000.5, "DOS MILLONES QUINIENTOS MIL PESOS 50/100 M.N."],
  ];
  for (const [n, esperado] of casos) assert.equal(numeroALetras(n), esperado, String(n));
});

test("numeroALetras: otras formas con acento y miles", () => {
  const casos: [number, string][] = [
    [0, "CERO PESOS 00/100 M.N."],
    [16, "DIECISÉIS PESOS 00/100 M.N."],
    [116, "CIENTO DIECISÉIS PESOS 00/100 M.N."],
    [121, "CIENTO VEINTIÚN PESOS 00/100 M.N."],
    [1021, "MIL VEINTIÚN PESOS 00/100 M.N."],
    [16000, "DIECISÉIS MIL PESOS 00/100 M.N."],
    [22000, "VEINTIDÓS MIL PESOS 00/100 M.N."],
    [21000000, "VEINTIÚN MILLONES DE PESOS 00/100 M.N."],
    [1000001, "UN MILLÓN UN PESOS 00/100 M.N."],
    [1234567.89, "UN MILLÓN DOSCIENTOS TREINTA Y CUATRO MIL QUINIENTOS SESENTA Y SIETE PESOS 89/100 M.N."],
    [31, "TREINTA Y UN PESOS 00/100 M.N."],
    [24, "VEINTICUATRO PESOS 00/100 M.N."],
  ];
  for (const [n, esperado] of casos) assert.equal(numeroALetras(n), esperado, String(n));
  assert.equal(numeroALetras("21"), "VEINTIÚN PESOS 00/100 M.N.");
  assert.equal(numeroALetras(1000, "USD"), "MIL DÓLARES 00/100 USD");
  assert.equal(numeroALetras(-5), "");
});

const base = { nombre: "Carlos Alberto", apellidoPaterno: "Hernández", apellidoMaterno: "Morales" };

test("RFC: fechas válidas siguen calculándose igual", () => {
  const r = calcularRFC({ ...base, fechaNacimiento: "1995-08-14" });
  assert.equal(r.esValido, true);
  assert.equal(r.rfcCompleto, "HEMC950814F55");
  for (const f of ["2000-02-29", "2024-02-29", "1985-12-31", "1985-04-30", "0001-01-01"]) {
    assert.equal(esFechaCalendarioValida(f), true, f);
    assert.equal(calcularRFC({ ...base, fechaNacimiento: f }).esValido, true, f);
  }
});

test("RFC: rechaza fechas imposibles", () => {
  for (const f of [
    "1985-02-30", "1985-02-29", "1900-02-29", "2100-02-29", "1985-04-31",
    "1985-06-31", "1985-13-01", "1985-00-10", "1985-01-00", "1985-01-32",
    "1985-2-3", "14/08/1995", "abcd-ef-gh", "1985-08-14T00:00",
  ]) {
    assert.equal(esFechaCalendarioValida(f), false, f);
    const r = calcularRFC({ ...base, fechaNacimiento: f });
    assert.equal(r.esValido, false, f);
    assert.equal(r.rfcCompleto, "", f);
  }
});

test("RFC: campos vacíos siguen sin calcular", () => {
  assert.equal(calcularRFC({ ...base, fechaNacimiento: "" }).esValido, false);
  assert.equal(calcularRFC({ ...base, nombre: "", fechaNacimiento: "1995-08-14" }).esValido, false);
});
