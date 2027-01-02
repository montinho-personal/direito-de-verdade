// Testes do motor do simulador de direitos em compras online
// (src/lib/compras-online). Conferem as perguntas que aparecem em cada fluxo, os prazos
// (7 dias do arrependimento, 30 e 90 dias do art. 26, 80 dias do MED), as exceções e as
// combinações de respostas. As regras e as fontes estão em src/lib/compras-online/regras.ts.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  diagnosticar,
  fontesDoDiagnostico,
  perguntasDoFluxo,
  perguntasVisiveis,
  PROBLEMAS,
  validarResposta,
} from "../src/lib/compras-online/diagnostico.ts";
import { FONTES } from "../src/lib/compras-online/regras.ts";

const HOJE = "2026-10-26";
const ids = (problema, r) => perguntasVisiveis(problema, r, HOJE).map((p) => p.id);
const d = (problema, r) => {
  const res = diagnosticar(problema, r, HOJE);
  assert.equal(res.ok, true, JSON.stringify(res.erros));
  return res.diagnostico;
};
const temId = (lista, id) => lista.some((i) => i.id === id);
const prazo = (diag, id) => diag.prazos.find((p) => p.id === id);

test("todo problema tem fluxo, e toda opção é única", () => {
  for (const p of PROBLEMAS) {
    const perguntas = perguntasDoFluxo(p);
    assert.equal(new Set(perguntas.map((q) => q.id)).size, perguntas.length, p);
    for (const q of perguntas) if (q.tipo === "opcoes") assert.ok(q.opcoes.length >= 2, `${p}/${q.id}`);
  }
});

test("não chegou: só pergunta o necessário", () => {
  assert.deepEqual(ids("nao-chegou", { pagou: "nao", prometida: "2026-10-01" }), ["pagou", "prometida", "contato", "marketplace"]);
  assert.deepEqual(ids("nao-chegou", { pagou: "sim", prometida: "2026-11-10" }), ["pagou", "meio", "prometida", "rastreio", "contato", "marketplace"]);
  assert.deepEqual(ids("nao-chegou", { pagou: "sim", prometida: "2026-10-20" }), ["pagou", "meio", "prometida", "novoPrazo", "rastreio", "contato", "marketplace"]);
  assert.deepEqual(ids("nao-chegou", { pagou: "sim", prometida: "nao-sei", prazoPassou: "nao" }), [
    "pagou", "meio", "prometida", "prazoPassou", "rastreio", "contato", "marketplace",
  ]);
});

const naoChegou = { pagou: "sim", meio: "cartao", prometida: "2026-10-20", novoPrazo: "nao", rastreio: "nao", contato: "sim", marketplace: "nao" };

test("não chegou e o prazo passou: as três opções do art. 35", () => {
  const diag = d("nao-chegou", naoChegou);
  assert.equal(diag.situacao, "atrasado");
  assert.deepEqual(diag.alternativas.map((a) => a.id), ["exigir-cumprimento", "aceitar-equivalente", "cancelar-com-reembolso"]);
  assert.ok(temId(diag.canais, "cartao"));
  assert.ok(diag.links.some((l) => l.href === "/artigos/estorno-cartao-de-credito"));
  assert.deepEqual(diag.integracoesFuturas, ["gerador-de-reclamacao"]);
});

test("não chegou: dia da entrega prometida ainda está no prazo; dia seguinte já atrasou", () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- tira o campo do objeto
  const { novoPrazo, ...semNovo } = naoChegou;
  assert.equal(d("nao-chegou", { ...semNovo, prometida: HOJE }).situacao, "no-prazo");
  assert.equal(d("nao-chegou", { ...naoChegou, prometida: "2026-10-25" }).situacao, "atrasado");
});

test("não chegou: sem pagamento, sem prazo, novo prazo, consta entregue, marketplace, Pix", () => {
  assert.equal(d("nao-chegou", { pagou: "nao", prometida: "2026-10-01", contato: "nao", marketplace: "nao" }).situacao, "sem-pagamento");
  const semPrazo = d("nao-chegou", { ...naoChegou, prometida: "nao-sei", prazoPassou: "sem-prazo" });
  assert.equal(semPrazo.situacao, "sem-prazo");
  const comNovo = d("nao-chegou", { ...naoChegou, novoPrazo: "sim", rastreio: "sim", marketplace: "sim", meio: "pix" });
  for (const id of ["novo-prazo", "consta-entregue", "marketplace", "suspeita-golpe"]) assert.ok(temId(comNovo.avisos, id), id);
  assert.ok(temId(comNovo.canais, "plataforma"));
  assert.ok(!temId(comNovo.canais, "cartao"));
});

const defeito = { durabilidade: "duravel", recebimento: "2026-10-01", quando: "logo", tentativa: "nao-reclamei", essencial: "nao", marketplace: "nao" };

test("defeito: 90 dias para durável, 30 para não durável, contados da entrega", () => {
  const dur = prazo(d("defeito", defeito), "reclamacao");
  assert.equal(dur.ate, "2026-12-30");
  assert.equal(dur.passou, false);
  assert.equal(prazo(d("defeito", { ...defeito, durabilidade: "nao-duravel" }), "reclamacao").ate, "2026-10-31");
  // Na dúvida, o prazo menor
  assert.equal(prazo(d("defeito", { ...defeito, durabilidade: "nao-sei" }), "reclamacao").ate, "2026-10-31");
});

test("defeito oculto: o prazo conta de quando apareceu; sem a data, avisa", () => {
  const r = { ...defeito, recebimento: "2026-01-10", quando: "depois", dataDefeito: "2026-10-01" };
  assert.equal(prazo(d("defeito", r), "reclamacao").ate, "2026-12-30");
  const semData = d("defeito", { ...r, dataDefeito: "nao-sei" });
  assert.equal(prazo(semData, "reclamacao"), undefined);
  assert.ok(temId(semData.avisos, "data-do-defeito"));
  assert.equal(diagnosticar("defeito", { ...r, dataDefeito: "2026-01-09" }, HOJE).erros[0].pergunta, "dataDefeito");
});

test("defeito: 7 dias de arrependimento, conserto de 30 dias, escolha imediata e prazo vencido", () => {
  const recente = d("defeito", { ...defeito, recebimento: "2026-10-20", onde: "internet" });
  assert.equal(recente.situacao, "dentro-dos-7-dias");
  assert.equal(prazo(recente, "arrependimento").ate, "2026-10-27");
  assert.deepEqual(recente.alternativas.map((a) => a.id), ["arrependimento", "conserto-30-dias", "troca-reembolso-abatimento"]);
  const conserto = d("defeito", defeito);
  assert.equal(conserto.situacao, "conserto");
  assert.ok(!temId(conserto.alternativas, "arrependimento"));
  assert.equal(d("defeito", { ...defeito, tentativa: "passou-30" }).situacao, "pode-escolher");
  const essencial = d("defeito", { ...defeito, essencial: "sim" });
  assert.equal(essencial.situacao, "pode-escolher");
  assert.ok(temId(essencial.avisos, "essencial"));
  const antigo = d("defeito", { ...defeito, recebimento: "2026-01-02" });
  assert.equal(antigo.situacao, "prazo-a-verificar");
  assert.ok(temId(antigo.avisos, "prazo-passou"));
  // Quem reclamou a tempo não recebe o aviso: a reclamação obsta o prazo
  assert.ok(!temId(d("defeito", { ...defeito, recebimento: "2026-01-02", tentativa: "aguardando" }).avisos, "prazo-passou"));
});

test("diferente do anunciado: oferta, falsificado e quantidade", () => {
  const r = { oQue: "falsificado", recebimento: "2026-10-01", contato: "nao", marketplace: "sim" };
  const diag = d("diferente", r);
  assert.equal(diag.situacao, "oferta");
  assert.ok(temId(diag.avisos, "falsificado") && temId(diag.avisos, "marketplace"));
  assert.ok(temId(diag.alternativas, "cancelar-com-reembolso"));
  assert.ok(temId(d("diferente", { ...r, oQue: "quantidade" }).avisos, "quantidade"));
  assert.equal(d("diferente", { ...r, recebimento: "2026-10-24", onde: "internet" }).situacao, "dentro-dos-7-dias");
});

test("desistir: loja física não tem os 7 dias; pela internet, 7 dias corridos do recebimento", () => {
  assert.deepEqual(ids("desistir", { onde: "loja" }), ["onde"]);
  assert.equal(d("desistir", { onde: "loja" }).situacao, "loja-fisica");
  const base = { onde: "internet", tipo: "produto", chegou: "sim", recebimento: "2026-10-19", especial: "nao", pedido: "nao" };
  assert.deepEqual(ids("desistir", base), ["onde", "tipo", "chegou", "recebimento", "especial", "pedido"]);
  const ultimoDia = d("desistir", base);
  assert.equal(ultimoDia.situacao, "dentro-dos-7-dias");
  assert.equal(prazo(ultimoDia, "arrependimento").ate, HOJE);
  // 16/10: o 7º dia é sexta, 23/10. (18/10 terminava num domingo e agora vai para 26/10.)
  assert.equal(d("desistir", { ...base, recebimento: "2026-10-16" }).situacao, "fora-dos-7-dias");
});

test("desistir: antes de chegar, serviço conta da contratação, exceções e recusa", () => {
  assert.equal(d("desistir", { onde: "internet", tipo: "produto", chegou: "nao", especial: "nao", pedido: "nao" }).situacao, "antes-de-chegar");
  assert.deepEqual(ids("desistir", { onde: "telefone", tipo: "servico" }), ["onde", "tipo", "contratacao", "pedido"]);
  assert.equal(d("desistir", { onde: "telefone", tipo: "servico", contratacao: "2026-10-20", pedido: "nao" }).situacao, "dentro-dos-7-dias");
  const especial = d("desistir", { onde: "internet", tipo: "produto", chegou: "sim", recebimento: "2026-10-25", especial: "sim", pedido: "recusado" });
  assert.ok(temId(especial.avisos, "especial") && temId(especial.avisos, "recusa"));
  // A exceção é entendimento de Procon, não regra da lei: o resultado não nega o direito
  assert.equal(especial.situacao, "dentro-dos-7-dias");
});

test("cancelei e não recebi: fundamento conforme o motivo; cartão e cobrança indevida", () => {
  const base = { motivo: "arrependimento", dataCancelamento: "2026-10-10", meio: "cartao", naFatura: "sim", contato: "sim" };
  const diag = d("cancelei-sem-reembolso", base);
  assert.ok(temId(diag.alternativas, "devolucao-imediata") && temId(diag.alternativas, "estorno-cartao"));
  assert.ok(diag.links.some((l) => l.href === "/calculadoras/cobranca-indevida"));
  assert.ok(temId(diag.avisos, "cobranca-depois-do-cancelamento"));
  assert.match(diag.resumo, /há 16 dias/);
  assert.ok(temId(d("cancelei-sem-reembolso", { ...base, motivo: "loja-cancelou" }).alternativas, "devolucao-oferta"));
  const pix = d("cancelei-sem-reembolso", { motivo: "defeito", dataCancelamento: HOJE, meio: "pix", contato: "nao" });
  assert.ok(temId(pix.alternativas, "devolucao-defeito") && temId(pix.avisos, "pix-boleto"));
  assert.ok(!pix.links.some((l) => l.href === "/calculadoras/cobranca-indevida"));
  assert.match(pix.resumo, /cancelada hoje/);
});

test("loja não troca: sem defeito na loja física não há obrigação, salvo se anunciou; com defeito, conserto primeiro", () => {
  assert.deepEqual(ids("loja-nao-troca", { motivo: "gosto" }), ["motivo", "onde", "anunciou", "recebimento"]);
  assert.deepEqual(ids("loja-nao-troca", { motivo: "defeito" }), ["motivo", "onde", "durabilidade", "recebimento"]);
  const fisica = { motivo: "gosto", onde: "loja", anunciou: "nao", recebimento: "2026-10-25" };
  assert.equal(d("loja-nao-troca", fisica).situacao, "sem-obrigacao");
  assert.equal(d("loja-nao-troca", { ...fisica, anunciou: "sim" }).situacao, "troca-anunciada");
  assert.equal(d("loja-nao-troca", { ...fisica, onde: "internet" }).situacao, "dentro-dos-7-dias");
  const comDefeito = d("loja-nao-troca", { motivo: "defeito", onde: "internet", durabilidade: "duravel", recebimento: "2026-09-01" });
  assert.equal(comDefeito.situacao, "defeito-conserto");
  assert.equal(comDefeito.problema, "loja-nao-troca");
});

test("loja sumiu e golpe: prazo de 80 dias do MED só no Pix", () => {
  const sumiu = d("loja-sumiu", { meio: "pix", pagamento: "2026-10-01", dados: "nao", marketplace: "nao" });
  assert.equal(prazo(sumiu, "med").ate, "2026-12-20");
  assert.ok(temId(sumiu.alternativas, "med") && temId(sumiu.avisos, "sem-dados"));
  assert.deepEqual(sumiu.integracoesFuturas, ["gerador-de-reclamacao", "simulador-golpe-pix"]);
  assert.equal(prazo(d("loja-sumiu", { meio: "cartao", pagamento: "2026-10-01", dados: "sim", marketplace: "nao" }), "med"), undefined);
  const golpe = d("golpe", { meio: "pix", pagamento: "2026-10-26", avisouBanco: "nao" });
  assert.equal(golpe.situacao, "pix");
  assert.ok(temId(golpe.avisos, "avise-agora"));
  const antigo = d("golpe", { meio: "pix", pagamento: "2026-08-01", avisouBanco: "sim" });
  assert.equal(antigo.situacao, "pix-fora-do-med");
  assert.ok(temId(antigo.avisos, "med-passou"));
  assert.ok(temId(d("golpe", { meio: "boleto", pagamento: "2026-10-20", avisouBanco: "sim" }).alternativas, "avisar-banco"));
});

test("outro problema: sem perguntas, direitos básicos", () => {
  assert.deepEqual(ids("outro", {}), []);
  assert.equal(d("outro", {}).alternativas.length, 4);
});

test("validação: datas impossíveis, futuras e respostas fora da lista", () => {
  const recebimento = perguntasDoFluxo("defeito").find((p) => p.id === "recebimento");
  assert.equal(validarResposta(recebimento, "2026-02-30", HOJE), "Data inválida.");
  assert.equal(validarResposta(recebimento, "2026-10-27", HOJE), "A data não pode ser depois de hoje.");
  assert.equal(validarResposta(recebimento, "nao-sei", HOJE), "Informe a data.");
  assert.equal(validarResposta(recebimento, "", HOJE), "Informe a data.");
  const prometida = perguntasDoFluxo("nao-chegou").find((p) => p.id === "prometida");
  assert.equal(validarResposta(prometida, "2026-12-01", HOJE), null);
  assert.equal(validarResposta(prometida, "nao-sei", HOJE), null);
  const pagou = perguntasDoFluxo("nao-chegou")[0];
  assert.equal(validarResposta(pagou, "<script>", HOJE), "Escolha uma opção.");
  const r = diagnosticar("nao-chegou", { pagou: "talvez" }, HOJE);
  assert.equal(r.ok, false);
});

test("respostas de perguntas escondidas não mudam o diagnóstico", () => {
  const a = d("desistir", { onde: "loja" });
  const b = d("desistir", { onde: "loja", tipo: "produto", chegou: "nao", pedido: "recusado" });
  assert.deepEqual(a, b);
});

test("toda fonte citada existe e toda frase de prazo tem fonte", () => {
  const casos = [
    ["nao-chegou", naoChegou],
    ["defeito", defeito],
    ["golpe", { meio: "pix", pagamento: "2026-10-20", avisouBanco: "sim" }],
    ["cancelei-sem-reembolso", { motivo: "atraso", dataCancelamento: "2026-10-01", meio: "cartao", naFatura: "nao", contato: "nao" }],
  ];
  for (const [p, r] of casos) {
    const diag = d(p, r);
    for (const f of fontesDoDiagnostico(diag)) assert.ok(FONTES[f], f);
    for (const pr of diag.prazos) assert.ok(pr.fontes.length > 0, pr.id);
    for (const l of diag.links) assert.match(l.href, /^\/(artigos|calculadoras)\/[a-z0-9-]+$/);
  }
});

// Auditoria de 09/12/2026: o 7º dia em fim de semana ou feriado nacional passa para o
// 1º dia útil seguinte (Procon-SP, perguntas frequentes, item 27; feriados nacionais da
// Lei 662/1949, Lei 6.802/1980 e Lei 14.759/2023)
test("desistir: 7º dia no sábado ou no feriado vai para o 1º dia útil", () => {
  const base = { onde: "internet", tipo: "produto", chegou: "sim", especial: "nao", pedido: "nao" };
  const em = (recebimento, hoje) => {
    const res = diagnosticar("desistir", { ...base, recebimento }, hoje);
    assert.equal(res.ok, true, JSON.stringify(res.erros));
    return res.diagnostico;
  };
  // Recebeu 26/12/2026: o 7º dia é sábado, 02/01/2027; vai para segunda, 04/01/2027
  const sabado = em("2026-12-26", "2027-01-04");
  assert.equal(sabado.situacao, "dentro-dos-7-dias");
  assert.equal(prazo(sabado, "arrependimento").ate, "2027-01-04");
  assert.match(prazo(sabado, "arrependimento").texto, /02\/01\/2027.*sábado/);
  assert.equal(em("2026-12-26", "2027-01-05").situacao, "fora-dos-7-dias");
  // Recebeu 18/12/2026: o 7º dia é o Natal (sexta); sábado e domingo; vai para 28/12
  const natal = em("2026-12-18", "2026-12-26");
  assert.equal(prazo(natal, "arrependimento").ate, "2026-12-28");
  assert.match(prazo(natal, "arrependimento").texto, /feriado nacional/);
  // 20/11 (Lei 14.759/2023) e 12/10 (Lei 6.802/1980) também
  assert.equal(prazo(em("2026-11-13", "2026-11-14"), "arrependimento").ate, "2026-11-23");
  assert.equal(prazo(em("2026-10-05", "2026-10-06"), "arrependimento").ate, "2026-10-13");
  // Dia útil: nada muda
  assert.equal(prazo(em("2026-12-01", "2026-12-08"), "arrependimento").ate, "2026-12-08");
  assert.doesNotMatch(prazo(em("2026-12-01", "2026-12-08"), "arrependimento").texto, /dia útil/);
});

// Auditoria de 09/12/2026: em "a loja não quer trocar", a pessoa já pediu a troca; o prazo
// do art. 26 fica obstado até a resposta negativa (§ 2º, I) e, no defeito oculto, conta de
// quando ele apareceu (§ 3º). Não dá para dizer "já passou" contando só da entrega.
test("loja não troca com defeito: não declara o prazo vencido contando da entrega", () => {
  const diag = d("loja-nao-troca", { motivo: "defeito", onde: "internet", durabilidade: "duravel", recebimento: "2026-06-01" });
  const p = prazo(diag, "reclamacao");
  assert.ok(!p.passou, p.texto);
  assert.match(p.texto, /§ 2º/);
  assert.match(p.texto, /apareceu/);
});

test("desistir fora dos 7 dias: o plano não fala mais de devolução por arrependimento", () => {
  const fora = d("desistir", { onde: "internet", tipo: "produto", chegou: "sim", recebimento: "2026-10-16", especial: "nao", pedido: "nao" });
  assert.equal(fora.situacao, "fora-dos-7-dias");
  assert.ok(!fora.plano.some((p) => /arrependimento|estorno/.test(p)), fora.plano.join(" | "));
});

test("desistir de serviço: sem textos de produto (recebimento, frete, embalagem)", () => {
  const servico = d("desistir", { onde: "telefone", tipo: "servico", contratacao: "2026-10-20", pedido: "recusado" });
  const textos = [...servico.alternativas, ...servico.avisos].map((i) => i.texto).concat(servico.plano).join(" | ");
  assert.doesNotMatch(textos, /recebimento|frete|embalagem|Devolva o produto/);
  assert.match(textos, /contratação/);
});

test("defeito nos 7 dias com produto essencial: o resumo não promete 30 dias de conserto", () => {
  const r = { onde: "internet", recebimento: "2026-10-24", durabilidade: "duravel", quando: "logo", essencial: "sim", tentativa: "nao-reclamei", marketplace: "nao" };
  const res = diagnosticar("defeito", r, HOJE);
  if (!res.ok) return assert.fail(JSON.stringify(res.erros));
  assert.equal(res.diagnostico.situacao, "dentro-dos-7-dias");
  assert.doesNotMatch(res.diagnostico.resumo, /têm 30 dias para consertar/);
  assert.match(res.diagnostico.resumo, /troca, o dinheiro de volta ou o abatimento/);
});

// Auditoria QA de 09/12/2026: a data do defeito escondida (a pessoa trocou para "logo que
// chegou") não pode travar o diagnóstico com erro de uma pergunta que nem aparece.
test("defeito: data do defeito escondida não conta na checagem de ordem", () => {
  const r = diagnosticar("defeito", { durabilidade: "duravel", recebimento: "2026-10-01", quando: "logo", dataDefeito: "2026-09-01", tentativa: "nao-reclamei", essencial: "nao", marketplace: "nao" }, HOJE);
  assert.ok(r.ok, JSON.stringify(r.erros));
});

test("loja sumiu com Pix fora dos 80 dias: avisa que o MED passou e não manda contestar agora", () => {
  const antigo = d("loja-sumiu", { meio: "pix", pagamento: "2026-07-01", dados: "sim", marketplace: "nao" });
  assert.ok(temId(antigo.avisos, "med-passou"));
  assert.ok(!antigo.plano.some((p) => /agora/.test(p)), antigo.plano.join(" | "));
});

test("cancelei hoje: diz 'hoje', não 'há 0 dias'", () => {
  const hoje = d("cancelei-sem-reembolso", { motivo: "defeito", dataCancelamento: HOJE, meio: "pix", contato: "nao" });
  assert.doesNotMatch(hoje.resumo, /há 0 dias/);
  assert.match(hoje.resumo, /hoje/);
});

// Auditoria de 21/12/2026
test("golpe por Pix depois dos 80 dias: não recomenda o MED", () => {
  const g = d("golpe", { meio: "pix", pagamento: "2026-08-01", avisouBanco: "nao" });
  assert.equal(temId(g.alternativas, "med"), false);
  assert.equal(temId(d("golpe", { meio: "pix", pagamento: "2026-10-20", avisouBanco: "nao" }).alternativas, "med"), true);
});

test("loja não quer trocar: pergunta onde comprou e, na loja física, não oferece os 7 dias", () => {
  for (const motivo of ["defeito", "diferente"]) {
    const r = { motivo, recebimento: "2026-10-24", durabilidade: "duravel", oQue: "outro" };
    assert.ok(ids("loja-nao-troca", r).includes("onde"), motivo);
    const loja = d("loja-nao-troca", { ...r, onde: "loja" });
    assert.equal(temId(loja.alternativas, "arrependimento"), false, motivo);
    assert.equal(prazo(loja, "arrependimento"), undefined, motivo);
    assert.notEqual(loja.situacao.endsWith("dentro-dos-7-dias"), true, motivo);
    assert.ok(temId(d("loja-nao-troca", { ...r, onde: "internet" }).alternativas, "arrependimento"), motivo);
  }
});

test("defeito antes da chegada: erro já na pergunta da data", () => {
  const q = perguntasDoFluxo("defeito").find((p) => p.id === "dataDefeito");
  assert.match(validarResposta(q, "2026-10-01", HOJE, { recebimento: "2026-10-10" }), /antes de o produto chegar/);
  assert.equal(validarResposta(q, "2026-10-12", HOJE, { recebimento: "2026-10-10" }), null);
});

test("estorno no cartão: o Decreto 7.962 (art. 5º, § 3º) só na desistência", () => {
  const base = { meio: "cartao", dataCancelamento: "2026-10-10", naFatura: "nao", contato: "nao" };
  for (const motivo of ["loja-cancelou", "defeito", "outro"]) {
    const e = d("cancelei-sem-reembolso", { ...base, motivo }).alternativas.find((a) => a.id === "estorno-cartao");
    assert.ok(e, motivo);
    assert.doesNotMatch(e.texto, /desistência/, motivo);
    assert.ok(!e.fontes.includes("decreto7962"), motivo);
  }
  const arr = d("cancelei-sem-reembolso", { ...base, motivo: "arrependimento" });
  assert.match(arr.alternativas.find((a) => a.id === "estorno-cartao").texto, /desistência/);
});

test("produto essencial: a alternativa não manda esperar 30 dias", () => {
  const e = d("defeito", { recebimento: "2026-09-01", quando: "logo", durabilidade: "duravel", essencial: "sim", tentativa: "aguardando", marketplace: "nao" });
  const alt = e.alternativas.find((a) => a.id === "troca-reembolso-abatimento");
  assert.doesNotMatch(alt.texto, /Sem conserto em 30 dias/);
  assert.match(alt.texto, /18, § 3º/);
});

// Auditoria de 02/01/2027
test("defeito já reclamado: o prazo de reclamar não aparece como vencido (CDC, art. 26, § 2º, I)", () => {
  for (const tentativa of ["aguardando", "conserto", "passou-30", "recusou"]) {
    const p = prazo(d("defeito", { durabilidade: "duravel", recebimento: "2026-06-01", quando: "logo", tentativa, essencial: "nao", marketplace: "nao" }), "reclamacao");
    assert.equal(p.passou, false, tentativa);
    assert.match(p.texto, /já reclamou/, tentativa);
  }
  const p = prazo(d("defeito", { durabilidade: "duravel", recebimento: "2026-06-01", quando: "logo", tentativa: "nao-reclamei", essencial: "nao", marketplace: "nao" }), "reclamacao");
  assert.equal(p.passou, true);
});

test("defeito e diferente: nos 7 dias, pergunta onde comprou; na loja física, sem arrependimento (CDC, art. 49)", () => {
  const base = { durabilidade: "duravel", recebimento: "2026-10-24", quando: "logo", tentativa: "nao-reclamei", essencial: "nao", marketplace: "nao" };
  assert.ok(ids("defeito", base).includes("onde"));
  assert.ok(!ids("defeito", { ...base, recebimento: "2026-09-01" }).includes("onde"));
  const loja = d("defeito", { ...base, onde: "loja" });
  assert.notEqual(loja.situacao, "dentro-dos-7-dias");
  assert.ok(!prazo(loja, "arrependimento"));
  assert.ok(!loja.alternativas.some((a) => /7 dias/.test(a.nome ?? a.texto ?? "")));
  assert.equal(d("defeito", { ...base, onde: "internet" }).situacao, "dentro-dos-7-dias");
  const dif = { oQue: "modelo", recebimento: "2026-10-24", contato: "nao", marketplace: "nao" };
  assert.ok(ids("diferente", dif).includes("onde"));
  const difLoja = d("diferente", { ...dif, onde: "loja" });
  assert.equal(difLoja.situacao, "oferta");
  assert.ok(!prazo(difLoja, "arrependimento"));
  assert.equal(d("diferente", { ...dif, onde: "internet" }).situacao, "dentro-dos-7-dias");
});

test("desistência pedida e recusada, respondida depois dos 7 dias: o que vale é a data do pedido (CDC, art. 49)", () => {
  const r = d("desistir", { onde: "internet", tipo: "produto", chegou: "sim", recebimento: "2026-10-10", especial: "nao", pedido: "recusado" });
  assert.notEqual(r.titulo, "O prazo de 7 dias para desistir já passou");
  assert.match(r.resumo, /data em que você pediu/);
  assert.equal(d("desistir", { onde: "internet", tipo: "produto", chegou: "sim", recebimento: "2026-10-10", especial: "nao", pedido: "nao" }).titulo, "O prazo de 7 dias para desistir já passou");
});

test("diferente já reclamado por escrito: o prazo de reclamar não aparece como vencido", () => {
  const p = prazo(d("diferente", { oQue: "modelo", recebimento: "2026-08-01", contato: "sim", marketplace: "nao" }), "reclamacao");
  assert.equal(p.passou, false);
  assert.equal(prazo(d("diferente", { oQue: "modelo", recebimento: "2026-08-01", contato: "nao", marketplace: "nao" }), "reclamacao").passou, true);
});

test("plano e resumo seguem o que a pessoa já fez (defeito reclamado, banco avisado)", () => {
  const def = d("defeito", { durabilidade: "duravel", recebimento: "2026-09-01", quando: "logo", tentativa: "aguardando", essencial: "nao", marketplace: "nao" });
  assert.ok(!def.plano.some((l) => l.startsWith("Reclame com a loja por escrito")));
  const golpe = d("golpe", { meio: "pix", pagamento: "2026-10-25", avisouBanco: "sim" });
  assert.ok(!golpe.plano.some((l) => l.startsWith("Avise o banco agora")));
  assert.ok(d("golpe", { meio: "pix", pagamento: "2026-10-25", avisouBanco: "nao" }).plano.some((l) => l.startsWith("Avise o banco agora")));
});

test("produto essencial com prazo de reclamar vencido: o título manda conferir o prazo", () => {
  const r = d("defeito", { durabilidade: "nao-duravel", recebimento: "2026-08-01", quando: "logo", tentativa: "nao-reclamei", essencial: "sim", marketplace: "nao" });
  assert.equal(r.situacao, "prazo-a-verificar");
});

test("nos 7 dias adiados pelo feriado, o resumo não diz 'há menos de 7 dias'", () => {
  const r = d("defeito", { durabilidade: "duravel", recebimento: "2026-10-24", onde: "internet", quando: "logo", tentativa: "nao-reclamei", essencial: "nao", marketplace: "nao" });
  assert.doesNotMatch(r.resumo, /há menos de 7 dias/);
});
