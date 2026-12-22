# Simulador: direitos por voo atrasado ou cancelado 2026 (`/calculadoras/simulador-direitos-voo-atrasado-cancelado`)

Publicado em 27/10/2026, a pedido do Renato ("Prompt mestre — Simulador de direitos do
passageiro aéreo 2026"), sem os prints do Google. Ferramenta `simulador-voo`
(`src/components/simulador-voo.tsx`); motor em `src/lib/voo/` (`regras.ts` com vigências e
fontes; `diagnostico.ts` com perguntas, espera, diagnóstico por categoria e despesas);
testes em `tests/voo.test.mjs`.

## Por que existe

Busca principal do prompt: `direitos voo atrasado`. Secundárias: `voo cancelado direitos`,
`voo atrasado 4 horas`, `voo atrasado indenização`, `direitos do passageiro ANAC`, `voo
cancelado reembolso`, `bagagem extraviada direitos`, `overbooking direitos`, `assistência
material voo atrasado`, `companhia aérea não ofereceu alimentação`. Sem volume confirmado.
Pico: dezembro e janeiro.

**Canibalização (risco alto):** o artigo `/artigos/voo-atrasado-ou-cancelado` (21/10) já
mira "voo atrasado ou cancelado direitos". A página do simulador mira a intenção de
ferramenta ("simule", "simulador"), resume cada assunto e manda ao artigo; o artigo linka o
simulador no lead. Acompanhar no Search Console qual URL o Google escolhe para
`direitos voo atrasado`; se as duas disputarem, avaliar canonical ou reforçar a diferença.

## Prints recebidos

Nenhum para o simulador. A printar: `simulador direitos voo atrasado`, `voo atrasado 4
horas`, `companhia aérea não ofereceu alimentação`, `overbooking direitos`.

| print | conteúdo | onde entrou |
|---|---|---|

## Fontes confirmadas (27/10/2026)

| fato | fonte | tipo |
|---|---|---|
| Res. 400 aplica-se ao transporte regular doméstico e internacional | Res. 400, art. 1º (cópia oficial Procon-GO) | oficial |
| Alteração programada: aviso de 72 h; > 30 min (doméstico) / > 1 h (internacional) sem concordância; falha de informação → assistência + 3 alternativas | art. 12 | oficial |
| Limite de 1.131 DES e declaração especial de valor | art. 17 | oficial |
| Requisitos do passageiro (documento, horário, visto, vacinas); descumprimento autoriza negar embarque | art. 18 | oficial |
| Informação imediata, atualização a cada 30 min, motivo por escrito (até 24/11/2026) | art. 20 original | oficial |
| Alternativas à escolha do passageiro: atraso > 4 h, cancelamento, preterição, conexão perdida por causa do transportador; oferta imediata se souber antes | art. 21 | oficial |
| Preterição; voluntário com compensação negociada não é preterição; compensação imediata de 250/500 DES | arts. 22 a 24 | oficial |
| Atraso/cancelamento ≠ alteração programada | art. 25 | oficial |
| Assistência: original > 1 h comunicação, > 2 h alimentação, > 4 h hospedagem com pernoite + traslado, a bordo com portas abertas; morador; PNAE; cessa com reembolso ou reacomodação de conveniência | art. 27 original | oficial |
| Desde 26/10/2026: assistência "no território nacional"; > 2 h alimentação (crédito, refeição ou equivalente); > 4 h hospedagem com pernoite + transporte; morador; PNAE; sem comunicação; 25-A, 25-B, 26 par. único, 27-A, 27-B (reembolso de despesas em 7 dias) | Res. 813/2026 (texto compilado ANAC) | oficial |
| Vigência: art. 20 novo em 25/11/2026; resto em 26/10/2026 | Res. 819/2026, publicada em 26/10/2026 | oficial |
| Reacomodação, reembolso (7 dias, integral ou proporcional), crédito só com concordância | arts. 28 a 31 | oficial |
| Bagagem: protesto imediato; 7/21 dias; indenizar em 7 dias; avaria em 7 dias; despesas fora do domicílio; item frágil | arts. 32 a 34 | oficial |
| Dano extrapatrimonial depende de prova do prejuízo | CBA, art. 251-A | oficial |
| Força maior no atraso: mau tempo com restrição do controle do espaço aéreo, infraestrutura, autoridade | CBA, art. 256, § 1º, II e § 3º | oficial |
| Convenções prevalecem nos danos materiais (Tema 210); não nos morais (Tema 1.240) | STF, notícias oficiais | oficial |

## Regras do motor

- Espera = horário de saída (ou "agora") − previsto, ambos na hora local do aeroporto de
  partida: o fuso do aparelho não entra. Saída antes do previsto = 0. Cancelamento e
  outros fluxos usam faixas de espera.
- Marcos "superior a": 61 min, 121 min, 241 min. Regime pela data do voo (< 26/10/2026:
  original com comunicação; ≥: Res. 813). Informação: regra antiga até 24/11/2026.
- Hospedagem: pernoite e não morador; morador → transporte até casa; PNAE → sem exigir
  pernoite; sem pernoite → aviso.
- Território: partida do exterior → sem a assistência da ANAC, com aviso; voo só no
  exterior → fora do alcance (sem informação nem assistência); saída do Brasil → vale.
- Categorias separadas: informação, assistência, alternativas, reembolso, ressarcimento,
  compensação, indenização.
- Preterição só com apresentação no horário e documentos; voluntário, documentação e
  atraso do passageiro não são preterição.
- Conexão: mesma reserva e causa do transportador → alternativas; reservas separadas →
  aviso; motivo do passageiro → sem obrigação.
- Despesas: soma por categoria do que o usuário declara; texto deixa claro que não é valor
  devido.

## Correção no artigo de voo (27/10/2026)

A Res. 819/2026, publicada em 26/10/2026, adiou para 25/11/2026 as novas regras de
informação (art. 20). O artigo dizia que tudo valia desde 26/10. Corrigido: lead, lista do
que mudou, descrição, fontes. Também saiu a afirmação de que a assistência vale "a bordo
com portas abertas" como regra atual: o novo caput do art. 27 não repete a frase; o artigo
agora diz isso e manda pedir a assistência assim mesmo.

## Pendente

- **Da auditoria de 22/12/2026, aplicado:** fluxo "outro" com a regra de informação em vigor; avisos de espera e da regra antiga só onde há espera (não em bagagem, alteração e cancelamento avisado antes); saída ou "agora" no futuro recusada; "no dia do voo" com data futura recusado; PNAE de voos até 25/10/2026 com idoso, gestante, lactante e criança de colo (Res. 400 original, art. 27, § 2º, e Res. 280, art. 3º); conexão perdida no fluxo do atraso só com a mesma reserva (art. 21, IV); fonte da Res. 400 trocada pelo texto compilado da ANAC; página: cancelamento avisado antes do dia, força maior com a ressalva do art. 256, § 3º, extravio "de imediato", FAQ das 4 horas com território nacional e morador.
- **Da auditoria de 22/12/2026, sem fonte que decida:** (D1) cancelamento avisado na véspera, com menos de 72 horas: alteração programada (art. 12) ou contingência (art. 21, II, com assistência)? o art. 25 só diz que contingências "ocorrem na data do voo"; (D2) voo previsto para 25/10 que atrasou até 26/10: a simulação usa a regra da data prevista; (D3) reservas separadas: se a primeira companhia ainda deve assistência pela espera do segundo bilhete; (D4) pessoa com deficiência que mora na cidade: § 1º (transporte até casa) ou § 2º (hotel)?; (D5) agência: "responde junto" pode ser forte, a responsabilidade de quem só vendeu varia nos tribunais; (D6) "de graça": o novo caput do art. 27 tirou "gratuitamente"; (D7) assistência no exterior para voos até 25/10/2026.
- **Da auditoria de 22/12/2026, uso e texto para a próxima:** perguntas feitas e não usadas (conexão no cancelamento, alternativas oferecidas quando não é crédito, diferença de horário com aviso de menos de 72 horas, fluxo inteiro em "entre outros países", assistência entre 1 e 2 horas no regime novo); texto de alimentação no regime antigo ("refeição ou voucher individual"); frase do art. 27-B em alteração programada; prazos de bagagem na categoria "Informação"; cartão de reembolso integral sem condição no aviso de mais de 72 horas; crédito sem o art. 31, § 1º; prazo para processar (CBA, art. 317, 2 anos; CDC, art. 27, 5 anos); aviso de prazo de 7/21 dias vencido no extravio; art. 27-A; mensagens de data e hora ("Informe a data" num campo de data e hora); contador de perguntas que muda; "atrasou e acabou cancelado e"; "168 h" sem dias; Enter não avança; link do Consumidor.gov.br com 18 px; resumo copiado sem condições e fontes.

- ~~Texto compilado oficial da Res. 400 com as alterações~~: resolvido na auditoria de
  10/12/2026. O compilado da Res. 813 na ANAC confirma que o novo caput do art. 27 não repete
  "a bordo com portas abertas" e que o § 2º do art. 20 (motivo por escrito) continua.
- Voo até 25/10/2026 com espera num aeroporto no exterior (auditoria de 10/12/2026): o art. 27
  original não tinha o limite "no território nacional", mas não diz como a assistência se
  aplica fora do Brasil. Sem fonte que decida, o simulador não lista a assistência nesse caso
  e avisa isso na tela. Pista: orientação da ANAC ou decisão do STJ sobre o art. 27 original
  em aeroporto estrangeiro.
- Valor do DES em reais: não embutido (muda todo dia).
- Achados baixos do QA de 10/12/2026, sem correção por ora: datas implausíveis aceitas ("já
  saiu" até 2 dias no futuro; cancelamento "no dia" com data em 2027); perguntas que não mudam
  o resultado ("o que a companhia ofereceu" entre 1 e 2 horas no regime novo ou com espera no
  exterior; "aceitou" e "viagem com conexão" no cancelamento; as perguntas do voo entre outros
  países); o botão vira "Continuar" quando aparece uma pergunta nova e o total de perguntas
  muda; extravio sem aviso de prazo vencido (o art. 32 não diz de quando conta).
- Limites de indenização de bagagem no internacional (Convenção de Montreal): não
  embutidos; o texto manda ao tratado aplicável.
- Prazo para ação (CBA 2 anos x CDC 5 anos; STF Tema 1.240 para dano moral): não
  incluído no simulador.
- Regras de outros países (por exemplo, União Europeia): fora do alcance.

## Decisões

- Uma pergunta por tela; checklist e despesas só no resultado, sem guardar nada.
- Sem SoftwareApplication (sem avaliações reais); Article, FAQPage e BreadcrumbList.
- AdSense só automático, sem bloco manual (mesma limitação das outras ferramentas).
- Auditoria de 10/12/2026:
  - cancelamento avisado antes do dia do voo (com mais ou menos de 72 horas) é alteração
    programada (Res. 400, art. 25: atraso e cancelamento são contingências "na data do voo";
    art. 12, § 1º): outro voo ou reembolso integral, sem o "outro transporte" e sem o
    reembolso proporcional do art. 30, que é só de atraso, cancelamento no dia e preterição;
  - pergunta nova na conexão perdida em viagem internacional: onde a pessoa está esperando,
    porque desde 26/10/2026 a assistência é "no território nacional" (art. 27, Res. 813);
  - pergunta da pessoa com deficiência também no cancelamento, na conexão e na preterição
    (art. 27, § 2º, que vale para todos os casos do art. 26);
  - voo entre outros países: só o aviso, sem cartões de direito (a Res. 400 vale para o
    transporte doméstico e o internacional que sai do Brasil ou chega a ele, art. 1º);
  - reembolso de despesas do art. 27-B: escrito como opção da companhia ("poderá adotar"),
    só para voos desde 26/10/2026 com espera no Brasil;
  - bagagem: o art. 32, § 2º não diz de quando conta o prazo de 7/21 dias; a tela diz isso e
    mostra a data contando do desembarque só como referência;
  - Juizado: até 40 salários mínimos (Lei 9.099, art. 3º, I), sem advogado até 20 (art. 9º),
    lido na Câmara em 10/12/2026 (o Planalto não abriu);
  - QA: a faixa "quanto tempo esperou" só vale no atraso que virou cancelamento (resposta
    velha não manda mais nas perguntas); motivo do passageiro (conexão ou embarque negado)
    sem cartão de gastos nem de indenização; conexão em reservas separadas mostra a informação
    e a assistência do voo que atrasou; voo que não atrasou não diz "atraso de 0 min" nem abre
    alternativas pela conexão; bagagem danificada avisa quando o prazo de 7 dias passou; voo
    entre outros países com plano próprio, sem Consumidor.gov.br e Juizado; foco volta ao
    "Adicionar despesa" ao remover uma despesa; "regras revisadas em 10/12/2026".

## Analytics

`voo_simulador_visualizado`, `voo_simulador_iniciado`, `voo_tipo_problema` (problema),
`voo_etapa_concluida` (problema, etapa, id da pergunta), `voo_resultado_exibido`
(problema, situação), `voo_despesas_calculadas` (problema), `voo_pdf_gerado`,
`voo_compartilhamento` (canal), `voo_artigo_clicado` (destino). Nunca horários, rotas,
valores ou reservas.

## Testes

19 testes: fluxos e perguntas, atraso até 1 h, marcos de 1/2/4 h (61/121/241 min), regime
anterior com comunicação, hospedagem (pernoite, morador, PNAE), assistência oferecida e não
oferecida, espera com virada de dia e fuso, conexão (mesma reserva, separadas, passageiro),
cancelamento com antecedência e no dia, preterição nacional/internacional/voluntário/
documentação, bagagem 7/21 dias e despesas, avaria em 7 dias, alteração de horário,
território, força maior, informação antes e depois de 25/11, validação de datas e opções,
despesas e fontes. Playwright a 320 px com axe nas perguntas de cada tipo, no resultado,
nas despesas e na preterição.

## Para medir

A partir de 10/11/2026: `direitos voo atrasado`, `voo atrasado 4 horas`, `companhia aérea
não ofereceu alimentação`, `overbooking direitos`; comparar com o artigo de voo.
