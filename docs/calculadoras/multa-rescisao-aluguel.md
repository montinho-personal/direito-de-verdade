# Calculadora: multa por quebra de contrato de aluguel 2026 (`/calculadoras/multa-rescisao-aluguel`)

Publicada em 27/10/2026, a pedido do Renato ("Prompt mestre — Calculadora de multa por
quebra de contrato de aluguel 2026"), sem os prints do Google. Ferramenta
`calculadora-multa-aluguel` (`src/components/calculadora-multa-aluguel.tsx` e
`src/components/aluguel/textos.tsx`); motor em `src/lib/aluguel/multa.ts`; testes em
`tests/multa-aluguel.test.mjs`, com referência em `tests/referencia/multa_aluguel.py`.

## Por que existe

Busca principal: `calculadora multa rescisão aluguel`. Secundárias do prompt: `multa
quebra contrato aluguel`, `como calcular multa de aluguel`, `multa proporcional aluguel`,
`sair antes do fim do contrato`, `multa de 3 aluguéis proporcional`, `quebra de contrato
de locação`, `multa aluguel 30 meses`, `transferência de trabalho multa aluguel`,
`rescisão contrato aluguel inquilino`. Sem volume confirmado.

**Canibalização:** o artigo `/artigos/multa-contrato-de-aluguel` (23/10) mira a dúvida
informativa ("multa de contrato de aluguel", "quando não paga"). A calculadora mira a
ferramenta ("calculadora", "como calcular", "proporcional"): seções curtas e link para o
artigo no aprofundamento (aviso, vistoria, caução, fiador). O artigo agora linka a
calculadora (atualizadoEm 27/10). URL no padrão `/calculadoras/...`.

## Prints recebidos

Primeira revisão com o **Google SEO Research Lab** (16/11/2026): página de resultados salva no
Chrome do Renato e lida pelo laboratório; o autocompletar veio da tentativa de coleta automática
(bloqueada pelo Google logo depois). Evidências em `prints/multa-rescisao-aluguel/`: o JSON com o
que foi lido da página (sem o HTML bruto, que traz dados da sessão) e o recorte do autocompletar.
As outras duas buscas vieram pelo **SerpApi** (Google Brasil, São Paulo, sem personalização), já sem print: JSON de cada uma na mesma pasta.

| print | conteúdo | onde entrou |
|---|---|---|
| `calculadora multa rescisão aluguel`, autocompletar | rescisão contrato aluguel · rescisão aluguel · **rescisória** · aluguel **proporcional** | `tituloSeo` "Calculadora de multa de rescisão de aluguel proporcional"; FAQ "Qual a fórmula da multa rescisória do aluguel?" |
| "As pessoas também perguntam" | não apareceu nessa busca | — |
| visão geral de IA | fórmula proporcional; exemplo R$ 2.000, 30 meses, restam 12 → R$ 2.400; exceção da transferência; cita Pilota Imóveis e Imobiliária Razão | não é fonte; confirma a fórmula e a exceção que a página já tinha. O site não é citado |
| "Outras pessoas pesquisaram" | como calcular 12 meses · 30 meses · quanto é de 12 meses · de 6 meses · lei do inquilinato · multa proporcional aluguel · quinto andar · rescisão de contrato de trabalho | H3 "Quanto é a multa em contrato de 12, 30 ou 6 meses?"; H2 renomeado "Multa de rescisão do contrato de aluguel: o que diz a Lei do Inquilinato?"; link para a calculadora de rescisão trabalhista (quem buscou a multa do contrato de trabalho). "quinto andar" (marca): fora |
| orgânicos (9) | imobiliárias com calculadora (Razão, CG Tecnologia, HouseUp, Alluxsi, Pilota, Primeiro Plano, Frias Neto, Rafael Sieiro) e um vídeo do YouTube; o site não está entre eles | `descricao` diz o que só a nossa tem: conta pelas datas, meses incompletos e quando não há multa |

| `multa proporcional aluguel`, autocompletar (SerpApi) | lei do inquilinato art · como calcular · artigo · lei · **jurisprudência** · cláusula · rescisória · contratual · rescisão antecipada | H3 "O que diz a jurisprudência sobre a multa proporcional?" (o parágrafo do STJ, que já existia) |
| `multa proporcional aluguel`, PAA | pedido de desocupação · reajuste após 3 anos · **Pode cobrar 20% de multa por quebra de contrato?** · O que diz o artigo 42 da Lei do Inquilinato? | FAQ "Pode cobrar multa de 20% ou 30%...?" (art. 4º e CC 413, já conferidos). Desocupação e reajuste: outros assuntos (há artigo de reajuste). Art. 42: sem texto conferido nesta pesquisa, fora (Pendente) |
| `multa proporcional aluguel`, visão de IA | proporcional ao tempo restante (art. 4º); fórmula; dispensas. Fontes: Feldmann Advocacia, Frias Neto, Imobiliária Razão, Crédito Real, Jusbrasil, QuintoAndar, Tecnisa, redes sociais | não é fonte; o site não é citado |
| `multa de 3 aluguéis proporcional`, autocompletar | nenhuma sugestão (busca longa) | — |
| `multa de 3 aluguéis proporcional`, PAA | Como calcular a multa do contrato de locação? · artigo 42 · **A multa contratual de 30% é abusiva?** · Estou devendo 3 meses de aluguel | cálculo já é H2; 30% na FAQ dos percentuais; dívida de aluguel/despejo: fora do escopo da calculadora |
| `multa de 3 aluguéis proporcional`, visão de IA | exemplo R$ 1.000, 30 meses, sai no 10º mês → R$ 2.000; dispensas, inclusive "problemas estruturais que o locador se recuse a consertar" | não é fonte. A dispensa por problema estrutural **não entrou**: não está no art. 4º lido (Pendente) |
| `multa de 3 aluguéis proporcional`, outras pesquisas | calculadora de multa de aluguel · 12, 30 e 6 meses · calcular multa rescisória · lei do inquilinato art | confirmam o H3 de 12, 30 e 6 meses e o título |
| orgânicos das duas | Lei do Inquilinato comentada, Jusbrasil, escritórios, imobiliárias, Instagram/Facebook; 1º lugar em `multa de 3 aluguéis proporcional` é uma calculadora de escritório | o site não aparece no top 8 de nenhuma |

As contas novas (R$ 6.000 ÷ 6, 12 e 30; metade do prazo; 2 meses restantes) são aritmética
sobre o art. 4º, já conferido; nenhum fato novo.

## Fontes confirmadas

Lei 8.245/1991, texto atualizado da Câmara baixado em 27/10/2026 (arts. 3º, 4º, 6º, 8º, 9º,
22, 23, 25, 37, 38, 46, 47, 48, 54-A, 56, 57 lidos).

| fato | fonte | tipo |
|---|---|---|
| Durante o prazo, locador não reaver; locatário devolve pagando multa pactuada proporcional ao período cumprido, ou a judicialmente estipulada | art. 4º, caput (redação da Lei 12.744/2012) | oficial |
| Dispensa da multa: transferência pelo empregador, privado ou público, para outra localidade, notificação escrita de 30 dias | art. 4º, par. único | oficial |
| Prazo indeterminado: aviso escrito de 30 dias; sem aviso, um mês de aluguel e encargos | art. 6º | oficial |
| Venda: comprador denuncia com 90 dias, salvo prazo determinado + cláusula de vigência averbada | art. 8º | oficial |
| Desfazimento: acordo, infração, falta de pagamento, reparos urgentes | art. 9º | oficial |
| ≥ 30 meses escrito: fim de pleno direito; prorrogação após 30 dias; denúncia com 30 dias | art. 46 | oficial |
| < 30 meses: prorrogação automática; retomada só nos incisos | art. 47 | oficial |
| Built to suit: multa convencionada até a soma dos aluguéis a receber | art. 54-A, § 2º | oficial |
| Não residencial: fim de pleno direito; prorrogação; denúncia com 30 dias | arts. 56 e 57 | oficial |
| Caução em dinheiro até 3 aluguéis, em poupança | art. 38, § 2º | oficial |
| Recibo discriminado; devolver no estado recebido; contas de consumo do locatário; IPTU do locador salvo contrato | arts. 22, VI e VIII; 23, III e VIII | oficial |
| Redução da multa excessiva ou de obrigação cumprida em parte | Código Civil, art. 413 | oficial |
| Abatimento proporcional ao período cumprido; multa compensatória também no despejo | STJ, REsp 1.906.869 (notícia 15/07/2022) | oficial |
| Redução por equidade, não proporcionalidade matemática (shopping) | STJ, notícia 28/05/2018 | oficial |
| Juizado até 40 SM; sem advogado até 20 | Lei 9.099/1995 | oficial |

## Fórmula e regras do motor

- Multa integral = aluguéis × aluguel (em décimos, aceita 2,5) ou valor fixo.
- Proporcional = integral × tempo restante ÷ prazo total, uma divisão só, arredondada ao
  centavo no fim.
- Tempo em meses e fração de mês: meses completos (mesmo dia do mês; 31 vira o último dia
  do mês curto) + dias que sobram ÷ dias daquele mês do contrato. Datas no mesmo dia dão
  meses exatos (exemplo do prompt: 10 de 30 → R$ 2.000).
- Desfechos: proporcional; sob medida (mín. entre multa e aluguéis restantes); transferência
  (só com empregador + outra localidade + aviso escrito de 30 dias; qualquer "não"/"não sei"
  → proporcional com aviso); prazo terminou (sem multa); prorrogado (aviso de 30 dias; sem
  aviso, até 1 aluguel + encargos mensais informados); acordo (valor combinado); sem multa no
  contrato (sem número: juiz); outra cláusula (sem conversão automática); retomada pelo
  proprietário (sem fórmula do inquilino; orientação dos arts. 4º, 8º, 9º, 46, 47, 57);
  descumprimento (proporcional só como referência, depende do juiz).
- Encargos: aluguéis, condomínio, IPTU (se do inquilino pelo contrato), contas, outros,
  menos já pagos; separados da multa; total pode indicar crédito; caução nunca descontada.

## Testes

18 testes (3 da auditoria de 09/12/2026: contrato de 30 meses que acaba sem aviso, não residencial, término inclusivo; 1 do descumprimento depois do prazo): referência Python com frações exatas (9 casos: exemplo do prompt e do artigo,
mês incompleto, 31/01, saída no 1º e no último dia, valor fixo com arredondamento, prazo de
1 mês, valores extremos de 10 anos e R$ 1 milhão), aluguéis e fixo, prazo em meses,
encerrado/prorrogado/sem aviso, transferência completa e incompleta, indeterminado,
retomada (46 e 47), acordo, cláusula sem proporção, sem multa, sob medida, descumprimento,
multa zerada e alta, encargos e crédito, datas inválidas, meses incompletos. Playwright a
320 px com axe em todas as etapas e nos desfechos principais.

## Pendente

- O STJ não fixa a forma exata de contar meses incompletos; a fração por dias do mês é
  escolha da calculadora, explicada na página.
- Multa para o proprietário que pede o imóvel durante o prazo: depende do contrato; a
  calculadora só orienta.
- Despejo por falta de pagamento: multa compensatória depende do juiz (STJ admite).
- Lei 8.245, art. 42 (PAA): **aplicado em 18/11/2026**, H3 "O que diz o artigo 42 da Lei do Inquilinato?" (texto conferido na Câmara; aluguel adiantado na locação sem garantia, art. 20).
- Dispensa da multa por defeito grave do imóvel não consertado (visão de IA): sem fonte lida; seria descumprimento do locador (art. 22), a confirmar com jurisprudência.
- "O juiz pode reduzir" (anotado em 08/12/2026): **aplicado em 09/12/2026** no aviso "multa-alta", na FAQ desta página e no artigo da multa de aluguel ("deve ser reduzida", CC art. 413).
- **Da auditoria de 09/12/2026, sem fonte que decida:**
  - contagem de meses que terminam no fim do mês (31/01 a 28/02): a página usa dias do mês; o CC art. 132, § 3º, fala em vencimento "no dia de igual número", sem regra para a fração. **Parte aplicada em 21/12/2026:** o fim do contrato e os aniversários mensais agora seguem o § 3º (sem dia igual, vence no dia seguinte: 31/01 + 1 mês = 01/03; 29/02/2028 + 12 meses = 01/03/2029); a fração do mês incompleto continua por dias, sem fonte que decida;
  - término escrito como inclusivo (15/01/2026 a 14/07/2028): a fração dá 29,97 meses e a multa difere em centavos (3 × R$ 2.000 com 18 meses restantes: R$ 3.597,33 em vez de R$ 3.600,00); a regra dos 30 meses já tolera 1 dia, a conta não;
  - contrato de menos de 30 meses devolvido poucos dias depois do fim sem aviso: a prorrogação é automática (art. 47) e a calculadora mostra o mês do art. 6º; nenhuma fonte lida diz se o mês vale nos primeiros dias;
  - locação sob medida (art. 54-A) com transferência pelo empregador: a lei não diz se a dispensa do art. 4º, parágrafo único, se aplica;
  - teto do CC art. 412 (multa não pode passar a obrigação principal) não é conferido; só o aviso de multa alta.

- **Da auditoria de 21/12/2026 (QA), aplicado:** o tempo que falta passou a ser contado nas datas mensais do próprio contrato (prazo menos cumprido). Antes, contado da devolução, o início em 29, 30 ou 31 com saída no fim de um mês curto somava mais que o prazo (31/01/2026 a 31/01/2027, saída 28/02/2026, 3 × R$ 2.000: R$ 5.548,39; agora R$ 5.517,24). Também: aviso e encargos não são mais perguntados na falta de pagamento e no pedido do proprietário (o motor não os usa); o resumo copiado leva as exceções. Ficam para depois: a locação sob medida sem multa no contrato mostra o título sem valor; a transferência com "Não sei" e sem multa perde o aviso de transferência incompleta.
- **Da auditoria de 21/12/2026 (especialista em locação):** os quatro itens acima (término inclusivo, mês do art. 6º nos primeiros dias, sob medida com transferência, teto do CC 412) continuam sem fonte que decida; a calculadora mantém a escolha atual. Texto corrigido: a FAQ da fórmula agora diz que a conta por meses é a leitura usual do art. 4º e que o juiz pode reduzir de outro jeito (CC 413); o artigo do advogado imobiliário em Barueri dizia "reduzida proporcionalmente ao tempo que falta" (invertido) e passou a "cobrada na proporção do tempo que falta".

- **Auditoria de 02/01/2027 (especialista em inquilinato e financeira, 19 casos à mão; QA, cerca de 240 execuções e 200 mil casos do motor), aplicado:**
  - "prazo restante" com mais dias do que o mês ("7 meses e 45 dias", "8 meses e 51 dias") no término inclusivo: os dias que passam do mês viram mais um mês ("8 meses e 15 dias", "9 meses e 20 dias", contados no calendário da devolução); o valor já estava certo;
  - memória de cálculo com a fração em 6 casas (com 2, R$ 6.000 × 0,03 ÷ 12 dava R$ 15,00, e a tela, R$ 16,13);
  - multa em aluguéis fracionados parte do valor exato, não do integral arredondado (2,5 × R$ 1.000,01, metade do prazo: R$ 1.250,02 → R$ 1.250,01), como a página já dizia ("arredondado só no fim");
  - meio centavo exato arredondava para baixo em ponto flutuante (R$ 5.000,01 pela metade: R$ 2.500,00 → R$ 2.500,01);
  - prazo em meses com ponto ou vírgula ("12.5" virava 125 meses sem aviso): agora pede número inteiro;
  - aviso de multa alta também na multa em valor fixo acima de 3 aluguéis (CC, art. 413);
  - concordância: "1 mês cumprido", "falta 1 dia", "÷ 1 mês";
  - texto: a frase do pós-prazo separava mal o aviso de 30 dias (art. 6º, locação prorrogada) do fim sem aviso (arts. 46 e 56); "transferência para outra localidade" no item das saídas sem multa; "Regras revisadas" e o rodapé da ferramenta passaram a 02/01/2027.
- **Auditoria de 02/01/2027, sem fonte que decida (para o Renato):** devolução no 31º dia depois do fim, sem aviso, no contrato de 30 meses ou mais (art. 46, § 1º, diz "mais de trinta dias"; a ferramenta tolera até 30).
- **Auditoria de 02/01/2027, para a próxima:** pergunta do aviso de 30 dias feita e ignorada quando "o contrato já terminou" com devolução antes do fim e no contrato de 30 meses ou mais devolvido até 30 dias depois; acordo digitado e não mostrado no caso da transferência; "Confira os campos marcados" no plural com um campo só; data de término impossível que volta marcada depois de desmarcar "prazo em meses"; ano fora de 1990 a 2087 só diz "Data inválida"; prazo "0" pede "informe o prazo"; Enter não avança; foco não vai ao primeiro campo com erro; campos que seguem vermelhos depois de voltar e trocar a situação; "já pagos" maior que o total mostra R$ 0,00 sem a nota; FAQ diz que os meses contam "da entrega das chaves até o fim", e o motor conta prazo menos cumprido.

## Decisões

- Perguntas da etapa 4 só quando mudam a conta (transferência, aviso, prorrogação, acordo,
  encargos). "Prazo determinado?" sai das datas, não de uma pergunta.
- Texto exato do prompt sobre o valor efetivamente devido no resultado proporcional.
- Sem SoftwareApplication (sem avaliações reais); Article, FAQPage e BreadcrumbList.
- AdSense só automático, sem bloco manual (mesma limitação das outras calculadoras).

## Analytics

`multa_aluguel_visualizada`, `_iniciada`, `_tipo_selecionado` (perfil, situação),
`_resultado` (perfil, situação, desfecho), `_pdf`, `_compartilhamento` (canal),
`_artigo_clicado` (destino). Nunca valores ou datas.

## Para medir

A partir de 10/11/2026 (revisão de 16/11: medir de novo a partir de 30/11): `calculadora multa rescisão aluguel`, `calculadora multa rescisória aluguel`, `multa aluguel 12 meses`, `multa proporcional aluguel`,
`multa de 3 aluguéis proporcional`, `multa aluguel 30 meses`. Conferir se a calculadora e o
artigo não disputam a mesma busca no Search Console.
