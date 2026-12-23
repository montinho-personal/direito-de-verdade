// Testes do motor da rescisão (src/lib/trabalhista). Os valores esperados vêm de uma
// conta de referência escrita à parte, em Python, direto das regras da lei
// (tests/referencia/rescisao.py → rescisao.json). Rodar com `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { calcularRescisao } from "../src/lib/trabalhista/rescisao.ts";
import { anosCompletos, lerData, paraTexto, somarMeses } from "../src/lib/trabalhista/datas.ts";

const casos = JSON.parse(fs.readFileSync(new URL("./referencia/rescisao.json", import.meta.url), "utf8"));

for (const { nome, entrada, esperado } of casos) {
  test(`rescisão: ${nome}`, () => {
    const r = calcularRescisao(entrada);
    assert.equal(r.ok, true, JSON.stringify(r.erros));
    assert.deepEqual(Object.fromEntries(r.verbas.map((v) => [v.id, v.valor])), esperado.verbas, "verbas");
    assert.equal(r.bruto, esperado.bruto, "bruto");
    assert.deepEqual(Object.fromEntries(r.descontos.map((d) => [d.id, d.valor])), esperado.descontos, "descontos");
    assert.equal(r.liquido, esperado.liquido, "líquido");
    assert.equal(r.fgts.depositosDaRescisao, esperado.fgts.depositos, "depósitos do FGTS");
    assert.equal(r.fgts.multa, esperado.fgts.multa, "multa do FGTS");
    assert.equal(r.datas.diasDeAviso, esperado.diasDeAviso, "dias de aviso");
    assert.equal(r.datas.fimProjetado ? paraTexto(r.datas.fimProjetado) : null, esperado.fimProjetado, "fim projetado");
    assert.equal(paraTexto(r.datas.prazoDePagamento), esperado.prazo, "prazo de pagamento");
  });
}

test("valores conferidos à mão", () => {
  // R$ 3.000, admissão 01/02/2023, saída 20/10/2026: 3 anos completos → 39 dias de aviso
  // (30 + 3 × 3), projeção até 28/11/2026 (Súmula 380: exclui o dia do começo)
  const r = calcularRescisao({ motivo: "sem-justa-causa", salario: 300000, admissao: "2023-02-01", saida: "2026-10-20", fgtsParaFinsRescisorios: 900000 });
  const v = Object.fromEntries(r.verbas.map((x) => [x.id, x.valor]));
  assert.equal(v.saldo, 200000); // 20/30 de R$ 3.000
  assert.equal(v.aviso, 390000); // 39/30 de R$ 3.000
  assert.equal(v["decimo-proporcional"] + v["decimo-aviso"], 275000); // 11/12 (jan a nov)
  assert.equal(v["ferias-proporcionais"] + v["ferias-aviso"], 250000); // 10/12 (01/02 a 28/11)
  assert.equal(paraTexto(r.datas.fimProjetado), "2026-11-28");
  assert.equal(r.fgts.multa, 387680); // 40% de (9.000 + 8% de 7.650)
});

test("férias em dobro: prazo de concessão vencido antes da saída", () => {
  // Período 10/03/2024–09/03/2025: prazo até 09/03/2026 → em dobro na saída em 20/10/2026
  const r = calcularRescisao({ motivo: "justa-causa", feriasVencidas: 2, salario: 300000, admissao: "2020-03-10", saida: "2026-10-20" });
  const vencidas = r.verbas.find((x) => x.id === "ferias-vencidas");
  assert.deepEqual(vencidas.periodos.map((p) => p.emDobro), [true, false]);
  assert.equal(vencidas.valor, 900000); // 2 × 3.000 (dobro) + 3.000
});

test("FGTS: estimativa sem a base, saque-aniversário e saque por modalidade", () => {
  const base = { salario: 300000, admissao: "2023-02-01", saida: "2026-10-20" };
  const est = calcularRescisao({ ...base, motivo: "sem-justa-causa" });
  assert.equal(est.fgts.origemDaBase, "estimado");
  // 8% de R$ 3.000 por mês antes do mês da saída (01/02/2023 a 30/09/2026: 1.338 dias
  // ÷ 30,436875) com o terço das férias (× 37/36), mais o 13º dos anos anteriores ao da
  // saída (01/02/2023 a 31/12/2025: 1.065 dias): o mês da saída e o 13º do ano já estão
  // nos depósitos da rescisão (auditoria de 23/12/2026)
  const estimada = Math.round(24000 * ((1338 / 30.436875) * (37 / 36) + 1065 / 30.436875 / 12));
  assert.equal(est.fgts.base, estimada + est.fgts.depositosDaRescisao);
  assert.equal(est.fgts.multa, Math.round(est.fgts.base * 0.4));
  const aniv = calcularRescisao({ ...base, motivo: "sem-justa-causa", saqueAniversario: true, fgtsParaFinsRescisorios: 900000 });
  assert.equal(aniv.fgts.saque, "so-multa");
  assert.equal(aniv.fgts.saqueEstimado, aniv.fgts.multa);
  const tudo = calcularRescisao({ ...base, motivo: "sem-justa-causa", fgtsParaFinsRescisorios: 900000, saldoAtualDoFgts: 850000 });
  assert.equal(tudo.fgts.saqueEstimado, 850000 + tudo.fgts.depositosDaRescisao + tudo.fgts.multa);
  assert.equal(calcularRescisao({ ...base, motivo: "acordo" }).fgts.saque, "ate-80");
  assert.equal(calcularRescisao({ ...base, motivo: "pedido" }).fgts.saque, "nao");
  assert.equal(calcularRescisao({ ...base, motivo: "justa-causa" }).fgts.multa, 0);
  assert.equal(calcularRescisao({ ...base, motivo: "pedido" }).podeTerSeguroDesemprego, false);
});

test("desconto do aviso maior que as verbas não deixa o líquido negativo", () => {
  const r = calcularRescisao({ motivo: "pedido", aviso: "nao-cumprido", salario: 300000, admissao: "2026-10-15", saida: "2026-10-20" });
  assert.equal(r.liquido, 0);
  assert.equal(r.descontoQueSobrou, r.totalDeDescontos - r.bruto);
});

test("entradas inválidas", () => {
  const ok = { motivo: "sem-justa-causa", salario: 300000, admissao: "2023-02-01", saida: "2026-10-20" };
  const campos = (e) => calcularRescisao(e).erros?.map((x) => x.campo) ?? [];
  assert.deepEqual(campos({ ...ok, salario: 0 }), ["salario"]);
  assert.deepEqual(campos({ ...ok, salario: -100 }), ["salario"]);
  assert.deepEqual(campos({ ...ok, saida: "2026-02-30" }), ["saida"]);
  assert.deepEqual(campos({ ...ok, admissao: "" }), ["admissao"]);
  assert.deepEqual(campos({ ...ok, saida: "2022-01-01" }), ["saida"]);
  assert.deepEqual(campos({ ...ok, feriasVencidas: 2, admissao: "2025-06-01" }), ["feriasVencidas"]);
  assert.deepEqual(campos({ ...ok, motivo: "pedido", aviso: "parcial", diasDeAvisoCumpridos: 30 }), ["diasDeAvisoCumpridos"]);
});

test("datas: anos bissextos e virada de mês", () => {
  assert.equal(lerData("2024-02-29") !== null, true);
  assert.equal(lerData("2025-02-29"), null);
  assert.deepEqual(somarMeses({ ano: 2024, mes: 2, dia: 29 }, 12), { ano: 2025, mes: 2, dia: 28 });
  assert.deepEqual(somarMeses({ ano: 2026, mes: 1, dia: 31 }, 1), { ano: 2026, mes: 2, dia: 28 });
  assert.equal(anosCompletos(lerData("2024-02-29"), lerData("2025-02-27")), 0);
  // Lei 810/1949, art. 3º: sem o dia 29 em 2025, o ano termina no primeiro dia seguinte
  // (01/03/2025), como já fazia o motor de férias (auditoria de 11/12/2026)
  assert.equal(anosCompletos(lerData("2024-02-29"), lerData("2025-02-28")), 0);
  assert.equal(anosCompletos(lerData("2024-02-29"), lerData("2025-03-01")), 1);
  assert.equal(anosCompletos(lerData("2023-10-20"), lerData("2026-10-19")), 2);
  assert.equal(anosCompletos(lerData("2023-10-20"), lerData("2026-10-20")), 3);
});

test("auditoria de 26/11/2026: datas e valores digitados", async () => {
  const { lerData } = await import("../src/lib/trabalhista/datas.ts");
  const { lerReais } = await import("../src/lib/dinheiro.ts");
  // Ano de 0 a 99 virava 1900 a 1999 no Date.UTC; antes de 1900 não é data de contrato
  assert.equal(lerData("0020-01-01"), null);
  assert.equal(lerData("1899-12-31"), null);
  assert.deepEqual(lerData("1900-01-01"), { ano: 1900, mes: 1, dia: 1 });
  // Vírgula no fim enquanto a pessoa digita os centavos não é erro; ",5" é R$ 0,50
  assert.deepEqual(lerReais("1621,"), { tipo: "valido", centavos: 162100 });
  assert.deepEqual(lerReais(",5"), { tipo: "valido", centavos: 50 });
  assert.equal(lerReais("1,2,3").tipo, "invalido");
});

// Auditoria de 04/12/2026 (comparador): no acordo, quem optou pelo saque-aniversário não
// saca o saldo (Lei 8.036, art. 20-A, § 2º, II, exclui o inciso I-A do art. 20); a multa
// não tem regra expressa, e a tela manda conferir no app FGTS.
test("rescisão: acordo com saque-aniversário não libera o saque", () => {
  const base = { motivo: "acordo", salario: 300000, admissao: "2021-02-01", saida: "2026-10-15", aviso: "indenizado", feriasVencidas: 0 };
  const sem = calcularRescisao(base);
  assert.equal(sem.ok && sem.fgts.saque, "ate-80");
  const com = calcularRescisao({ ...base, saqueAniversario: true, saldoAtualDoFgts: 1000000 });
  assert.equal(com.ok, true);
  assert.equal(com.fgts.saque, "nao");
  assert.equal(com.fgts.saqueEstimado, null);
});

test("auditoria de 11/12/2026: férias proporcionais com admissão nos dias 29 a 31 (Lei 810/1949, art. 3º)", () => {
  const avos = (admissao, saida) => {
    const r = calcularRescisao({ motivo: "pedido", aviso: "trabalhado", salario: 300000, admissao, saida });
    assert.equal(r.ok, true, JSON.stringify(r.erros));
    return r.verbas.find((v) => v.id === "ferias-proporcionais")?.quantidade ?? 0;
  };
  // 31/01 a 14/03: o 1º mês vai até 28/02 (fecha em 01/03 − 1); sobram 14 dias em março: 1/12
  assert.equal(avos("2026-01-31", "2026-03-14"), 1);
  assert.equal(avos("2026-01-31", "2026-03-15"), 2);
  // 30/08/2025 a 14/03/2026: 6 meses até 28/02 e 14 dias em março: 6/12
  assert.equal(avos("2025-08-30", "2026-03-14"), 6);
  // Admissão em 29/02/2024 e saída em 28/02/2025: o ano ainda não fechou; aviso de 30 dias
  const r = calcularRescisao({ motivo: "sem-justa-causa", aviso: "indenizado", salario: 300000, admissao: "2024-02-29", saida: "2025-02-28" });
  assert.equal(r.ok, true);
  assert.equal(r.verbas.find((v) => v.id === "aviso")?.quantidade, 30);
});

// Auditoria de 15/12/2026: IR de até R$ 10,00 sobre o saldo de salário não é retido (Lei 9.430/1996,
// art. 67); o 13º, tributado só na fonte, segue de fora da regra
test("IR do saldo de até R$ 10 não é retido na rescisão", () => {
  const r = calcularRescisao({ motivo: "pedido", aviso: "trabalhado", salario: 507000, dependentes: 1, admissao: "2026-03-01", saida: "2026-11-30" });
  assert.equal(r.ok, true);
  const ir = r.descontos.find((d) => d.id === "ir-saldo");
  assert.equal(ir ? ir.valor : 0, 0);
});

test("FGTS estimado: não conta duas vezes o mês da saída nem o 13º do ano (auditoria de 23/12/2026)", () => {
  // Contrato dentro de um só mês: não houve depósito anterior; a multa é 40% de 8% de
  // (saldo de 15 dias R$ 1.500 + 13º de 1/12 R$ 250) = R$ 56,00 (Lei 8.036, arts. 15 e 18)
  const curto = calcularRescisao({ motivo: "sem-justa-causa", aviso: "trabalhado", salario: 300000, admissao: "2026-12-01", saida: "2026-12-15" });
  assert.equal(curto.fgts.multa, 5600);
  // Janeiro inteiro: 40% de 8% de (3.000 + 250) = R$ 104,00
  const jan = calcularRescisao({ motivo: "sem-justa-causa", aviso: "trabalhado", salario: 300000, admissao: "2026-01-02", saida: "2026-01-31" });
  assert.equal(jan.fgts.multa, 10400);
});
