// Testes do motor das horas extras (src/lib/trabalhista/horas-extras.ts). Os valores
// esperados vêm de uma conta de referência escrita à parte, em Python, com frações exatas
// (tests/referencia/horas_extras.py). `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  calcularHorasExtras,
  conferirHolerite,
  diasDoMesParaODsr,
  divisorEhOficial,
  divisorSugerido,
  formatarHoras,
  lerHoras,
  simularSalarioComHorasExtras,
} from "../src/lib/trabalhista/horas-extras.ts";

const casos = JSON.parse(fs.readFileSync(new URL("./referencia/horas_extras.json", import.meta.url), "utf8"));

for (const { nome, entrada, esperado } of casos) {
  test(`horas extras: ${nome}`, () => {
    const r = calcularHorasExtras(entrada);
    assert.equal(r.ok, true, JSON.stringify(r.erros));
    assert.equal(r.horaNormal, esperado.horaNormal, "hora normal");
    assert.deepEqual(r.linhas.map((l) => l.valor), esperado.linhas, "linhas");
    assert.equal(r.horasExtras, esperado.horasExtras, "horas extras");
    assert.equal(r.dsr, esperado.dsr, "DSR");
    assert.equal(r.total, esperado.total, "total");
    assert.equal(r.reflexos.decimoTerceiro, esperado.decimoTerceiro, "13º");
    assert.equal(r.reflexos.feriasComUmTerco, esperado.ferias, "férias + 1/3");
    assert.equal(r.reflexos.fgts, esperado.fgts, "FGTS");
    if (esperado.simulacao) {
      const s = simularSalarioComHorasExtras(r.base, r.total, esperado.simulacao.dependentes);
      assert.equal(s.aumentoBruto, esperado.simulacao.aumentoBruto, "aumento bruto");
      assert.equal(s.diferencaInss, esperado.simulacao.diferencaInss, "INSS a mais");
      assert.equal(s.diferencaIrrf, esperado.simulacao.diferencaIrrf, "IR a mais");
      assert.equal(s.aumentoLiquido, esperado.simulacao.aumentoLiquido, "aumento líquido");
    }
  });
}

test("exemplos do texto: salário mínimo (R$ 7,37 a hora) e R$ 2.200 (R$ 10)", () => {
  const minimo = calcularHorasExtras({ salario: 162100, divisor: 220, lancamentos: [{ minutos: 60, adicionalPorMil: 500 }] });
  assert.deepEqual([minimo.horaNormal, minimo.linhas[0].valorDaHora, minimo.horasExtras], [737, 1105, 1105]);
  const meia = calcularHorasExtras({ salario: 220000, divisor: 220, lancamentos: [{ minutos: 30, adicionalPorMil: 500 }] });
  assert.equal(meia.horasExtras, 750); // 30 minutos = meia hora de R$ 15
});

test("hora extra noturna: R$ 2.200, 1h de relógio = 1h08min34s de hora noturna", () => {
  const r = calcularHorasExtras({ salario: 220000, divisor: 220, lancamentos: [{ minutos: 60, adicionalPorMil: 500, noturna: true }] });
  // 10 × 1,2 × 1,5 × 60/52,5 = 20,5714...
  assert.deepEqual([r.linhas[0].valorDaHora, r.linhas[0].valor, r.linhas[0].minutosConsiderados], [1800, 2057, 69]);
});

test("ler horas com minutos", () => {
  const casos = { "1h30": 90, "1:30": 90, "1h": 60, "90min": 90, "45 min": 45, "2": 120, "1,5": 90, "0,25": 15, "0,78": 47, "10": 600, "1h30min": 90, "4:47": 287 };
  for (const [texto, minutos] of Object.entries(casos)) assert.equal(lerHoras(texto), minutos, texto);
  for (const texto of ["", "abc", "1:75", "-1", "1h-30"]) assert.equal(lerHoras(texto), null, texto);
  assert.deepEqual([formatarHoras(90), formatarHoras(45), formatarHoras(120)], ["1h30", "45 min", "2h"]);
});

// 42 → 210 passou a ser oficial com o Decreto 13.173/2026, art. 5º (revisão de 17/12/2026)
test("divisor pela jornada: 44 → 220, 40 → 200, 36 → 180, 42 → 210", () => {
  assert.deepEqual([44, 40, 36, 42, 30].map(divisorSugerido), [220, 200, 180, 210, 150]);
  assert.equal(divisorEhOficial(44, 220), true);
  assert.equal(divisorEhOficial(30, 150), false);
});

test("dias úteis e repousos: novembro de 2026 com 2 feriados em dia útil", () => {
  assert.deepEqual(diasDoMesParaODsr(2026, 11, 2), { dias: 30, domingos: 5, diasUteis: 23, repousos: 7 });
  assert.deepEqual(diasDoMesParaODsr(2026, 2), { dias: 28, domingos: 4, diasUteis: 24, repousos: 4 });
});

test("OJ 394: março de 2023 fica na transição", () => {
  const r = calcularHorasExtras({ salario: 250000, divisor: 220, lancamentos: [{ minutos: 600, adicionalPorMil: 500 }], referencia: { ano: 2023, mes: 3 } });
  assert.equal(r.reflexos.regra, "transicao");
  assert.equal(r.reflexos.baseMensal, r.horasExtras);
});

test("conferir holerite: confere, abaixo, acima e divisor que explica o valor", () => {
  const r = calcularHorasExtras({ salario: 220000, divisor: 220, lancamentos: [{ minutos: 600, adicionalPorMil: 500 }], dsr: diasDoMesParaODsr(2026, 11, 2) });
  assert.equal(conferirHolerite(r, { pagoHorasExtras: 15000 }).situacao, "confere");
  assert.equal(conferirHolerite(r, { pagoHorasExtras: 15080 }).situacao, "confere");
  const menor = conferirHolerite(r, { pagoHorasExtras: 13750, minutosPagos: 600 });
  assert.deepEqual([menor.situacao, menor.diferenca, menor.divisorDoHolerite], ["abaixo", -1250, 240]);
  const comDsr = conferirHolerite(r, { pagoHorasExtras: 15000, pagoDsr: 3000 });
  assert.deepEqual([comDsr.situacao, comDsr.dsrConferido, comDsr.calculado], ["abaixo", true, 19565]);
  assert.equal(conferirHolerite(r, { pagoHorasExtras: 20000 }).situacao, "acima");
  assert.equal(conferirHolerite(r, { pagoHorasExtras: 15000, minutosPagos: 540 }).horasDiferentes, true);
});

test("entradas inválidas", () => {
  const campos = (e) =>
    calcularHorasExtras({ salario: 200000, divisor: 220, lancamentos: [{ minutos: 60, adicionalPorMil: 500 }], ...e }).erros?.map((x) => x.campo) ?? [];
  assert.deepEqual(campos({ salario: 0 }), ["salario"]);
  assert.deepEqual(campos({ divisor: 0 }), ["divisor"]);
  assert.deepEqual(campos({ lancamentos: [] }), ["horas"]);
  assert.deepEqual(campos({ lancamentos: [{ minutos: 60, adicionalPorMil: 250 }] }), ["adicional"]);
  assert.deepEqual(campos({ dsr: { diasUteis: 0, repousos: 4 } }), ["dsr"]);
});

test("valores extremos não quebram a conta", () => {
  const r = calcularHorasExtras({ salario: 999999999, divisor: 60, lancamentos: [{ minutos: 12000, adicionalPorMil: 3000, noturna: true }], adicionalNoturnoPorMil: 1000 });
  assert.equal(r.ok, true);
  assert.ok(Number.isSafeInteger(r.total));
});

// Auditoria de 03/12/2026
test("limite de 200 horas vale para a soma dos lançamentos, não para cada um", () => {
  const r = calcularHorasExtras({
    salario: 220000,
    divisor: 220,
    lancamentos: [
      { minutos: 120 * 60, adicionalPorMil: 500 },
      { minutos: 100 * 60, adicionalPorMil: 1000 },
    ],
  });
  assert.equal(r.ok, false);
  assert.ok(r.erros.some((e) => e.campo === "horas"));
});

test("adicional acima de 300% tem mensagem própria (não fala do mínimo)", () => {
  const r = calcularHorasExtras({ salario: 220000, divisor: 220, lancamentos: [{ minutos: 60, adicionalPorMil: 3500 }] });
  assert.equal(r.ok, false);
  const m = r.erros.find((e) => e.campo === "adicional").mensagem;
  assert.doesNotMatch(m, /mínimo/);
});

// Revisão de 17/12/2026: EC 141 regulamentada. Decreto 13.173/2026, art. 5º: divisor 210 (42 h)
// e 200 (40 h). Portaria MTE 2.041/2026, art. 11, § 7º: a partir de 16/12/2026, o reflexo das
// horas extras habituais no repouso de 2 dias é 1/6 do valor das horas extras da semana.
test("divisor 210 da etapa de 42 horas é oficial (Decreto 13.173/2026, art. 5º, I)", () => {
  assert.equal(divisorEhOficial(42, 210), true);
  assert.equal(divisorEhOficial(40, 200), true);
});

test("DSR de 2027 em diante: 1/6 das horas extras (Portaria MTE 2.041/2026, art. 11, § 7º)", () => {
  // R$ 2.100,00 ÷ 210 = R$ 10,00; 10 h a 50% = R$ 150,00; DSR = 150 ÷ 6 = R$ 25,00
  const r = calcularHorasExtras({
    salario: 210000,
    divisor: 210,
    lancamentos: [{ minutos: 600, adicionalPorMil: 500 }],
    dsr: { diasUteis: 25, repousos: 6 },
    referencia: { ano: 2027, mes: 1 },
  });
  assert.equal(r.ok, true);
  assert.equal(r.horasExtras, 15000);
  assert.equal(r.dsr, 2500);
  assert.equal(r.regraDoDsr, "ec141");
});

test("DSR de novembro de 2026 continua pela conta antiga (÷ dias úteis × repousos)", () => {
  const r = calcularHorasExtras({
    salario: 220000,
    divisor: 220,
    lancamentos: [{ minutos: 600, adicionalPorMil: 500 }],
    dsr: { diasUteis: 24, repousos: 6 },
    referencia: { ano: 2026, mes: 11 },
  });
  assert.equal(r.dsr, 3750);
  assert.equal(r.regraDoDsr, "antiga");
});

test("dezembro de 2026 é mês de transição do DSR", () => {
  const r = calcularHorasExtras({
    salario: 220000,
    divisor: 220,
    lancamentos: [{ minutos: 600, adicionalPorMil: 500 }],
    dsr: { diasUteis: 26, repousos: 5 },
    referencia: { ano: 2026, mes: 12 },
  });
  assert.equal(r.regraDoDsr, "transicao");
});

// Auditoria de 26/12/2026: de janeiro de 2027 em diante, a jornada de 44 horas não existe mais
// (EC 141, art. 6º, I) e o divisor 210 vale para todo empregado sujeito à duração normal,
// inclusive o doméstico (Decreto 13.173/2026, art. 1º, parágrafo único, e art. 5º, I).
test("44 horas: divisor 220 até dezembro de 2026 e 210 de janeiro de 2027 em diante", async () => {
  const { divisorDaJornada } = await import("../src/lib/trabalhista/horas-extras.ts");
  assert.equal(divisorDaJornada(44, 2026, 11), 220);
  assert.equal(divisorDaJornada(44, 2026, 12), 220); // dezembro de 2026 segue a regra antiga no mês inteiro
  assert.equal(divisorDaJornada(44, 2027, 1), 210);
  assert.equal(divisorDaJornada(42, 2027, 1), 210);
  assert.equal(divisorDaJornada(40, 2027, 1), 200);
  assert.equal(divisorDaJornada(36, 2027, 1), 180);
});
