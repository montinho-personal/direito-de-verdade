// Testes da calculadora de reajuste de aluguel (src/lib/aluguel/reajuste.ts). A referência
// (tests/referencia/reajuste_aluguel.py) usa o acumulado em 12 meses publicado pelo IBGE
// para o IPCA e o INPC e o produto das variações do Banco Central (SGS 189) para o IGP-M.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  calcularReajuste,
  lerPercentualInformado,
  percentualInformadoValido,
  ultimoMesDivulgado,
} from "../src/lib/aluguel/reajuste.ts";

const ref = JSON.parse(fs.readFileSync(new URL("./referencia/reajuste_aluguel.json", import.meta.url), "utf8"));
const x100 = (texto) => Math.round(Number(texto) * 100);
const seguinte = ({ ano, mes }) => (mes === 12 ? { ano: ano + 1, mes: 1 } : { ano, mes: mes + 1 });

for (const indice of ["igpm", "ipca", "inpc"]) {
  test(`${indice}: acumulado em 12 meses igual à referência em todos os meses da tabela`, () => {
    const ultimo = ultimoMesDivulgado(indice);
    let conferidos = 0;
    for (const [chave, percentual] of Object.entries(ref.acumulado[indice])) {
      const fim = { ano: Number(chave.slice(0, 4)), mes: Number(chave.slice(4)) };
      if (fim.ano * 12 + fim.mes > ultimo.ano * 12 + ultimo.mes) continue;
      const r = calcularReajuste({ valorEmCentavos: 100_000, indice, mesDoReajuste: seguinte(fim), defasagem: 1 });
      if (!r.ok && r.motivo === "antes-da-tabela") continue;
      assert.equal(r.ok, true, `${indice} ${chave}`);
      assert.equal(r.percentualX100, x100(percentual), `${indice} ${chave}`);
      conferidos++;
    }
    assert.ok(conferidos >= 70, `só ${conferidos} meses conferidos`);
  });
}

for (const c of ref.casos) {
  test(`caso: ${c.indice} ${c.valor / 100} reajuste ${c.mes.mes}/${c.mes.ano}, defasagem ${c.defasagem}`, () => {
    const r = calcularReajuste({ valorEmCentavos: c.valor, indice: c.indice, mesDoReajuste: c.mes, defasagem: c.defasagem });
    assert.equal(r.ok, true);
    assert.deepEqual(r.fim, c.fim);
    assert.equal(r.percentualX100, x100(c.percentual));
    assert.equal(r.novoEmCentavos, c.novo);
    assert.equal(r.aumentoEmCentavos, c.novo - c.valor);
    assert.equal(r.meses.length, 12);
  });
}

test("período: 12 meses terminando no mês anterior ao reajuste", () => {
  const r = calcularReajuste({ valorEmCentavos: 200_000, indice: "igpm", mesDoReajuste: { ano: 2026, mes: 12 }, defasagem: 1 });
  assert.deepEqual(r.inicio, { ano: 2025, mes: 12 });
  assert.deepEqual(r.fim, { ano: 2026, mes: 11 });
  assert.deepEqual(r.meses.map((m) => m.variacaoX100), [-1, 41, -73, 52, 273, 84, -50, -116, -22, 157, 147, 124]);
});

test("variação mensal do IPCA tirada do número-índice: out/2026 = 0,14%", () => {
  const r = calcularReajuste({ valorEmCentavos: 100_000, indice: "ipca", mesDoReajuste: { ano: 2026, mes: 11 }, defasagem: 1 });
  assert.equal(r.meses.at(-1).variacaoX100, 14);
  assert.equal(r.meses.at(-2).variacaoX100, 82);
});

test("índice ainda não divulgado: diz qual mês falta e o último disponível", () => {
  const r = calcularReajuste({ valorEmCentavos: 200_000, indice: "ipca", mesDoReajuste: { ano: 2027, mes: 1 }, defasagem: 1 });
  assert.deepEqual(r, { ok: false, motivo: "ainda-nao-divulgado", falta: { ano: 2026, mes: 12 }, precisa: { ano: 2026, mes: 12 }, ultimo: { ano: 2026, mes: 11 } });
});

test("índice ainda não divulgado, dois meses à frente: diz o mês que a conta precisa (auditoria de 22/12/2026)", () => {
  const r = calcularReajuste({ valorEmCentavos: 200_000, indice: "ipca", mesDoReajuste: { ano: 2027, mes: 2 }, defasagem: 1 });
  assert.deepEqual(r.precisa, { ano: 2027, mes: 1 });
});

test("antes do começo da tabela: diz o primeiro mês aceito", () => {
  const r = calcularReajuste({ valorEmCentavos: 200_000, indice: "igpm", mesDoReajuste: { ano: 2015, mes: 12 }, defasagem: 1 });
  assert.deepEqual(r, { ok: false, motivo: "antes-da-tabela", primeiro: { ano: 2016, mes: 1 } });
  const ok = calcularReajuste({ valorEmCentavos: 200_000, indice: "igpm", mesDoReajuste: { ano: 2016, mes: 1 }, defasagem: 1 });
  assert.equal(ok.ok, true);
});

test("outro índice: aplica o percentual digitado, inclusive negativo", () => {
  const r = calcularReajuste({ valorEmCentavos: 123_456, indice: "outro", mesDoReajuste: { ano: 2026, mes: 12 }, defasagem: 1, percentualInformadoX100: 550 });
  // 1.234,56 × 5,5% = 67,9008 → 67,90
  assert.equal(r.aumentoEmCentavos, 6_790);
  assert.equal(r.novoEmCentavos, 130_246);
  const n = calcularReajuste({ valorEmCentavos: 200_000, indice: "outro", mesDoReajuste: { ano: 2026, mes: 12 }, defasagem: 1, percentualInformadoX100: -105 });
  assert.equal(n.novoEmCentavos, 197_900);
});

test("meio centavo arredonda para longe do zero, nos dois sentidos", () => {
  // 1,00 × 0,5% = 0,5 centavo → 1 centavo; −0,5 centavo → −1 centavo
  const mais = calcularReajuste({ valorEmCentavos: 100, indice: "outro", mesDoReajuste: { ano: 2026, mes: 1 }, defasagem: 1, percentualInformadoX100: 50 });
  assert.equal(mais.novoEmCentavos, 101);
  const menos = calcularReajuste({ valorEmCentavos: 100, indice: "outro", mesDoReajuste: { ano: 2026, mes: 1 }, defasagem: 1, percentualInformadoX100: -50 });
  assert.equal(menos.novoEmCentavos, 99);
});

test("valor zero, negativo ou percentual de −100% ou menos: inválido", () => {
  const base = { indice: "ipca", mesDoReajuste: { ano: 2026, mes: 11 }, defasagem: 1 };
  assert.equal(calcularReajuste({ ...base, valorEmCentavos: 0 }).ok, false);
  assert.equal(calcularReajuste({ ...base, valorEmCentavos: -5 }).ok, false);
  assert.equal(calcularReajuste({ ...base, indice: "outro", valorEmCentavos: 100, percentualInformadoX100: -10_000 }).ok, false);
});

// Auditoria de 10/12/2026: o campo "Outro índice" recusava −50 (a mensagem diz "entre −50 e
// 100") e marcava erro com o sinal de menos sozinho, no meio da digitação.
test("outro índice: leitura do percentual digitado", () => {
  assert.equal(lerPercentualInformado(""), null);
  assert.equal(lerPercentualInformado("-"), null);
  assert.equal(lerPercentualInformado("−"), null);
  assert.equal(lerPercentualInformado("5,5"), 550);
  assert.equal(lerPercentualInformado("-1,2"), -120);
  assert.equal(lerPercentualInformado("−1,2%"), -120);
  assert.ok(Number.isNaN(lerPercentualInformado("abc")));
});

test("outro índice: limites de −50% a 100%, inclusive", () => {
  assert.equal(percentualInformadoValido(-5000), true);
  assert.equal(percentualInformadoValido(-5001), false);
  assert.equal(percentualInformadoValido(10_000), true);
  assert.equal(percentualInformadoValido(10_001), false);
  assert.equal(percentualInformadoValido(Number.NaN), false);
});
