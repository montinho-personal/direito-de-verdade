# Simulador: direitos em compras online (`/calculadoras/simulador-direitos-compras-online`)

Publicado em 26/10/2026, a pedido do Renato ("Prompt mestre — Simulador de direitos em
compras online"), sem os prints do Google. Ferramenta `simulador-compras-online`
(`src/components/simulador-compras-online.tsx`); motor em `src/lib/compras-online/`
(`regras.ts` com fontes e data de revisão; `diagnostico.ts` com perguntas e diagnóstico);
testes em `tests/compras-online.test.mjs`.

## Por que existe

Busca principal: `direitos em compras online`. Secundárias do prompt: `produto não
entregue o que fazer`, `comprei pela internet e não recebi`, `produto com defeito comprado
online`, `prazo para devolução de compra online`, `loja não quer devolver dinheiro`,
`direito de arrependimento 7 dias`, `compra cancelada sem reembolso`, `produto diferente
do anunciado`. Sem volume confirmado. Pico: Black Friday (27/11/2026) e Natal.

**Canibalização:** cada secundária já tem artigo próprio (compra-nao-chegou,
produto-com-defeito, direito-de-arrependimento, loja-cancelou-pedido,
loja-e-obrigada-a-trocar-produto, estorno-cartao-de-credito, propaganda-enganosa). A
página do simulador mira só a busca ampla (`direitos em compras online`), resume cada
assunto em um parágrafo e manda para o artigo; os H2 não repetem os títulos dos artigos.
Usei `/calculadoras/...`, padrão das ferramentas do site, e não `/simulador-...` na raiz.

## Prints recebidos

Em `prints/simulador-direitos-compras-online/`. Os prints de `comprei pela internet e
não recebi` (27/10/2026) foram para o artigo `compra-nao-chegou`, que é a página dessa busca; AnswerThePublic `compra online` já
recebido em 23/10 (ver doc do arrependimento).

| print | conteúdo | onde entrou |
|---|---|---|
| Google `simulador de compras online`, autocompletar (27/10/2026) | juego · supermercado online · mercado livre · mercado pago · mercado · com desconto · com cartão de crédito | nada: a busca é de compra fictícia, jogo ou mercado, não de direitos |
| Google, visão geral de IA | "simuladores de dopamina" (compras fictícias, Comprei Nada, DopaminaShop), jogos de e-commerce, simuladores de parcelamento | confirma a intenção diferente; nada entrou |
| Google, "Outras pessoas pesquisaram" (2 prints) | precificação de produtos, Comprei Nada, sites de dopamina, preço de venda, Sebrae, preço de custo; simulador de supermercado, de mercado, de preço de venda; calculadora do Remessa Conforme (gov.br) nos resultados | nada; o resultado do gov.br é sobre imposto de importação, já coberto pela [calculadora de taxa de importação](taxa-de-importacao.md) |
| AnswerThePublic `simulador de compras online` (27/10/2026), em `prints/simulador-direitos-compras-online/answerthepublic/` | motores de busca: só 2 termos ("supermercado online", 10/mês; "juego", 0). PAA: apps de compras, lista de supermercado, melhor site para comprar, site mais barato, marketplaces. Modelos de IA: planejar gastos, comparar preços, frete, parcelas, roupa e móveis virtuais | nada; confirma que a busca não é de direitos e tem volume quase nulo |
| AnswerThePublic `direitos em compras online`, motores de busca (27/10/2026) | só "direitos do consumidor em compras online" (50/mês, Google e Bing) | `titulo`, `tituloSeo`, `descricao` e o primeiro H2 com "direitos do consumidor em compras online" |
| AnswerThePublic, PAA | Qual o direito do consumidor quando compra um produto? · O que diz o artigo 49? · Tenho direito de me arrepender de uma compra presencial? · artigos 35, 39, 42, 43, 51 e 54 · garantia mínima · quando cabe indenização | H2 do arrependimento virou "O que diz o artigo 49 do CDC sobre o arrependimento?"; FAQ da compra presencial; os outros artigos do CDC ficam nos artigos próprios (oferta, cobrança indevida, nome sujo) |
| AnswerThePublic, modelos de IA | cancelar antes do envio · garantia · prazos de devolução · entrega atrasada · fraudes · trocar por outro modelo · reembolso · produto diferente do anúncio · produto digital · preço diferente da loja física · onde reclamar | FAQ "Posso cancelar uma compra online antes do envio?" (artigo 49: prazo da compra ou do recebimento); o resto já está nos H2 e nos artigos linkados. Saiu da FAQ a pergunta do conserto (já respondida no H2 do defeito) |
| Google `direitos em compras online`, "As pessoas também perguntam" (27/10/2026) | O que diz a lei sobre compras online? · Tenho direito a reembolso em compras online? · O que diz o artigo 42 do consumidor? · Qual o prazo de garantia para compras online? | H2 "O que diz a lei sobre compras online?" (era "Quais são os direitos..."); H2 "Tenho direito a reembolso em compras online?" (era "Como pedir o reembolso"), com o "de imediato" do artigo 49; H2 "Qual o prazo de garantia para compras online?" (era "Comprei online e veio com defeito"); FAQ do artigo 42 |
| Google, "Outras pessoas pesquisaram" (3 prints) | compras pela internet direito do consumidor · compra não entregue · arrependimento de compra online 30 dias · produto com defeito o que fazer · prazo para reembolso · cancelamento antes da entrega · cancelamento pelo fornecedor · direito do consumidor cancelar compra · Reclame Aqui · deveres das empresas | FAQ "7 ou 30 dias?" (substituiu "Posso cancelar qualquer compra a qualquer momento?"); "antes da entrega" já na FAQ do envio; "pelo fornecedor" já linka `loja-cancelou-pedido`. Reclame Aqui: fora (não é canal oficial) |
| Google, visão geral de IA (2 prints) | CDC e Decreto 7.962; artigo 49 com 7 dias corridos; reembolso total com o frete, e o frete da devolução por conta da empresa; garantia do artigo 26 | confirma o texto; frete da devolução entrou na lista do H2 da lei e saiu da FAQ |
| Concorrentes nos prints | TRT4 "Compras pela Internet: Saiba quais são os seus direitos"; Procon-ES | ninguém tem simulador nem diagnóstico por caso; mantido o "Simulador Grátis" no título |

## Fontes confirmadas

| fato | fonte | tipo |
|---|---|---|
| Oferta obriga e integra o contrato | CDC, art. 30 (Câmara, normaatualizada) | oficial |
| Recusa da oferta: cumprimento, equivalente ou rescisão com restituição e perdas e danos | CDC, art. 35 | oficial |
| Deixar de estipular prazo é prática abusiva | CDC, art. 39, XII | oficial |
| Arrependimento: 7 dias da assinatura ou do recebimento, fora do estabelecimento; devolução imediata e atualizada | CDC, art. 49 | oficial |
| Vício: solidariedade, 30 dias para sanar, troca/restituição/abatimento; uso imediato em produto essencial ou se a troca de partes comprometer | CDC, art. 18, §§ 1º e 3º | oficial |
| Disparidade com embalagem ou publicidade é vício; quantidade | CDC, arts. 18 e 19 | oficial |
| Falsificado é impróprio | CDC, art. 18, § 6º, II | oficial |
| 30/90 dias; da entrega ou do aparecimento do vício oculto; reclamação obsta | CDC, art. 26 | oficial |
| Garantia legal independe de termo | CDC, art. 24 | oficial |
| Responsabilidade solidária de quem causou o dano | CDC, arts. 7º, par. único, e 25, § 1º | oficial |
| Site deve mostrar CNPJ, endereço, despesas, prazo de entrega, restrições | Decreto 7.962/2013, art. 2º | oficial |
| Confirmar pedido e reclamação; resposta em até 5 dias | Decreto 7.962, art. 4º, V, VI e parágrafo único | oficial |
| Arrependimento pelo mesmo canal; cancela contratos acessórios; estorno no cartão; confirmação imediata | Decreto 7.962, art. 5º | oficial |
| Decreto 11.034 (SAC, 7 dias, suspensão de cobrança) só para serviços regulados pelo Poder Executivo federal | Decreto 11.034/2022, art. 1º | oficial |
| Não entrega é descumprimento de oferta; cancelamento imediato | Procon-SP, compras pela internet | oficial |
| Plataformas respondem solidariamente | Procon-SP, 26/02/2026 | oficial |
| Sem frete de devolução; não exige embalagem lacrada | Procon-SP, Guia de Comércio Eletrônico | oficial |
| 7 dias corridos, a partir do dia seguinte | Procon-SP, perguntas frequentes | oficial |
| Personalizados, sob encomenda e perecíveis podem ficar fora | Procon-SC (entendimento, não lei) | oficial |
| Vício oculto na vida útil, depois da garantia | STJ, notícia de 11/04/2022 | oficial |
| MED: pedido em até 80 dias; análise em 7 dias; sem BO prévio | Banco Central, Guia do MED | oficial |
| Consumidor.gov.br: 10 dias para a empresa responder | Consumidor.gov.br | oficial |
| Juizado até 20 SM sem advogado | Lei 9.099/1995 | oficial |

## Fluxos e regras

- **Não chegou:** pagou? → meio → data prometida (ou "não sei" → o prazo passou?) → novo
  prazo (só se atrasou) → rastreio → contato → marketplace. Situações: sem pagamento, no
  prazo (o dia prometido ainda está no prazo), sem prazo informado, atrasado (art. 35).
- **Defeito:** durável? → recebimento → quando apareceu → data do defeito (oculto) →
  tentativa de solução → essencial? → marketplace. 7 dias do arrependimento; 30/90 dias
  da entrega ou do defeito (na dúvida, 30); conserto de 30 dias; escolha imediata se
  essencial; aviso de prazo talvez vencido (sem conclusão, cita o STJ da vida útil).
- **Diferente do anúncio:** o que veio → recebimento → contato → marketplace. Art. 30, 35,
  18 e 19; 7 dias.
- **Desistir:** onde comprou (loja física encerra o fluxo) → produto ou serviço → chegou?
  → data → personalizado/perecível → já pediu. 7 dias corridos do recebimento ou da
  contratação; antes de chegar, pode desistir. A exceção do Procon-SC vira aviso, não
  negativa.
- **Cancelei e não recebi:** motivo → data → meio → ainda na fatura? → já cobrou. Fundamento
  conforme o motivo (49, 18 ou 35); cartão: Decreto 7.962, art. 5º, § 3º; liga à
  calculadora de cobrança indevida quando a compra seguiu na fatura ou no cartão.
- **Loja não troca:** motivo → (sem defeito) onde e se anunciou troca; (defeito)
  durabilidade → recebimento. Sem defeito na loja física: sem obrigação legal, salvo troca
  anunciada; online: 7 dias; com defeito: conserto antes da troca.
- **Loja sumiu:** meio → data → CNPJ e endereço no site → marketplace. MED de 80 dias no Pix.
- **Golpe:** meio → data → avisou o banco. MED no Pix; contestação no cartão; BO.
- **Outro:** sem perguntas; direitos básicos e canais.

## Integrações

- Publicadas: calculadora de cobrança indevida (cancelei e não recebi, no cartão ou com a
  compra na fatura). A calculadora e o artigo `compra-nao-chegou` linkam o simulador.
- Futuras, sem link (campo `integracoesFuturas` do motor): Gerador de Reclamação ao
  Fornecedor (não chegou, defeito, diferente, desistir, cancelei, loja sumiu) e Simulador de
  Golpe do Pix (golpe e loja sumiu com Pix).

## Analytics

`simulador_compras_visualizado`, `_iniciado`, `_problema_selecionado` (problema),
`_etapa_concluida` (problema, número da etapa, id interno da pergunta), `_resultado`
(problema, situação), `_compartilhado` (canal: copiar, whatsapp, imprimir, ferramenta),
`_cta_clicado` (problema, destino). Nunca datas nem respostas. A desistência por etapa
sai de `_etapa_concluida`.

## Testes

26 testes em `tests/compras-online.test.mjs` (8 da auditoria de 09/12/2026: dia útil, loja não troca, desistir fora do prazo e de serviço, produto essencial, data escondida, MED vencido na loja sumida, cancelado hoje): perguntas visíveis por fluxo, prazos (7
dias, 30/90, oculto, MED 80), dia limite, exceções, combinações, validação de datas e de
respostas fora da lista, respostas escondidas sem efeito, fontes existentes. Playwright a
320 px: axe sem violação no início, nas perguntas, no resultado; foco no título de cada
pergunta; eventos sem dados pessoais.

## Pendente

- **Exceções ao arrependimento:** só entendimento de Procon; não há regra na lei. Rever se
  sair norma ou tese do STJ.
- **Produto essencial:** o CDC não lista; o simulador não decide.
- **Dias corridos nos 30/90 dias:** escolha conservadora, o CDC não diz. O 7º dia do arrependimento já passa para o dia útil seguinte (Procon-SP, perguntas frequentes, item 27, desde 09/12/2026); para os 30/90 dias do art. 26 que acabam em feriado, nenhuma fonte lida diz o mesmo.
- **Da auditoria de 09/12/2026, sem fonte que decida:** loja que recusou o conserto tratada como "não consertou em 30 dias" (art. 18, § 1º); arrependimento de serviço contado só da contratação (o art. 49 fala em "assinatura ou ato de recebimento"); site estrangeiro e marketplace sem regra específica lida; feriado estadual ou municipal fora da conta do dia útil (só os nacionais das Leis 662/1949, 6.802/1980 e 14.759/2023).
- **Da auditoria de 09/12/2026, uso, para a próxima:** a ordem das datas (defeito antes do recebimento) só é conferida no fim, não na própria pergunta; rádios sem `aria-invalid` (o erro já fica ligado ao grupo pelo `aria-describedby`); avisos de "copiado" se acumulam; o total de perguntas muda no caminho ("1 de 5" vira "de 7").
- **Da auditoria de 09/12/2026 (ordem das datas):** **aplicado em 21/12/2026**, a data do defeito é conferida na própria pergunta.
- **Da auditoria de 21/12/2026, sem fonte que decida:**
  - sábado e domingo tratados como dia sem expediente no 7º dia (CC 132, § 1º, só fala em feriado; o Procon-SP, item 27, fala em "quando não há expediente do fornecedor", e loja online pode atender no fim de semana): manter, ou dizer "se possível, peça até o 7º dia";
  - 30/90 dias do art. 26 terminando em domingo dão "já passou", enquanto o 7º dia passa para o dia útil: a diferença não é explicada no resultado;
  - produto diferente do anunciado: se a reclamação pela oferta (art. 35) também fica presa aos 30/90 dias do art. 26 é discutido; o simulador usa o prazo menor;
  - loja que oferece crédito ou vale em vez do dinheiro: sem pergunta nem texto (arrependimento e art. 35, III / 18, § 1º, II dão direito ao dinheiro);
  - produto comprado no exterior: o Procon-SP (item 26) diz que o representante da marca no Brasil conserta em 30 dias; o simulador não trata;
  - ano "0020" dá "Data inválida" em vez de "Confira o ano"; o total de perguntas muda com as respostas; em "a loja não quer trocar" com defeito, o plano manda reclamar por escrito sem perguntar se a pessoa já reclamou.
- **Auditoria de 02/01/2027 (especialista em consumidor, 40 execuções; QA, 158 execuções), aplicado:**
  - defeito já reclamado ("esperando", "conserto", "mais de 30 dias", "recusou") e diferente já reclamado por escrito: o prazo de reclamar deixou de aparecer como "Já passou" e diz que o que vale é a data da reclamação (CDC, art. 26, § 2º, I, lido no Planalto);
  - defeito e diferente: nova pergunta "Onde a compra foi feita?", só enquanto os 7 dias estão abertos; na loja física, sem título, alternativa nem prazo de desistência (art. 49; a auditoria de 21/12 tinha corrigido só a "loja não quer trocar");
  - desistência pedida e recusada (ou sem resposta), respondida depois dos 7 dias: título "confira a data do seu pedido", com a regra de que conta a data do pedido (art. 49), no lugar de "o prazo já passou";
  - plano do defeito segue a resposta "já tentou resolver?"; golpe com o banco já avisado não manda "avise o banco agora";
  - produto essencial com prazo de reclamar possivelmente vencido: o título manda conferir o prazo, em vez de garantir a escolha;
  - "chegou há menos de 7 dias" trocado por "ainda está no prazo de 7 dias" (o prazo pode ter sido adiado pelo feriado).
- **Auditoria de 02/01/2027, sem fonte que decida (para o Renato):** 30 ou 90 dias que terminam em feriado nacional (hoje, 01/01/2027) dão "já passou", enquanto o 7º dia passa para o dia útil (CC 132, § 1º, fala em feriado; nenhuma fonte lida diz se vale para a decadência do CDC).
- **Auditoria de 02/01/2027, para a próxima:** "a loja não quer trocar" por gosto, pela internet, fora dos 7 dias, não pergunta quando a troca foi pedida (mesma lógica da desistência); "a loja não quer trocar" com defeito não pergunta se o produto é essencial nem marketplace; cancelado há 40 dias repete "responder em até 5 dias"; entrega no prazo com Pix ou boleto leva o aviso de golpe; rastreio "entregue" com a entrega no prazo mantém o título "no prazo"; quem não pagou recebe "comprovante de pagamento" nos documentos; golpe com cartão ou boleto pergunta a data do pagamento sem usá-la; o erro de data impossível só aparece ao sair do campo inteiro; o anel de foco (`ring-gold/60`) fica em cerca de 1,7:1 de contraste (WCAG 1.4.11 pede 3:1; vale para o site todo); valores do Juizado em reais de 2027 (R$ 34.860 e R$ 69.720) poderiam entrar no texto.
- **Marketplace:** citado o Procon-SP; não há tese repetitiva do STJ lida.
- **AdSense:** só anúncios automáticos; sem espaço manual reservado (mesma limitação das
  outras calculadoras).

## Decisões

- 27/10/2026: os prints de `simulador de compras online` mostram que quem busca isso quer
  compra fictícia ("sites de dopamina"), jogo ou precificação de produto, não direitos do
  consumidor. A página **não** mira essa busca: o `tituloSeo` continua começando por
  "Direitos em Compras Online", e o texto não muda (sem subir `atualizadoEm`).
- 27/10/2026, com o AnswerThePublic de `direitos em compras online`: `tituloSeo`
  "Direitos do Consumidor em Compras Online: Simulador Grátis" (58), a única variação
  com volume. Sem os prints do Google dessa busca, o título pode mudar de novo.

- Uma pergunta por tela, com a contagem que se ajusta às respostas.
- SoftwareApplication fora (sem avaliação real; mesmo motivo da cobrança indevida).
- Correção paralela: o Decreto 11.034 (SAC) estava citado como regra geral na calculadora de
  cobrança indevida, no artigo de cobrança indevida e no "como reclamar no Procon"; agora
  vale só para serviços regulados pelo governo federal, e as lojas online têm 5 dias pelo
  Decreto 7.962.

## Para medir

A partir de 09/11/2026: `direitos em compras online`, `simulador direitos do consumidor`,
`comprei pela internet e não recebi o que fazer`. No GA4: problema mais escolhido e a etapa
com mais abandono.
