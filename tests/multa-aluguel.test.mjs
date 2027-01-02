// Testes da calculadora de multa por quebra de contrato de aluguel (src/lib/aluguel). A
// proporção é conferida com uma conta de referência feita à parte, em Python com frações
// exatas (tests/referencia/multa_aluguel.py), e com os exemplos do artigo e do prompt:
// R$ 2.000, multa de 3 aluguéis, 30 meses, 20 cumpridos → R$ 2.000; R$ 1.500, 3 aluguéis,
// saída com 12 de 30 meses → R$ 2.700 (Lei 8.245/1991, art. 4º).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { calcularMultaDoAluguel, periodoEmTexto, periodoEntre, periodoRestante } from "../src/lib/aluguel/multa.ts";
import { lerData } from "../src/lib/trabalhista/datas.ts";

const ref = JSON.parse(fs.readFileSync(new URL("./referencia/multa_aluguel.json", import.meta.url), "utf8"));
const base = {
  perfil: "inquilino",
  situacao: "sair-antes",
  tipo: "residencial",
  aluguel: 200_000,
  inicio: "2024-01-10",
  termino: "2026-07-10",
  prazoMeses: 0,
  devolucao: "2025-09-10",
  forma: "alugueis",
  alugueisDeMultaDecimos: 30,
  multaFixa: 0,
  clausulaSemProporcao: false,
  transferenciaPeloEmpregador: "",
  outraLocalidade: "",
  avisoEscrito30Dias: "",
  acordo: "",
  valorDoAcordo: 0,
  encargosMensais: 0,
  encargos: null,
  hoje: "2026-10-27",
};
const calc = (e) => calcularMultaDoAluguel({ ...base, ...e });

test("referência: meses e fração de mês, e a multa proporcional", () => {
  for (const c of ref) {
    const pt = periodoEntre(lerData(c.inicio), lerData(c.termino));
    const rs = periodoRestante(lerData(c.inicio), lerData(c.termino), lerData(c.devolucao));
    assert.deepEqual([pt.meses, pt.dias, pt.diasDoMes], c.prazo, c.nome);
    assert.deepEqual([rs.meses, rs.dias, rs.diasDoMes], c.restante, c.nome);
    const r = calc({ aluguel: c.aluguel, forma: "fixa", multaFixa: c.multa, inicio: c.inicio, termino: c.termino, devolucao: c.devolucao });
    assert.equal(r.ok, true, JSON.stringify(r.erros));
    // Último dia: o prazo terminou, sem multa
    assert.equal(r.multaEstimada, c.proporcional, c.nome);
  }
});

test("exemplo do prompt: multa em aluguéis, 20 de 30 meses cumpridos", () => {
  const r = calc({});
  assert.equal(r.desfecho, "multa-proporcional");
  assert.deepEqual([r.multaIntegral, r.multaEstimada], [600_000, 200_000]);
  assert.deepEqual([r.prazoTotal.meses, r.cumprido.meses, r.restante.meses], [30, 20, 10]);
  assert.ok(r.memoria.some((l) => /^Multa integral do contrato: 3 × R\$\s2\.000,00 = R\$\s6\.000,00/.test(l)));
});

test("multa em valor fixo e em fração de aluguel (2,5 aluguéis)", () => {
  assert.equal(calc({ forma: "fixa", multaFixa: 450_000 }).multaEstimada, 150_000);
  assert.equal(calc({ alugueisDeMultaDecimos: 25 }).multaIntegral, 500_000);
  assert.equal(calc({ aluguel: 133_333, alugueisDeMultaDecimos: 25 }).multaIntegral, 333_333); // 3.333,325 → 3.333,33
});

test("prazo integral, parcialmente cumprido, saída no fim e prazo em meses", () => {
  assert.equal(calc({ devolucao: "2024-01-10" }).multaEstimada, 600_000);
  assert.equal(calc({ devolucao: "2026-07-10" }).desfecho, "sem-multa-prazo-terminou");
  assert.equal(calc({ devolucao: "2026-07-10" }).multaEstimada, 0);
  // Sem término: início + prazo em meses
  const r = calc({ termino: "", prazoMeses: 30 });
  assert.equal(r.termino.ano * 100 + r.termino.mes, 202607);
  assert.equal(r.multaEstimada, 200_000);
});

test("contrato encerrado e prorrogado: sem multa; sem aviso de 30 dias, até um aluguel e encargos", () => {
  const r = calc({ situacao: "contrato-terminou", devolucao: "2026-10-27", avisoEscrito30Dias: "nao", encargosMensais: 45_000 });
  assert.equal(r.desfecho, "aviso-de-30-dias");
  assert.equal(r.multaEstimada, 0);
  assert.equal(r.valorSemAviso, 245_000);
  assert.ok(r.avisos.includes("contrato-prorrogado") && r.avisos.includes("sem-aviso-um-aluguel"));
  const comAviso = calc({ situacao: "contrato-terminou", devolucao: "2026-10-27", avisoEscrito30Dias: "sim" });
  assert.equal(comAviso.valorSemAviso, null);
});

test("transferência de trabalho: dispensa só com empregador, outra localidade e aviso escrito de 30 dias", () => {
  const t = { situacao: "transferencia", transferenciaPeloEmpregador: "sim", outraLocalidade: "sim", avisoEscrito30Dias: "sim" };
  assert.deepEqual([calc(t).desfecho, calc(t).multaEstimada], ["sem-multa-transferencia", 0]);
  for (const falta of [{ transferenciaPeloEmpregador: "nao" }, { outraLocalidade: "nao" }, { avisoEscrito30Dias: "nao" }, { avisoEscrito30Dias: "nao-sei" }]) {
    const r = calc({ ...t, ...falta });
    assert.equal(r.desfecho, "multa-proporcional", JSON.stringify(falta));
    assert.equal(r.multaEstimada, 200_000);
    assert.ok(r.avisos.includes("transferencia-incompleta"));
  }
});

test("prazo indeterminado: devolução depois do fim do prazo não tem multa proporcional", () => {
  const r = calc({ devolucao: "2026-09-01", avisoEscrito30Dias: "sim" });
  assert.equal(r.multaEstimada, 0);
  assert.equal(r.desfecho, "aviso-de-30-dias");
});

test("proprietário que pede o imóvel: nunca a fórmula da multa do inquilino", () => {
  const durante = calc({ perfil: "proprietario", situacao: "proprietario-pediu" });
  assert.equal(durante.desfecho, "retomada-pelo-proprietario");
  assert.equal(durante.multaEstimada, null);
  const depoisLongo = calc({ perfil: "proprietario", situacao: "proprietario-pediu", devolucao: "2026-10-01" });
  assert.ok(depoisLongo.avisos.includes("artigo-46"));
  const depoisCurto = calc({ perfil: "proprietario", situacao: "proprietario-pediu", termino: "2025-01-10", devolucao: "2026-10-01" });
  assert.ok(depoisCurto.avisos.includes("artigo-47"));
});

test("acordo, cláusula sem proporção, contrato sem multa, outra cláusula e sob medida", () => {
  const acordo = calc({ acordo: "sim", valorDoAcordo: 300_000 });
  assert.deepEqual([acordo.desfecho, acordo.multaEstimada], ["acordo", 300_000]);
  assert.ok(acordo.avisos.includes("acordo-maior-que-a-multa"));
  assert.ok(calc({ clausulaSemProporcao: true }).avisos.includes("clausula-sem-proporcao"));
  assert.deepEqual([calc({ forma: "sem-multa" }).desfecho, calc({ forma: "sem-multa" }).multaEstimada], ["sem-valor-no-contrato", null]);
  assert.equal(calc({ forma: "outra" }).desfecho, "clausula-a-analisar");
  // Sob medida: multa do contrato, limitada aos aluguéis que faltam (10 × 2.000)
  assert.equal(calc({ tipo: "sob-medida", alugueisDeMultaDecimos: 240 }).multaEstimada, 2_000_000);
  assert.equal(calc({ tipo: "sob-medida", alugueisDeMultaDecimos: 60 }).multaEstimada, 1_200_000);
});

test("descumprimento: referência proporcional, com ressalva de decisão judicial", () => {
  const r = calc({ situacao: "descumprimento" });
  assert.equal(r.desfecho, "descumprimento");
  assert.equal(r.multaEstimada, 200_000);
  assert.ok(r.memoria.some((l) => l.includes("decisão judicial")));
});

test("multa zerada e multa alta", () => {
  assert.equal(calc({ alugueisDeMultaDecimos: 0 }).multaEstimada, 0);
  assert.ok(calc({ alugueisDeMultaDecimos: 60 }).avisos.includes("multa-alta"));
  assert.ok(!calc({}).avisos.includes("multa-alta"));
});

test("encargos adicionais separados da multa; pagamentos abatidos; nunca total negativo", () => {
  const encargos = { alugueisPendentes: 200_000, condominio: 50_000, iptu: 12_000, contas: 8_000, outros: 0, jaPagos: 20_000 };
  const r = calc({ encargos });
  assert.equal(r.encargos.soma, 270_000);
  assert.equal(r.encargos.total, 200_000 + 270_000 - 20_000);
  assert.deepEqual(r.encargos.itens.map((i) => i.nome).length, 4);
  const credito = calc({ encargos: { ...encargos, jaPagos: 1_000_000 } });
  assert.ok(credito.encargos.total < 0);
  assert.ok(credito.memoria.at(-1).includes("os pagamentos superam"));
  assert.ok(calc({}).avisos.includes("caucao"));
});

test("datas inválidas e valores fora do limite", () => {
  const erro = (e) => calc(e).erros?.map((x) => x.campo);
  assert.deepEqual(erro({ inicio: "" }), ["inicio"]);
  assert.deepEqual(erro({ inicio: "2026-02-30" }), ["inicio"]);
  assert.deepEqual(erro({ termino: "2023-01-01" }), ["termino"]);
  assert.deepEqual(erro({ devolucao: "2023-12-31" }), ["devolucao"]);
  assert.deepEqual(erro({ termino: "", prazoMeses: 0 }), ["prazoMeses"]);
  assert.deepEqual(erro({ aluguel: 0 }), ["aluguel"]);
  assert.deepEqual(erro({ alugueisDeMultaDecimos: 250 }), ["alugueisDeMulta"]);
  assert.deepEqual(erro({ forma: "fixa", multaFixa: -1 }), ["multaFixa"]);
  assert.deepEqual(erro({ encargos: { alugueisPendentes: -5, condominio: 0, iptu: 0, contas: 0, outros: 0, jaPagos: 0 } }), ["encargos"]);
});

test("meses incompletos: fração de dias do mês, sem multa negativa", () => {
  const r = calc({ devolucao: "2025-09-25" });
  assert.deepEqual([r.restante.meses, r.restante.dias], [9, 15]);
  assert.ok(r.multaEstimada > 0 && r.multaEstimada < 200_000);
  assert.ok(r.memoria.some((l) => l.startsWith("Meses incompletos entram como fração")));
  assert.ok(calc({ devolucao: "2026-12-01" }).multaEstimada === 0);
});

// Auditoria de 09/12/2026 (Lei 8.245, arts. 46 e 56, texto da Câmara)
test("contrato de 30 meses: saída até 30 dias depois do fim não cobra o mês do art. 6º", () => {
  // base: 10/01/2024 a 10/07/2026 (30 meses)
  const cinco = calc({ devolucao: "2026-07-15", avisoEscrito30Dias: "nao", encargosMensais: 50_000 });
  assert.equal(cinco.ok, true);
  assert.equal(cinco.desfecho, "sem-multa-prazo-terminou");
  assert.equal(cinco.valorSemAviso, null);
  assert.ok(!cinco.avisos.includes("sem-aviso-um-aluguel"));
  assert.ok(cinco.memoria.some((l) => /art\. 46/.test(l)), cinco.memoria.join("\n"));
  // Mais de 30 dias depois: prorrogou, vale o art. 6º
  const quarenta = calc({ devolucao: "2026-08-20", avisoEscrito30Dias: "nao" });
  assert.equal(quarenta.desfecho, "aviso-de-30-dias");
  assert.equal(quarenta.valorSemAviso, 200_000);
});

test("não residencial: saída até 30 dias depois do fim também não cobra o art. 6º (art. 56)", () => {
  const r = calc({ tipo: "nao-residencial", inicio: "2025-07-10", termino: "2026-07-10", devolucao: "2026-07-20", avisoEscrito30Dias: "nao" });
  assert.equal(r.desfecho, "sem-multa-prazo-terminou");
  assert.equal(r.valorSemAviso, null);
});

test("30 meses com término inclusivo (15/01/2026 a 14/07/2028) conta como 30 meses (art. 46)", () => {
  const r = calc({ situacao: "proprietario-pediu", inicio: "2026-01-15", termino: "2028-07-14", devolucao: "2028-09-01" });
  assert.ok(r.avisos.includes("artigo-46"), r.avisos.join(","));
  assert.ok(!r.avisos.includes("artigo-47"));
});

// Auditoria de 09/12/2026: descumprimento com a devolução depois do fim do prazo não tem
// proporção calculada; a memória não pode falar em "a proporção acima".
test("descumprimento depois do fim do prazo: memória sem proporção", () => {
  const r = calc({ situacao: "descumprimento", devolucao: "2029-01-10" });
  assert.ok(r.ok);
  assert.ok(!r.memoria.some((m) => /proporção acima/.test(m)), r.memoria.join(" | "));
});

// Auditoria de 21/12/2026: prazo em meses a partir de 31/01 termina no dia seguinte quando o mês
// final não tem o mesmo dia (Código Civil, art. 132, § 3º: "ou no imediato, se faltar exata
// correspondência"); antes, 31/01 + 1 mês terminava em 28/02
test("prazo em meses sem dia correspondente: término no dia seguinte (CC, art. 132, § 3º)", () => {
  const r = calc({ inicio: "2026-01-31", termino: "", prazoMeses: 1, devolucao: "2026-02-14" });
  assert.deepEqual([r.termino.ano, r.termino.mes, r.termino.dia], [2026, 3, 1]);
  const b = calc({ inicio: "2028-02-29", termino: "", prazoMeses: 12, devolucao: "2028-06-10" });
  assert.deepEqual([b.termino.ano, b.termino.mes, b.termino.dia], [2029, 3, 1]);
  const c = calc({ inicio: "2024-01-10", termino: "", prazoMeses: 30 });
  assert.deepEqual([c.termino.ano, c.termino.mes, c.termino.dia], [2026, 7, 10]);
});

test("tempo que falta contado nas datas do contrato: cumprido + restante = prazo (início no dia 29, 30 ou 31)", () => {
  // 31/01/2026 a 31/01/2027, devolução em 28/02/2026: o mês do contrato vai de 31/01 a 01/03
  // (CC, art. 132, § 3º), então faltam 1 dia desse mês e 11 meses: 3 × 2.000 × (11 + 1/29) ÷ 12
  const r = calc({ inicio: "2026-01-31", termino: "2027-01-31", devolucao: "2026-02-28" });
  assert.equal(r.ok, true);
  assert.ok(Math.abs(r.cumprido.fracao + r.restante.fracao - r.prazoTotal.fracao) < 1e-9);
  assert.deepEqual([r.restante.meses, r.restante.dias], [11, 1]);
  assert.equal(r.multaEstimada, 551_724);
  const b = calc({ inicio: "2026-01-30", termino: "2027-01-30", devolucao: "2026-02-28" });
  assert.ok(Math.abs(b.cumprido.fracao + b.restante.fracao - b.prazoTotal.fracao) < 1e-9);
  // Devolução num aniversário do contrato: meses inteiros
  const c = calc({ inicio: "2026-01-31", termino: "2027-01-31", devolucao: "2026-03-31" });
  assert.deepEqual([c.restante.meses, c.restante.dias], [10, 0]);
  assert.equal(c.multaEstimada, 500_000);
});

test("mensagens claras: prazo acima do máximo, aluguéis com duas casas e menos de um mês", () => {
  const a = calc({ termino: "", prazoMeses: 999 });
  assert.match(a.erros.find((e) => e.campo === "prazoMeses").mensagem, /600 meses/);
  const b = calc({ alugueisDeMultaDecimos: -1 });
  assert.match(b.erros.find((e) => e.campo === "alugueisDeMulta").mensagem, /uma casa decimal/);
  assert.equal(periodoEmTexto({ meses: 0, dias: 15, diasDoMes: 30, fracao: 0.5 }), "15 dias");
  assert.equal(periodoEmTexto({ meses: 2, dias: 1, diasDoMes: 30, fracao: 2 }), "2 meses e 1 dia");
});

// Auditoria de 02/01/2027
test("prazo restante nunca mostra mais dias do que o mês tem (término inclusivo)", () => {
  const rs = periodoRestante(lerData("2026-01-10"), lerData("2027-01-09"), lerData("2026-04-25"));
  assert.ok(rs.dias < rs.diasDoMes, JSON.stringify(rs));
  // 25/04/2026 + 8 meses = 25/12/2026; até 09/01/2027, mais 15 dias
  assert.equal(periodoEmTexto(rs), "8 meses e 15 dias");
  const r = calc({ inicio: "2026-01-10", termino: "2027-01-09", devolucao: "2026-04-25", aluguel: 200_000 });
  assert.equal(r.multaEstimada, 424_528);
});

test("meio aluguel com centavo ímpar: arredonda só no fim", () => {
  const r = calc({ aluguel: 100_001, alugueisDeMultaDecimos: 25, inicio: "2026-01-10", termino: "2027-01-10", devolucao: "2026-07-10" });
  assert.equal(r.multaEstimada, 125_001);
});

test("a memória de cálculo reproduz o valor da multa", () => {
  const r = calc({ inicio: "2026-01-02", termino: "2027-01-02", devolucao: "2027-01-01", aluguel: 200_000 });
  assert.equal(r.multaEstimada, 1_613);
  const linha = r.memoria.find((l) => l.startsWith("Multa proporcional"));
  const [, fr, pz] = linha.match(/× ([\d,]+) ÷ ([\d,]+) meses/);
  const num = (s) => Number(s.replace(",", "."));
  assert.equal(Math.round((600_000 * num(fr)) / num(pz)), 1_613, linha);
});

test("prazo restante: término na véspera, devolução em março (QA de 02/01/2027)", () => {
  const rs = periodoRestante(lerData("2026-01-10"), lerData("2027-01-09"), lerData("2026-03-20"));
  assert.ok(rs.dias < rs.diasDoMes, JSON.stringify(rs));
  // 20/03/2026 + 9 meses = 20/12/2026; até 09/01/2027, mais 20 dias
  assert.equal(periodoEmTexto(rs), "9 meses e 20 dias");
});

test("concordância na memória: 1 mês cumprido, falta 1 dia, ÷ 1 mês", () => {
  const um = calc({ inicio: "2026-01-10", termino: "2027-01-10", devolucao: "2026-02-10" });
  assert.ok(um.memoria.some((l) => l.includes("1 mês cumprido;")), um.memoria.join("\n"));
  const fim = calc({ inicio: "2026-01-10", termino: "2027-01-10", devolucao: "2027-01-09" });
  assert.ok(fim.memoria.some((l) => l.includes("falta 1 dia")), fim.memoria.join("\n"));
  const mes = calc({ inicio: "2026-01-31", termino: "", prazoMeses: 1, devolucao: "2026-02-15" });
  assert.ok(!mes.memoria.some((l) => l.includes("÷ 1 meses")), mes.memoria.join("\n"));
});

test("prazo em meses com vírgula ou ponto é recusado", () => {
  for (const prazoMeses of [12.5, Number.NaN]) {
    const r = calc({ termino: "", prazoMeses });
    assert.equal(r.ok, false);
    assert.match(r.erros.find((e) => e.campo === "prazoMeses").mensagem, /inteiro/);
  }
});

test("meio centavo exato arredonda para cima (ponto flutuante)", () => {
  const r = calc({ forma: "fixa", multaFixa: 500_001, inicio: "2026-06-15", termino: "2026-11-08", devolucao: "2026-08-27" });
  assert.equal(r.multaEstimada, 250_001);
});

test("multa em valor fixo acima de 3 aluguéis também leva o aviso de multa alta", () => {
  const r = calc({ forma: "fixa", multaFixa: 10_000_000, aluguel: 200_000 });
  assert.ok(r.avisos.includes("multa-alta"));
  assert.ok(!calc({ forma: "fixa", multaFixa: 600_000, aluguel: 200_000 }).avisos.includes("multa-alta"));
});
