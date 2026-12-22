// Testes do simulador de direitos do passageiro aéreo (src/lib/voo). Conferem os marcos de
// assistência da Resolução ANAC 400 (com a Resolução 813, em vigor desde 26/10/2026, e a
// 819, que adiou a informação para 25/11/2026), as alternativas, a preterição, a
// bagagem, os limites territoriais e as categorias de direito, que não se misturam.
import { test } from "node:test";
import assert from "node:assert/strict";
import { diagnosticar, esperaEmMinutos, perguntasVisiveis, PROBLEMAS, perguntasDoFluxo, somarDespesas, validarResposta } from "../src/lib/voo/diagnostico.ts";
import { FONTES } from "../src/lib/voo/regras.ts";

const HOJE = "2026-10-27";
const d = (p, r) => {
  const res = diagnosticar(p, r, HOJE);
  assert.equal(res.ok, true, JSON.stringify(res.erros));
  return res.diagnostico;
};
const ids = (diag) => diag.direitos.map((x) => x.id);
const avisos = (diag) => diag.avisos.map((x) => x.id);
const atraso = (min, extra = {}) => {
  const h = String(10 + Math.floor(min / 60)).padStart(2, "0");
  const m = String(min % 60).padStart(2, "0");
  return { rota: "nacional", previsto: "2026-10-27T10:00", saiu: "sim", efetivo: `2026-10-27T${h}:${m}`, embarcou: "nao", motivo: "tecnico", assistencia: "nada", pernoite: "sim", reside: "nao", pnae: "nao", conexao: "nao", despesas: "nao", ...extra };
};

test("todos os fluxos têm perguntas únicas e opções", () => {
  for (const p of PROBLEMAS) {
    const qs = perguntasDoFluxo(p);
    assert.equal(new Set(qs.map((q) => q.id)).size, qs.length, p);
  }
});

test("atraso até 1 hora: só informação; sem assistência", () => {
  const diag = d("atraso", atraso(60));
  assert.equal(diag.situacao, "ate-1h");
  assert.deepEqual(ids(diag), ["informacao", "indenizacao"]);
  assert.ok(!perguntasVisiveis("atraso", atraso(60)).some((q) => q.id === "assistencia"));
});

test("marcos de 1, 2 e 4 horas: 'superior a', no regime novo sem comunicação", () => {
  assert.deepEqual(ids(d("atraso", atraso(61))), ["informacao", "indenizacao"]);
  assert.deepEqual(ids(d("atraso", atraso(120))), ["informacao", "indenizacao"]);
  assert.deepEqual(ids(d("atraso", atraso(121))), ["informacao", "alimentacao", "indenizacao"]);
  assert.deepEqual(ids(d("atraso", atraso(240))), ["informacao", "alimentacao", "indenizacao"]);
  assert.deepEqual(ids(d("atraso", atraso(241))), ["informacao", "alimentacao", "hospedagem", "alternativas", "reembolso", "indenizacao"]);
});

test("regime anterior (voo até 25/10/2026): comunicação depois de 1 hora", () => {
  const antigo = atraso(61, { previsto: "2026-10-20T10:00", efetivo: "2026-10-20T11:01" });
  const diag = d("atraso", antigo);
  assert.equal(diag.regime, "original");
  assert.ok(ids(diag).includes("comunicacao"));
  assert.ok(avisos(diag).includes("regra-antiga"));
  assert.equal(d("atraso", atraso(61)).regime, "r813");
});

test("hospedagem: pernoite, morador da cidade e passageiro com deficiência", () => {
  assert.ok(ids(d("atraso", atraso(300, { pernoite: "nao" }))).includes("sem-pernoite"));
  const mora = d("atraso", atraso(300, { reside: "sim" }));
  assert.ok(ids(mora).includes("transporte-casa") && !ids(mora).includes("hospedagem"));
  assert.ok(ids(d("atraso", atraso(300, { pernoite: "nao", pnae: "sim" }))).includes("hospedagem"));
});

test("assistência oferecida e não oferecida", () => {
  const ok = d("atraso", atraso(300, { assistencia: "alimentacao,hospedagem" }));
  assert.equal(ok.direitos.find((x) => x.id === "alimentacao").oferecido, true);
  assert.ok(!avisos(ok).includes("assistencia-nao-oferecida"));
  assert.ok(avisos(d("atraso", atraso(300))).includes("assistencia-nao-oferecida"));
  assert.match(d("atraso", atraso(300)).resumo, /atraso de 5 h e você declarou não ter recebido assistência material/);
});

test("ainda esperando: espera até agora; virada de dia; fuso não muda a conta", () => {
  const r = { rota: "nacional", previsto: "2026-10-26T22:30", saiu: "esperando", agora: "2026-10-27T03:15" };
  assert.equal(esperaEmMinutos(r), 285);
  // Horas locais do mesmo aeroporto: a mesma diferença em Manaus ou em Brasília
  assert.equal(esperaEmMinutos({ ...r, previsto: "2026-10-26T21:30", agora: "2026-10-27T02:15" }), 285);
  // Saiu antes do horário: zero
  assert.equal(esperaEmMinutos({ rota: "nacional", previsto: "2026-10-27T10:00", saiu: "sim", efetivo: "2026-10-27T09:50" }), 0);
});

test("conexão perdida: mesma reserva por culpa da companhia; reservas separadas; motivo do passageiro", () => {
  const base = { rota: "nacional", dataVoo: "2026-10-27", mesmaReserva: "sim", causa: "transportador", espera: "mais-4h", assistencia: "nada", pernoite: "sim", reside: "nao", pnae: "nao", despesas: "sim" };
  const diag = d("conexao", base);
  assert.equal(diag.situacao, "conexao-por-culpa-da-companhia");
  assert.ok(ids(diag).includes("alternativas") && ids(diag).includes("ressarcimento"));
  const sep = d("conexao", { ...base, mesmaReserva: "nao" });
  assert.ok(!ids(sep).includes("alternativas") && avisos(sep).includes("reservas-separadas"));
  const meu = d("conexao", { rota: "nacional", dataVoo: "2026-10-27", mesmaReserva: "sim", causa: "passageiro", despesas: "nao" });
  assert.equal(meu.situacao, "conexao-por-motivo-do-passageiro");
  assert.ok(avisos(meu).includes("motivo-do-passageiro"));
  // Atraso com conexão perdida também abre as alternativas
  assert.ok(ids(d("atraso", atraso(90, { conexao: "sim", mesmaReserva: "sim" }))).includes("alternativas"));
});

test("cancelamento: com antecedência é alteração programada; no aeroporto, alternativas e assistência", () => {
  const cedo = d("cancelamento", { rota: "nacional", dataVoo: "2026-11-20", aviso: "mais-72h", ofereceu: "sim", aceitou: "nenhuma", finalidade: "nao", conexao: "nao", compra: "direto", despesas: "nao" });
  assert.equal(cedo.situacao, "cancelamento-com-antecedencia");
  assert.ok(ids(cedo).includes("alteracao-programada") && !ids(cedo).includes("alimentacao"));
  const noDia = d("cancelamento", { rota: "nacional", dataVoo: "2026-10-27", aviso: "no-dia", ofereceu: "nao", espera: "mais-4h", assistencia: "alimentacao", pernoite: "sim", reside: "nao", pnae: "nao", finalidade: "sim", conexao: "nao", compra: "intermediario", despesas: "sim" });
  assert.equal(noDia.situacao, "cancelamento-no-dia");
  for (const id of ["informacao", "alimentacao", "hospedagem", "alternativas", "reembolso", "ressarcimento", "indenizacao"]) assert.ok(ids(noDia).includes(id), id);
  for (const id of ["intermediario", "finalidade"]) assert.ok(avisos(noDia).includes(id), id);
  // Uma escolha entre as alternativas, não todas
  assert.match(noDia.direitos.find((x) => x.id === "alternativas").texto, /Você escolhe uma delas, não todas juntas/);
});

test("preterição: compensação de 250 DES (nacional) ou 500 DES (internacional); voluntário e documentação não são preterição", () => {
  const base = { rota: "nacional", dataVoo: "2026-10-27", motivo: "overbooking", apresentou: "sim", compensacao: "nao", espera: "2-4h", assistencia: "nada", despesas: "nao" };
  const nac = d("pretericao", base);
  assert.equal(nac.situacao, "pretericao");
  assert.match(nac.direitos.find((x) => x.id === "compensacao").titulo, /250 DES/);
  assert.match(d("pretericao", { ...base, rota: "saida-brasil" }).direitos.find((x) => x.id === "compensacao").titulo, /500 DES/);
  // Compensação regulatória separada da indenização judicial
  const cats = nac.direitos.map((x) => x.categoria);
  assert.ok(cats.includes("compensacao") && cats.includes("indenizacao"));
  assert.equal(d("pretericao", { rota: "nacional", dataVoo: "2026-10-27", motivo: "voluntario", despesas: "nao" }).situacao, "voluntario");
  const doc = d("pretericao", { rota: "nacional", dataVoo: "2026-10-27", motivo: "documentacao", despesas: "nao" });
  assert.equal(doc.situacao, "motivo-do-passageiro");
  assert.ok(!ids(doc).includes("compensacao"));
  assert.equal(d("pretericao", { ...base, apresentou: "nao" }).situacao, "sem-apresentacao");
});

test("bagagem extraviada: 7 dias no nacional, 21 no internacional; despesas fora de casa", () => {
  const base = { rota: "nacional", desembarque: "2026-10-20", entregue: "nao", registro: "sim", foraDeCasa: "sim", comprou: "sim", notas: "sim" };
  assert.match(d("extravio", base).direitos[0].texto, /até 7 dias.*até 27\/10\/2026/);
  const intl = d("extravio", { ...base, rota: "chegada-brasil" });
  assert.match(intl.direitos[0].texto, /até 21 dias.*até 10\/11\/2026/);
  assert.ok(intl.direitos.find((x) => x.id === "indenizacao-bagagem").fontes.includes("stf210"));
  assert.match(d("extravio", { ...base, foraDeCasa: "nao" }).direitos[1].texto, /fora do seu domicílio/);
  assert.match(d("extravio", { ...base, registro: "nao" }).direitos[0].condicoes, /registrado de imediato/);
});

test("bagagem danificada: reclamar em 7 dias; item frágil", () => {
  const diag = d("avaria", { rota: "nacional", recebimento: "2026-10-25", tipoDano: "avaria", protesto: "nao", fragil: "sim" });
  assert.match(diag.direitos[0].texto, /até 01\/11\/2026/);
  assert.match(diag.direitos[0].excecoes, /frágil/);
});

test("alteração de horário: menos de 72 horas, mudança grande sem concordância, mudança pequena, sem aviso", () => {
  const base = { rota: "nacional", dataVoo: "2026-11-20", aviso: "mais-72h", diferenca: "30-60", concorda: "nao", despesas: "nao" };
  assert.equal(d("alteracao", base).situacao, "alteracao-grande");
  // No internacional, 30-60 minutos não passa de 1 hora
  assert.equal(d("alteracao", { ...base, rota: "saida-brasil" }).situacao, "alteracao-sem-direito-extra");
  assert.equal(d("alteracao", { ...base, aviso: "menos-72h", diferenca: "ate-30", concorda: "sim" }).situacao, "alteracao-menos-72h");
  assert.equal(d("alteracao", { ...base, concorda: "sim" }).situacao, "alteracao-sem-direito-extra");
  assert.ok(ids(d("alteracao", { rota: "nacional", dataVoo: "2026-10-27", aviso: "nao-avisou", despesas: "nao" })).includes("falha-de-informacao"));
});

test("limites territoriais: partida do exterior sem a assistência da ANAC; voo só no exterior fora do alcance", () => {
  const ext = d("atraso", atraso(300, { rota: "chegada-brasil" }));
  assert.ok(!ids(ext).includes("alimentacao"));
  assert.ok(avisos(ext).includes("territorio"));
  const fora = d("atraso", atraso(300, { rota: "exterior" }));
  assert.ok(!ids(fora).includes("informacao"));
  assert.match(fora.avisos.find((a) => a.id === "territorio").texto, /não cobre/);
  // Partida do Brasil para o exterior: assistência vale
  assert.ok(ids(d("atraso", atraso(300, { rota: "saida-brasil" }))).includes("alimentacao"));
});

test("força maior afasta a indenização, não a assistência; motivo técnico não é força maior", () => {
  const tempo = d("atraso", atraso(300, { motivo: "mau-tempo" }));
  assert.ok(avisos(tempo).includes("forca-maior") && ids(tempo).includes("alimentacao"));
  assert.ok(avisos(d("atraso", atraso(300))).includes("risco-da-atividade"));
});

test("informação: regra antiga até 24/11/2026, nova (Resolução 813) a partir de 25/11/2026", () => {
  assert.match(d("atraso", atraso(30)).direitos[0].texto, /a cada 30 minutos/);
  const res = diagnosticar("cancelamento", { rota: "nacional", dataVoo: "2026-11-25", aviso: "no-dia", espera: "1-2h", assistencia: "nada", ofereceu: "nao", finalidade: "nao", conexao: "nao", compra: "direto", despesas: "nao" }, "2026-11-25");
  assert.equal(res.ok, true, JSON.stringify(res.erros));
  const novo = res.diagnostico;
  assert.match(novo.direitos[0].texto, /data e a hora da última atualização/);
});

test("validação: datas e horas inválidas, saída muito antes, opções fora da lista", () => {
  const q = (p, id) => perguntasDoFluxo(p).find((x) => x.id === id);
  assert.equal(validarResposta(q("atraso", "previsto"), "2026-10-27T25:00", {}, HOJE), "Informe a data e a hora.");
  assert.equal(validarResposta(q("atraso", "previsto"), "2026-02-30T10:00", {}, HOJE), "Informe a data e a hora.");
  assert.match(validarResposta(q("atraso", "efetivo"), "2026-10-25T10:00", { previsto: "2026-10-27T10:00" }, HOJE), /antes/);
  assert.equal(validarResposta(q("extravio", "desembarque"), "2026-10-28", {}, HOJE), "A data não pode ser depois de hoje.");
  assert.equal(validarResposta(q("atraso", "assistencia"), "nada,alimentacao", {}, HOJE), "Marque “Nada” sozinho, ou desmarque.");
  assert.equal(validarResposta(q("atraso", "rota"), "lua", {}, HOJE), "Escolha uma opção.");
  assert.equal(diagnosticar("atraso", { rota: "nacional" }, HOJE).ok, false);
});

test("despesas: soma por categoria, ignora valores inválidos", () => {
  const s = somarDespesas([
    { categoria: "alimentacao", descricao: "jantar", data: "2026-10-27", valor: 8_950 },
    { categoria: "alimentacao", descricao: "café", data: "2026-10-28", valor: 2_500 },
    { categoria: "hospedagem", descricao: "hotel", data: "2026-10-27", valor: 42_000 },
    { categoria: "outros", descricao: "", data: "", valor: 0 },
  ]);
  assert.equal(s.total, 53_450);
  assert.equal(s.quantidade, 3);
  assert.deepEqual(s.porCategoria.map((c) => [c.categoria, c.total]), [["alimentacao", 11_450], ["hospedagem", 42_000]]);
});

test("toda fonte citada existe; nenhum texto promete indenização", () => {
  const casos = [["atraso", atraso(300)], ["pretericao", { rota: "saida-brasil", dataVoo: "2026-10-27", motivo: "overbooking", apresentou: "sim", compensacao: "nao", espera: "mais-4h", assistencia: "nada", pernoite: "sim", reside: "nao", pnae: "nao", despesas: "sim" }]];
  for (const [p, r] of casos) {
    const diag = d(p, r);
    for (const x of [...diag.direitos, ...diag.avisos]) for (const f of x.fontes) assert.ok(FONTES[f], f);
    const texto = JSON.stringify(diag).toLowerCase();
    for (const proibido of ["você tem direito à indenização", "indenização garantida", "receberá r$"]) assert.ok(!texto.includes(proibido), proibido);
  }
});

// ---------- Auditoria de 10/12/2026 (Res. 400 arts. 1º, 12, 25, 26, 27 e 30; Res. 813 arts. 27 e 27-B) ----------

// Cancelado no dia: a data do voo não pode estar depois de "hoje" (auditoria de 22/12/2026)
const cancel = (extra = {}) => ({ rota: "nacional", dataVoo: "2026-10-27", aviso: "no-dia", ofereceu: "nao", espera: "mais-4h", assistencia: "nada", pernoite: "nao", reside: "nao", pnae: "nao", finalidade: "nao", conexao: "nao", compra: "direto", despesas: "nao", ...extra });
const conexao = (extra = {}) => ({ rota: "nacional", dataVoo: "2026-11-20", mesmaReserva: "sim", causa: "transportador", espera: "2-4h", assistencia: "nada", despesas: "nao", ...extra });

test("pessoa com deficiência: hospedagem sem pernoite também no cancelamento, na conexão e na preterição (art. 27, § 2º)", () => {
  assert.ok(perguntasVisiveis("cancelamento", cancel()).some((q) => q.id === "pnae"));
  assert.ok(ids(d("cancelamento", cancel({ pnae: "sim" }))).includes("hospedagem"));
  assert.ok(ids(d("conexao", conexao({ espera: "mais-4h", pernoite: "nao", pnae: "sim" }))).includes("hospedagem"));
  const pret = { rota: "nacional", dataVoo: "2026-11-20", motivo: "overbooking", apresentou: "sim", compensacao: "nao", espera: "mais-4h", assistencia: "nada", pernoite: "nao", pnae: "sim", despesas: "nao" };
  assert.ok(ids(d("pretericao", pret)).includes("hospedagem"));
});

test("conexão perdida: a assistência depende de onde a pessoa espera (Res. 813, art. 27: no território nacional)", () => {
  const noBrasil = conexao({ rota: "chegada-brasil", local: "brasil" });
  assert.ok(perguntasVisiveis("conexao", noBrasil).some((q) => q.id === "local"));
  assert.ok(ids(d("conexao", noBrasil)).includes("alimentacao"));
  assert.ok(!avisos(d("conexao", noBrasil)).includes("territorio"));
  const noExterior = conexao({ rota: "saida-brasil", local: "exterior" });
  assert.ok(!ids(d("conexao", noExterior)).includes("alimentacao"));
  assert.ok(avisos(d("conexao", noExterior)).includes("territorio"));
  assert.ok(!perguntasVisiveis("conexao", conexao()).some((q) => q.id === "local"));
});

test("voo entre outros países: sem direitos da ANAC na tela, só o aviso (Res. 400, art. 1º)", () => {
  const diag = d("pretericao", { rota: "exterior", dataVoo: "2026-11-20", motivo: "overbooking", apresentou: "sim", compensacao: "nao", espera: "2-4h", assistencia: "nada", despesas: "nao" });
  assert.deepEqual(ids(diag), []);
  assert.ok(avisos(diag).includes("territorio"));
});

test("cancelamento avisado antes do dia do voo é alteração programada: outro voo ou reembolso integral (arts. 12, § 1º, e 25)", () => {
  for (const aviso of ["mais-72h", "menos-72h"]) {
    const diag = d("cancelamento", cancel({ aviso }));
    assert.ok(ids(diag).includes("alteracao-programada"), aviso);
    assert.ok(ids(diag).includes("reembolso-integral"), aviso);
    assert.ok(!ids(diag).includes("alternativas") && !ids(diag).includes("reembolso"), aviso);
  }
  assert.ok(ids(d("cancelamento", cancel())).includes("alternativas"));
});

test("alteração programada: reembolso integral, não proporcional (art. 12, § 1º)", () => {
  const diag = d("alteracao", { rota: "nacional", dataVoo: "2026-11-20", aviso: "menos-72h", diferenca: "mais-60", concorda: "nao", despesas: "nao" });
  const r = diag.direitos.find((x) => x.id === "reembolso-integral");
  assert.ok(r && !/proporcional/.test(r.texto));
  assert.ok(!ids(diag).includes("reembolso"));
});

test("gastos: o reembolso de despesas do art. 27-B é opção da companhia e só para voos desde 26/10/2026", () => {
  const novo = d("atraso", atraso(300, { despesas: "sim" })).direitos.find((x) => x.id === "ressarcimento");
  assert.match(novo.texto, /pode/);
  assert.doesNotMatch(novo.texto, /a própria norma prevê/);
  const antigo = d("atraso", atraso(300, { despesas: "sim", previsto: "2026-10-20T10:00", efetivo: "2026-10-20T15:00" })).direitos.find((x) => x.id === "ressarcimento");
  assert.doesNotMatch(antigo.texto, /27-B|território|em até 7 dias da apresentação/);
});

test("atraso curto já decolado: sem aviso de 'passará de 4 horas' e sem plano de reembolso", () => {
  const diag = d("atraso", atraso(60));
  assert.ok(!avisos(diag).includes("previsao-mais-4h"));
  assert.ok(!diag.plano.some((p) => /reembolso/.test(p)));
  const esperando = { ...atraso(60), saiu: "esperando", agora: "2026-10-27T11:00" };
  delete esperando.efetivo;
  assert.ok(avisos(d("atraso", esperando)).includes("previsao-mais-4h"));
});

// ---------- Auditoria de 10/12/2026, engenheiro de qualidade ----------

test("resposta velha de 'quanto tempo esperou' não vale depois de mudar para 'já saiu'", () => {
  const r = { ...atraso(310), espera: "ate-1h" };
  assert.equal(esperaEmMinutos(r), 310);
  assert.ok(perguntasVisiveis("atraso", r).some((q) => q.id === "pernoite"));
  const inverso = { ...atraso(10), espera: "mais-4h" };
  assert.equal(esperaEmMinutos(inverso), 10);
  assert.ok(!perguntasVisiveis("atraso", inverso).some((q) => q.id === "assistencia"));
});

test("motivo do passageiro: sem 'gastos podem ser cobrados' nem indenização", () => {
  const meu = d("conexao", { rota: "nacional", dataVoo: "2026-11-20", mesmaReserva: "sim", causa: "passageiro", despesas: "sim" });
  assert.ok(!ids(meu).includes("ressarcimento") && !ids(meu).includes("indenizacao"));
  const doc = d("pretericao", { rota: "nacional", dataVoo: "2026-11-20", motivo: "documentacao", despesas: "sim" });
  assert.ok(!ids(doc).includes("ressarcimento") && !ids(doc).includes("indenizacao"));
});

test("conexão em reservas separadas: valem a informação e a assistência do voo que atrasou", () => {
  const diag = d("conexao", conexao({ mesmaReserva: "nao" }));
  assert.ok(ids(diag).includes("informacao") && ids(diag).includes("alimentacao"));
  assert.ok(!ids(diag).includes("alternativas"));
});

test("voo entre outros países: o plano não manda ao Consumidor.gov.br nem ao Juizado", () => {
  const diag = d("pretericao", { rota: "exterior", dataVoo: "2026-11-20", motivo: "overbooking", apresentou: "sim", compensacao: "nao", espera: "2-4h", assistencia: "nada", despesas: "nao" });
  assert.ok(!diag.plano.some((p) => /Consumidor\.gov|Juizado/.test(p)));
});

test("voo que saiu no horário ou antes: sem 'atraso de 0 min' e sem alternativas pela conexão", () => {
  const diag = d("atraso", atraso(0, { conexao: "sim", mesmaReserva: "sim" }));
  assert.doesNotMatch(diag.resumo, /0 min/);
  assert.ok(!ids(diag).includes("alternativas"));
});

test("bagagem danificada: aviso quando o prazo de 7 dias para reclamar já passou", () => {
  const diag = diagnosticar("avaria", { rota: "nacional", recebimento: "2026-11-01", tipoDano: "avaria", protesto: "nao", fragil: "nao" }, "2026-12-10").diagnostico;
  assert.ok(avisos(diag).includes("prazo-de-reclamacao-passou"));
  const noPrazo = diagnosticar("avaria", { rota: "nacional", recebimento: "2026-12-08", tipoDano: "avaria", protesto: "nao", fragil: "nao" }, "2026-12-10").diagnostico;
  assert.ok(!avisos(noPrazo).includes("prazo-de-reclamacao-passou"));
});

// Auditoria de 22/12/2026 (QA)
test("bagagem e alteração: sem avisos de espera no aeroporto nem da regra de comunicação", () => {
  const base = { rota: "chegada-brasil", desembarque: "2026-10-01", entregue: "nao", registro: "sim", foraDeCasa: "sim", comprou: "sim", notas: "sim" };
  const ext = d("extravio", base);
  assert.ok(!avisos(ext).includes("territorio"), avisos(ext).join());
  assert.ok(!avisos(ext).includes("regra-antiga"), avisos(ext).join());
  const cedo = d("cancelamento", { rota: "chegada-brasil", dataVoo: "2026-11-20", aviso: "mais-72h", ofereceu: "sim", aceitou: "nenhuma", finalidade: "nao", conexao: "nao", compra: "direto", despesas: "nao" });
  assert.ok(!avisos(cedo).includes("territorio"));
  // Voo entre outros países: o aviso de que a simulação não cobre fica em qualquer problema
  assert.ok(avisos(d("extravio", { ...base, rota: "exterior" })).includes("territorio"));
  // Atraso esperando no exterior: o aviso continua
  assert.ok(avisos(d("atraso", atraso(300, { rota: "chegada-brasil" }))).includes("territorio"));
});

test("outro problema: informação pela regra em vigor (Resolução 813), não a de antes de 25/11/2026", () => {
  const diag = d("outro", { rota: "nacional" });
  const info = diag.direitos.find((x) => x.id === "informacao");
  assert.doesNotMatch(info.texto, /A partir de 25\/11\/2026/);
});

test("saída informada no futuro não vira atraso", () => {
  const q = (p, id) => perguntasDoFluxo(p).find((x) => x.id === id);
  assert.match(validarResposta(q("atraso", "efetivo"), "2026-10-28T10:00", { previsto: "2026-10-27T10:00" }, HOJE), /ainda não chegou|futuro/);
  assert.match(validarResposta(q("atraso", "agora"), "2026-10-28T09:00", { previsto: "2026-10-27T10:00" }, HOJE), /ainda não chegou|futuro/);
  assert.equal(validarResposta(q("atraso", "efetivo"), "2026-10-27T15:00", { previsto: "2026-10-27T10:00" }, HOJE), null);
});

test("cancelamento 'no dia do voo' com voo numa data futura: pede para conferir", () => {
  const q = perguntasDoFluxo("cancelamento").find((x) => x.id === "aviso");
  assert.match(validarResposta(q, "no-dia", { dataVoo: "2027-06-01" }, HOJE), /data do voo/);
  assert.equal(validarResposta(q, "no-dia", { dataVoo: "2026-10-27" }, HOJE), null);
  assert.equal(validarResposta(q, "mais-72h", { dataVoo: "2027-06-01" }, HOJE), null);
});

// Auditoria de 22/12/2026 (especialista)
test("PNAE antes de 26/10/2026: idoso, gestante, lactante e criança de colo também têm hotel sem pernoite (Res. 280, art. 3º)", () => {
  const velho = atraso(300, { previsto: "2026-10-20T10:00", efetivo: "2026-10-20T15:00", pernoite: "nao", pnae: "outro" });
  assert.ok(ids(d("atraso", velho)).includes("hospedagem"));
  // Desde 26/10/2026, o § 2º fala só em deficiência ou mobilidade reduzida
  assert.ok(!ids(d("atraso", atraso(300, { pernoite: "nao", pnae: "outro" }))).includes("hospedagem"));
  assert.ok(ids(d("atraso", atraso(300, { pernoite: "nao", pnae: "sim" }))).includes("hospedagem"));
});

test("atraso com conexão perdida: alternativas só com os voos na mesma reserva (art. 21, IV)", () => {
  assert.ok(perguntasVisiveis("atraso", atraso(30, { conexao: "sim" })).some((q) => q.id === "mesmaReserva"));
  assert.ok(ids(d("atraso", atraso(30, { conexao: "sim", mesmaReserva: "sim" }))).includes("alternativas"));
  const separadas = d("atraso", atraso(30, { conexao: "sim", mesmaReserva: "nao" }));
  assert.ok(!ids(separadas).includes("alternativas"));
  assert.ok(avisos(separadas).includes("reservas-separadas"));
});
