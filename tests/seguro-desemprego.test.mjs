// Testes do motor do seguro-desemprego (src/lib/seguro-desemprego.ts). Valores
// calculados à mão pelo perito na auditoria de 28/11/2026, com a tabela de 2026 do
// Ministério do Trabalho (notícia de 12/01/2026: até R$ 2.222,17 × 0,8; até
// R$ 3.703,99, o que exceder × 0,5 + R$ 1.777,74; acima, R$ 2.518,65; piso R$ 1.621)
// e a Lei 7.998/1990 (art. 3º, I, carência; art. 4º, § 2º, parcelas; § 4º,
// arredondamento para o real de cima). `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { calcularSeguro, numeroDeParcelas, valorDaParcela2026 } from "../src/lib/seguro-desemprego.ts";

test("valor da parcela nas bordas da tabela de 2026", () => {
  const casos = [
    [1500, 1621], // abaixo do piso
    [2026.25, 1621], // 1.621,00 exato
    [2026.26, 1622], // 1.621,008 → real de cima
    [2200, 1760],
    [2222.17, 1778], // 1.777,736
    [2222.18, 1778], // 1.777,745
    [2500, 1917],
    [2500.5, 1917],
    [3000, 2167], // 2.166,655
    [3500, 2417],
    [3703.98, 2518.65], // nunca acima do teto
    [3703.99, 2518.65],
    [3704, 2518.65],
    [10000, 2518.65],
  ];
  for (const [media, parcela] of casos) assert.equal(valorDaParcela2026(media), parcela, String(media));
});

test("número de parcelas pela carência e pelos meses (art. 3º e art. 4º, § 2º)", () => {
  const casos = [
    [1, 11, 0], [1, 12, 4], [1, 23, 4], [1, 24, 5],
    [2, 8, 0], [2, 9, 3], [2, 11, 3], [2, 12, 4], [2, 23, 4], [2, 24, 5],
    [3, 5, 0], [3, 6, 3], [3, 11, 3], [3, 12, 4], [3, 24, 5],
  ];
  for (const [pedido, meses, parcelas] of casos) {
    assert.equal(numeroDeParcelas(pedido, meses), parcelas, `${pedido}º pedido, ${meses} meses`);
  }
});

test("média dos salários que houver e total", () => {
  let r = calcularSeguro({ salarios: [2000, 2500, 3100], meses: 18, pedido: 1 });
  assert.deepEqual([r.salarioMedio, r.parcela, r.parcelas, r.total], [2533.33, 1934, 4, 7736]);
  r = calcularSeguro({ salarios: [2000, 2500, 0], meses: 18, pedido: 1 });
  assert.deepEqual([r.salarioMedio, r.parcela, r.total], [2250, 1792, 7168]);
  r = calcularSeguro({ salarios: [3703.99, 3703.99, 3703.99], meses: 30, pedido: 1 });
  assert.equal(r.total, 12593.25);
});

test("doméstico: 3 parcelas de um mínimo com 15 meses nos últimos 24, sem precisar dos salários", () => {
  // Antes da auditoria de 28/11/2026, sem salário digitado não havia resultado
  let r = calcularSeguro({ salarios: [], meses: 15, pedido: 1, domestico: true });
  assert.ok(r);
  assert.deepEqual([r.parcela, r.parcelas, r.total, r.temDireito], [1621, 3, 4863, true]);
  r = calcularSeguro({ salarios: [], meses: 14, pedido: 1, domestico: true });
  assert.equal(r.temDireito, false);
  assert.equal(calcularSeguro({ salarios: [], meses: 18, pedido: 1 }), null);
});
