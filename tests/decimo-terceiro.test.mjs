// Testes do motor do 13º (src/lib/trabalhista/decimo-terceiro.ts). Os valores
// esperados vêm de uma conta de referência escrita à parte, em Python, direto das
// regras do Decreto 10.854/2021 (tests/referencia/decimo_terceiro.py). `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { calcular13 } from "../src/lib/trabalhista/decimo-terceiro.ts";

const casos = JSON.parse(fs.readFileSync(new URL("./referencia/decimo_terceiro.json", import.meta.url), "utf8"));

for (const { nome, entrada, esperado } of casos) {
  test(`13º: ${nome}`, () => {
    const r = calcular13(entrada);
    assert.equal(r.ok, true, JSON.stringify(r.erros));
    assert.equal(r.avos, esperado.avos, "avos");
    assert.equal(r.bruto, esperado.bruto, "bruto");
    assert.equal(r.primeira.valor, esperado.primeira, "1ª parcela");
    assert.equal(r.inss.total, esperado.inss, "INSS");
    assert.equal(r.irrf.imposto, esperado.ir, "IR");
    assert.equal(r.segunda, esperado.segunda, "2ª parcela");
    assert.equal(r.totalLiquido, esperado.liquido, "líquido");
    assert.equal(r.ajusteDeJaneiro, esperado.ajuste, "ajuste de janeiro");
  });
}

test("13º: valores conferidos à mão", () => {
  // R$ 3.000 o ano todo: 1ª = 1.500; INSS 248,60; 2ª = 1.251,40 (texto da página)
  const a = calcular13({ salario: 300000 });
  assert.deepEqual([a.primeira.valor, a.inss.total, a.irrf.imposto, a.segunda], [150000, 24860, 0, 125140]);
  // R$ 6.000: IR 385,10 (564,85 pela tabela − redução 179,75)
  const b = calcular13({ salario: 600000 });
  assert.deepEqual([b.irrf.impostoPelaTabela, b.irrf.reducao, b.irrf.imposto], [56485, 17975, 38510]);
  // Admitido em julho, R$ 3.000: 6/12 = 1.500; 1ª = metade de 1/12 × 5 meses até novembro = 625
  const c = calcular13({ salario: 300000, meses: 6 });
  assert.deepEqual([c.bruto, c.primeira.valor, c.primeira.regra], [150000, 62500, "proporcional"]);
  assert.equal(b.primeira.regra, "metade-do-salario");
});

test("13º: variáveis sem dezembro avisam do ajuste de janeiro", () => {
  const r = calcular13({ salario: 350000, mediaVariaveis: 40000 });
  assert.equal(r.temVariavelSemAjuste, true);
  assert.equal(calcular13({ salario: 350000 }).temVariavelSemAjuste, false);
});

test("13º: adiantamento maior que o 13º não deixa a 2ª parcela negativa", () => {
  const r = calcular13({ salario: 300000, meses: 3, adiantamentoRecebido: 150000 });
  assert.equal(r.segunda, 0);
  assert.ok(r.faltouDescontar > 0);
});

test("13º: afastamento pelo INSS tira os meses e mostra quanto valeriam", () => {
  // R$ 3.000, 3 meses de auxílio: 9/12 = 2.250 da empresa; os 3 meses valem 750
  const r = calcular13({ salario: 300000, mesesAfastadoPeloInss: 3, motivoDoAfastamento: "acidente" });
  assert.equal(r.bruto, 225000);
  assert.deepEqual(r.afastamento, { motivo: "acidente", valorDosMeses: 75000 });
  assert.equal(r.primeira.regra, "proporcional");
  assert.equal(calcular13({ salario: 300000, mesesAfastadoPeloInss: 2 }).afastamento.motivo, "doenca");
  assert.equal(calcular13({ salario: 300000 }).afastamento, null);
});

test("13º: centavos e limites das faixas sem erro de ponto flutuante", () => {
  for (const salario of [162101, 253789, 500001, 735001, 847555, 847556, 999999]) {
    const r = calcular13({ salario });
    assert.ok(Number.isInteger(r.bruto + r.inss.total + r.irrf.imposto + r.segunda + r.primeira.valor));
    assert.equal(r.primeira.valor + r.inss.total + r.irrf.imposto + r.segunda, r.bruto);
  }
});

test("13º: entradas inválidas", () => {
  const campos = (e) => calcular13(e).erros?.map((x) => x.campo) ?? [];
  assert.deepEqual(campos({ salario: 0 }), ["salario"]);
  assert.deepEqual(campos({ salario: -5 }), ["salario"]);
  assert.deepEqual(campos({ salario: 300000, meses: 13 }), ["meses"]);
  assert.deepEqual(campos({ salario: 300000, admissao: "2026-02-30" }), ["admissao"]);
  assert.deepEqual(campos({ salario: 300000, admissao: "2026-05-01", saida: "2026-04-01" }), ["saida"]);
  assert.deepEqual(campos({ salario: 300000, admissao: "2027-01-05" }), ["admissao"]);
  assert.deepEqual(campos({ salario: 300000, admissao: "2026-12-20" }), ["admissao"]);
  assert.deepEqual(campos({ salario: 300000, meses: 2, mesesComFaltas: 2 }), ["mesesComFaltas"]);
  assert.deepEqual(campos({ salario: 300000, mesDoAdiantamento: 12 }), ["mesDoAdiantamento"]);
  assert.deepEqual(campos({ salario: 300000, reajuste: { salario: 0, mes: 5 } }), ["reajuste"]);
});

test("13º: 1ª parcela com variáveis mês a mês usa a média até o mês anterior ao pagamento (auditoria de 26/11/2026)", () => {
  // Decreto 10.854/2021, art. 78, § 1º, e doc da calculadora: variáveis na 1ª parcela =
  // média dos meses trabalhados até o anterior ao adiantamento. R$ 3.000 de salário,
  // R$ 500 de variáveis de janeiro a junho e R$ 0 de julho a novembro.
  const mensais = [50000, 50000, 50000, 50000, 50000, 50000, 0, 0, 0, 0, 0, null];
  const julho = calcular13({ salario: 300000, variaveisMensais: mensais, mesDoAdiantamento: 7 });
  const novembro = calcular13({ salario: 300000, variaveisMensais: mensais, mesDoAdiantamento: 11 });
  assert.equal(julho.primeira.valor, 175000); // (3.000 + média jan-jun 500) / 2
  assert.equal(novembro.primeira.valor, 165000); // (3.000 + média jan-out 300) / 2
  // O 13º total não muda: média até novembro (272,73) no bruto
  assert.equal(julho.bruto, novembro.bruto);
  assert.equal(julho.primeira.valor + julho.inss.total + julho.irrf.imposto + julho.segunda, julho.bruto);
});

test("13º: 1ª parcela maior que o 13º não infla o total líquido (auditoria de 11/12/2026)", () => {
  // R$ 3.000, ano todo, 1ª parcela informada de R$ 5.000: o total líquido é o bruto menos
  // os descontos (3.000 − 248,60 de INSS = 2.751,40), e o excesso aparece em faltouDescontar
  const r = calcular13({ salario: 300000, adiantamentoRecebido: 500000 });
  assert.equal(r.ok, true);
  assert.equal(r.segunda, 0);
  assert.equal(r.faltouDescontar, 224860);
  assert.equal(r.totalLiquido, 275140);
});

test("13º: o erro aparece no campo que a pessoa preencheu (auditoria de 11/12/2026)", () => {
  const campos = (e) => calcular13(e).erros?.map((x) => x.campo) ?? [];
  // Só a saída, em 10/01: o erro vai para a saída, não para a admissão vazia
  assert.deepEqual(campos({ salario: 300000, saida: "2026-01-10" }), ["saida"]);
  // Afastamento pelo INSS cobrindo todos os meses, sem faltas: o erro vai para o INSS
  assert.deepEqual(campos({ salario: 300000, meses: 3, mesesAfastadoPeloInss: 3 }), ["mesesAfastadoPeloInss"]);
  // Com faltas, continua nas faltas
  assert.deepEqual(campos({ salario: 300000, meses: 2, mesesComFaltas: 2 }), ["mesesComFaltas"]);
});
