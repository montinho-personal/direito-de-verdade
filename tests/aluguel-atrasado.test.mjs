// Testes da calculadora de aluguel atrasado (src/lib/aluguel/atraso.ts). Os valores
// esperados foram conferidos à parte, com Decimal em Python, sobre as séries oficiais
// (IGP-M: SGS 189 do Banco Central; IPCA: número-índice do IBGE).
import { test } from "node:test";
import assert from "node:assert/strict";
import { calcularAtraso, dataValida, erroDoVencimento, lerPercentual } from "../src/lib/aluguel/atraso.ts";

const base = { valorEmCentavos: 200_000, multaPorCemMil: 10_000, jurosAoMesPorCemMil: 1000, indice: "nenhum" };

test("15 dias de atraso, sem correção: multa de 10% e juros de 1% ao mês pro rata", () => {
  const r = calcularAtraso({ ...base, vencimento: "2026-08-10", pagamento: "2026-08-25" });
  assert.equal(r.diasDeAtraso, 15);
  assert.equal(r.multaEmCentavos, 20_000);
  assert.equal(r.jurosEmCentavos, 1_000);
  assert.equal(r.correcaoEmCentavos, 0);
  assert.equal(r.totalEmCentavos, 221_000);
  assert.deepEqual(r.avisos, []);
});

test("IGP-M: 3 meses completos (jul a set/2026), juros sobre o valor corrigido", () => {
  const r = calcularAtraso({ ...base, indice: "igpm", vencimento: "2026-07-10", pagamento: "2026-10-15" });
  assert.equal(r.diasDeAtraso, 97);
  assert.equal(r.mesesCompletos, 3);
  assert.equal(r.mesesCorrigidos, 3);
  assert.equal(r.correcaoEmCentavos, 342);
  assert.equal(r.jurosEmCentavos, 6_478);
  assert.equal(r.multaEmCentavos, 20_000);
  assert.equal(r.totalEmCentavos, 226_820);
});

test("IPCA com mês ainda não divulgado: corrige o que existe e avisa", () => {
  const r = calcularAtraso({
    ...base,
    valorEmCentavos: 150_000,
    indice: "ipca",
    vencimento: "2026-10-05",
    pagamento: "2027-01-20",
  });
  assert.equal(r.mesesCompletos, 3);
  // Out e nov/2026 divulgados (tabela de 20/12/2026); dez/2026 ainda não
  // 1.500 × (7.734,33 ÷ 7.695,82 − 1) = 7,51
  assert.equal(r.mesesCorrigidos, 2);
  assert.equal(r.correcaoEmCentavos, 751);
  assert.ok(r.avisos.includes("indice-incompleto"));
});

test("deflação não reduz a dívida: correção zero, com aviso", () => {
  const r = calcularAtraso({ ...base, indice: "igpm", vencimento: "2026-06-01", pagamento: "2026-08-01" });
  assert.equal(r.mesesCorrigidos, 2);
  assert.equal(r.correcaoEmCentavos, 0);
  assert.ok(r.avisos.includes("correcao-negativa"));
});

test("contrato sem taxa de juros: não calcula juros e aponta a taxa legal", () => {
  const r = calcularAtraso({ ...base, jurosAoMesPorCemMil: null, vencimento: "2026-08-10", pagamento: "2026-09-10" });
  assert.equal(r.jurosEmCentavos, null);
  assert.equal(r.totalEmCentavos, 220_000);
  assert.ok(r.avisos.includes("juros-pela-taxa-legal"));
});

test("pago no vencimento ou antes: sem acréscimos", () => {
  const r = calcularAtraso({ ...base, vencimento: "2026-08-10", pagamento: "2026-08-10" });
  assert.equal(r.totalEmCentavos, 200_000);
  assert.deepEqual(r.avisos, ["sem-atraso"]);
});

test("vencimento no dia 31: o mês completo fecha no último dia do mês curto", () => {
  const r = calcularAtraso({ ...base, vencimento: "2026-01-31", pagamento: "2026-02-28" });
  assert.equal(r.mesesCompletos, 1);
  assert.equal(r.diasDeAtraso, 28);
});

test("avisos de multa acima de 10% e de juros acima de 1% ao mês", () => {
  const r = calcularAtraso({
    ...base,
    multaPorCemMil: 20_000,
    jurosAoMesPorCemMil: 2000,
    vencimento: "2026-08-10",
    pagamento: "2026-08-20",
  });
  assert.equal(r.multaEmCentavos, 40_000);
  assert.ok(r.avisos.includes("multa-alta"));
  assert.ok(r.avisos.includes("juros-altos"));
});

test("datas e valores inválidos", () => {
  assert.equal(calcularAtraso({ ...base, vencimento: "2026-02-30", pagamento: "2026-03-10" }), null);
  assert.equal(calcularAtraso({ ...base, valorEmCentavos: 0, vencimento: "2026-02-10", pagamento: "2026-03-10" }), null);
  assert.equal(dataValida("2026-13-01"), false);
  assert.equal(dataValida("2026-12-01"), true);
});

// Auditoria das ferramentas de 08/12/2026
test("multa com centésimos: 2,55% de R$ 1.234,56 é R$ 31,48 (antes saía 2,6%)", () => {
  const r = calcularAtraso({
    ...base,
    valorEmCentavos: 123_456,
    multaPorCemMil: lerPercentual("2,55").porCemMil,
    jurosAoMesPorCemMil: 500,
    vencimento: "2026-10-05",
    pagamento: "2026-10-20",
  });
  assert.equal(r.multaEmCentavos, 3_148);
  assert.equal(r.jurosEmCentavos, 309);
  assert.equal(r.totalEmCentavos, 126_913);
  const r2 = calcularAtraso({ ...base, valorEmCentavos: 300_000, multaPorCemMil: lerPercentual("0,333").porCemMil, vencimento: "2026-08-10", pagamento: "2026-08-10" });
  assert.equal(r2.totalEmCentavos, 300_000);
  assert.equal(
    calcularAtraso({ ...base, valorEmCentavos: 300_000, multaPorCemMil: 333, vencimento: "2026-08-10", pagamento: "2026-08-11" }).multaEmCentavos,
    999,
  );
});

test("percentual: casas decimais demais e acima de 100 têm mensagens próprias", () => {
  assert.deepEqual(lerPercentual("10"), { porCemMil: 10_000 });
  assert.deepEqual(lerPercentual("2,25%"), { porCemMil: 2_250 });
  assert.deepEqual(lerPercentual(""), { porCemMil: 0 });
  assert.match(lerPercentual("1,0005").erro, /3 casas/);
  assert.match(lerPercentual("101").erro, /0 a 100/);
  assert.match(lerPercentual("abc").erro, /número/);
});

test("vencimento antes do início da série do índice é recusado com mensagem do índice", () => {
  assert.match(erroDoVencimento("2014-06-10", "igpm"), /IGP-M.*jan\/2015/);
  assert.match(erroDoVencimento("2009-12-10", "ipca"), /IPCA.*jan\/2010/);
  assert.equal(erroDoVencimento("2015-01-10", "igpm"), undefined);
  assert.equal(erroDoVencimento("2014-06-10", "nenhum"), undefined);
  // Ano fora do plausível
  assert.match(erroDoVencimento("0999-01-10", "nenhum"), /ano/);
  assert.match(erroDoVencimento("2101-01-10", "nenhum"), /ano/);
  assert.match(erroDoVencimento("2026-02-30", "nenhum"), /impossível/);
});

test("vencimento antes de 30/08/2024 com regra da lei (sem índice ou juros no contrato): aviso", () => {
  const r = calcularAtraso({ ...base, indice: "ipca", indicePelaLei: true, vencimento: "2024-05-10", pagamento: "2024-10-10" });
  assert.ok(r.avisos.includes("antes-da-lei-14905"));
  const r2 = calcularAtraso({ ...base, jurosAoMesPorCemMil: null, vencimento: "2024-08-29", pagamento: "2024-10-10" });
  assert.ok(r2.avisos.includes("antes-da-lei-14905"));
  const r3 = calcularAtraso({ ...base, indice: "ipca", indicePelaLei: true, jurosAoMesPorCemMil: null, vencimento: "2024-08-30", pagamento: "2024-10-10" });
  assert.ok(!r3.avisos.includes("antes-da-lei-14905"));
  // Índice e juros do contrato: a lei nova não entra, sem aviso
  const r4 = calcularAtraso({ ...base, indice: "igpm", vencimento: "2024-05-10", pagamento: "2024-10-10" });
  assert.ok(!r4.avisos.includes("antes-da-lei-14905"));
});

// Auditoria de 20/12/2026: o IPCA de novembro de 2026 (0,36%; número-índice 7.734,33, IBGE,
// Sidra 1737) já tinha saído e a tabela parava em outubro
test("IPCA de novembro de 2026 entra na correção", () => {
  const r = calcularAtraso({ ...base, indice: "ipca", vencimento: "2026-11-05", pagamento: "2026-12-10" });
  assert.equal(r.diasDeAtraso, 35);
  assert.equal(r.mesesCorrigidos, 1);
  assert.equal(r.correcaoEmCentavos, 720); // 2.000 × (7.734,33 ÷ 7.706,59 − 1) = 7,1995
  assert.equal(r.jurosEmCentavos, 2_342); // 2.007,20 × 1% × 35/30 = 23,417
  assert.equal(r.totalEmCentavos, 223_062);
  assert.ok(!r.avisos.includes("indice-incompleto"));
});

test("ano com 2 dígitos (0020) pede para conferir o ano, e percentual ',5' ou '5,' é aceito", async () => {
  const { erroDaData } = await import("../src/lib/aluguel/atraso.ts");
  assert.equal(erroDaData("0020-01-10"), "Confira o ano: use de 2000 a 2100.");
  assert.deepEqual(lerPercentual(",5"), { porCemMil: 500 });
  assert.deepEqual(lerPercentual("5,"), { porCemMil: 5000 });
});

// Auditoria de 01/01/2027: "1.000" (mil, com ponto de milhar) virava 1%
test("percentual com ponto e 3 casas, sem vírgula, é recusado", () => {
  assert.ok(lerPercentual("1.000").erro);
  assert.ok(lerPercentual("2.125").erro);
  assert.equal(lerPercentual("2,125").porCemMil, 2125);
  assert.equal(lerPercentual("2.5").porCemMil, 2500);
});

// Auditoria de 01/01/2027: faltava o IGP-M de dez/2026 (0,43%, SGS 189); o atraso de dezembro
// saía sem correção e com o aviso de índice não divulgado
test("IGP-M de dez/2026: atraso de 05/12/2026 a 10/01/2027", () => {
  const r = calcularAtraso({ ...base, indice: "igpm", vencimento: "2026-12-05", pagamento: "2027-01-10" });
  assert.equal(r.correcaoEmCentavos, 860);
  assert.equal(r.jurosEmCentavos, 2_410);
  assert.equal(r.totalEmCentavos, 223_270);
});
