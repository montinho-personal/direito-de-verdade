// Leitura de valores em reais (src/lib/dinheiro.ts), usada por todas as calculadoras. `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { lerReais } from "../src/lib/dinheiro.ts";

// Auditoria de 26/12/2026: "3200 250" (ou dois valores colados em linhas) era lido como
// R$ 3.200.250,00 e levava o resultado ao teto. Espaço só vale como separador de milhar.
test("dois números separados por espaço não viram um só", () => {
  for (const texto of ["3200 250", "1500 900", "3200\n250", "3.200,00 2.900,00", "2.500 1.300", "3200\t2900"]) {
    assert.equal(lerReais(texto).tipo, "invalido", JSON.stringify(texto));
  }
});

test("espaço como separador de milhar e depois de R$ continua valendo", () => {
  for (const [texto, centavos] of [["2 500", 250000], [" 2 500 ", 250000], ["R$ 2.500,00", 250000], ["R$\u00a02.500,00", 250000], ["1 000 000,50", 100000050], ["2500", 250000]]) {
    assert.deepEqual(lerReais(texto), { tipo: "valido", centavos }, JSON.stringify(texto));
  }
});

// Auditoria de 30/12/2026: "r$ 6000", com o r minúsculo, dava "use só números".
test("r$ minúsculo é aceito como R$", () => {
  for (const [texto, centavos] of [["r$ 6000", 600000], ["r$6.000,00", 600000], ["R$ 6000", 600000]]) {
    assert.deepEqual(lerReais(texto), { tipo: "valido", centavos }, JSON.stringify(texto));
  }
});

// Auditoria de 31/12/2026: "0.001" virava R$ 1,00 (o ponto era lido como milhar). Milhar com
// ponto não começa com zero.
test("0.001 e 0.500 não viram milhar", () => {
  for (const texto of ["0.001", "0.500", "00.100"]) {
    assert.equal(lerReais(texto).tipo, "invalido", JSON.stringify(texto));
  }
  for (const [texto, centavos] of [["1.000", 100000], ["10.500", 1050000], ["0.5", 50], ["0,50", 50]]) {
    assert.deepEqual(lerReais(texto), { tipo: "valido", centavos }, JSON.stringify(texto));
  }
});

// Auditoria de 01/01/2027: "2.500.5" virava R$ 2.500,50 (o último ponto lido como decimal)
test("vários pontos sem vírgula só valem como milhar", () => {
  for (const texto of ["2.500.5", "1.2.3", "1.000.00"]) assert.equal(lerReais(texto).tipo, "invalido", texto);
  assert.deepEqual(lerReais("1.234.567"), { tipo: "valido", centavos: 123456700 });
  assert.deepEqual(lerReais("2500.5"), { tipo: "valido", centavos: 250050 });
});
