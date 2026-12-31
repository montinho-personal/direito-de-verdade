# Calculadora: juros abusivos 2026 (`/calculadoras/juros-abusivos`)

Publicada em 27/10/2026, a pedido do Renato ("Prompt mestre — Calculadora de juros
abusivos 2026"), sem os prints do Google. Ferramenta `calculadora-juros-abusivos`
(`src/components/calculadora-juros-abusivos.tsx` e `src/components/juros/textos.tsx`);
motor em `src/lib/juros/` (`financeiro.ts`, `modalidades.ts`, `analise.ts`); médias do
BC em `src/lib/juros/series-bcb.ts`, geradas por `scripts/atualizar-taxas-bcb.mjs`;
testes em `tests/juros.test.mjs` com referência em `tests/referencia/juros.py`.

## Por que existe

Busca principal: `calculadora de juros abusivos`. Secundárias do prompt: `como saber se
juros são abusivos`, `juros abusivos financiamento veículo`, `calculadora de juros
financiamento`, `taxa média Banco Central financiamento`, `juros abusivos empréstimo
pessoal`, `como calcular juros de empréstimo`, `revisão de contrato bancário`, `comparar
taxa de juros com Banco Central`. Sem volume confirmado. O site não tinha nada sobre juros
bancários: sem risco de canibalização. URL no padrão `/calculadoras/...`, não
`/calculadora-juros-abusivos` na raiz.

## Prints recebidos

Arquivos em `prints/juros-abusivos/` (16/11/2026). Revisão no mesmo dia.

| print | conteúdo | onde entrou |
|---|---|---|
| `calculadora de juros abusivos`, autocompletar (1) | gratuito · consignado · financiamento · financiamento de veículos · banco central · online grátis · empréstimo clt · online | `tituloSeo` "Calculadora de juros abusivos grátis: compare com o BC"; `descricao` com empréstimo, consignado e financiamento; consignado CLT na tabela de médias |
| visão geral de IA (2) | Calculadora do Cidadão do BCB; calculadoras de escritórios e da Defensoria; "não há teto único"; limites do rotativo, cheque especial e consignado INSS | não é fonte; confirma o método e os limites que a página já tinha |
| PAA (3) | Como calcular se o juros está abusivo? · Quanto fica 30 mil financiado em 48 vezes? · Quanto vou pagar de juros em um empréstimo de R$ 20 mil? · Juros de 15% ao mês são abusivos? | H2 "Quanto fica 30 mil financiado em 48 vezes?" e "Quanto vou pagar de juros em um empréstimo de R$ 20 mil?" (exemplos de conta, Price, às médias de ago/2026); 15% no H2 da taxa abusiva |
| "Outras pessoas pesquisaram" (4, 5) | banco central · online grátis · financiamento de veículos · revisional · consignado · empréstimo pessoal · defensoria · Calculadora do Cidadão · juros compostos | já cobertos (modalidades, médias); revisional e Defensoria no "Como reclamar" |
| `como saber se juros são abusivos`, autocompletar (6) | meus juros · juros cobrados · do financiamento · do empréstimo · do banco · online | H2 "O que são juros abusivos?" virou "Como saber se os juros são abusivos?" |
| visão geral de IA (7) | comparar taxa e CET com a média; "1,5x, 2x ou mais"; tetos; venda casada | o múltiplo **não entrou**: o STJ não fixou múltiplo (Teses 48); o texto diz isso |
| PAA (8) | Qual taxa de juros é considerada abusiva? · É legal cobrar juros de 2% ao mês? · 10% ao mês é abusiva? · 15% ao mês? | H2 "Qual taxa de juros é considerada abusiva? (2%, 10% ou 15% ao mês)", comparando cada uma com as médias de ago/2026 e os limites legais |
| "Outras pessoas pesquisaram" (9, 10) | consultar banco central · estou pagando juros abusivos no financiamento/empréstimo · quanto é considerado abusivo · como tirar juros abusivos · consignado · Procon resolve juros abusivos? | FAQ "O Procon resolve juros abusivos?" |
| `taxa média banco central financiamento`, autocompletar (11) | veículo · de juros · imobiliário · 2023 · 2022 | H2 "Qual a taxa média de juros do Banco Central hoje?" com a tabela; anos antigos: a calculadora usa o mês da contratação, desde 2011 |
| visão geral de IA (12) | veículos ~1,96% a.m.; imobiliário 10,26% a 15% + TR (MySide); 0,87% a.m. | não é fonte; a tabela usa as séries do SGS (veículos 1,97% em ago/2026); faixas da MySide fora |
| PAA (13) | Qual a média de taxa de financiamento? · imóveis no Banco Central? · veículo? · taxa média hoje? | mesma tabela, com imobiliário de mercado e regulado e nota do indexador |
| "Outras pessoas pesquisaram" (14, 15) | tabela de taxas dos bancos · financiamento de veículos 2026 · moto · consulta taxa média · histórico · aquisição de veículo pessoa física | tabela + link ao portal de dados abertos. Taxa por banco e moto: fora (a página compara com a média da modalidade, não ranqueia bancos) |

Contas dos exemplos (Price, parcela = V·i/(1−(1+i)^−n), arredondada ao centavo, total =
parcela × n, sem IOF), às médias de out/2026 desde 07/12/2026: 30.000 × 1,97% × 48 =
R$ 972,09 (total 46.660,32); 20.000 × 6,54% × 24 = R$ 1.673,97 (juros 20.175,28);
20.000 × 1,76% × 24 = R$ 1.028,89 (juros 4.693,36). Até 06/12 os totais vinham da parcela sem
arredondar (46.660,51), o que não batia com 48 × 972,09. Taxas anuais efetivas = (1+i)^12 − 1
sobre os valores de `series-bcb.ts`.

## Dados do Banco Central

Séries do SGS, taxa média mensal (% a.m.) das novas operações de pessoas físicas,
ponderada pelas concessões. Nomes e páginas conferidos no catálogo de dados abertos do BC
em 27/10/2026; valores baixados de api.bcb.gov.br; dados até ago/2026. **Atualizado em 07/12/2026: dados até out/2026** (o BC revisou 25463 jun e jul/2026, 7,56 → 7,57 e 7,45 → 7,48, e 25466 ago/2026, 3,79 → 3,78).

| modalidade | série |
|---|---|
| Empréstimo pessoal | 25464, crédito pessoal não consignado |
| Consignado INSS / privado / público / não sei | 25468 / 25466 / 25467 / 25469 (total) |
| Veículo | 25471, aquisição de veículos |
| Imobiliário: taxa regulada / de mercado | 25498 / 25497 (recursos direcionados); "não sei" não compara |
| Cartão rotativo | 25477 |
| Parcelamento de fatura | 25478, cartão parcelado |
| Cheque especial | 25463 |
| Outro | sem comparação |

- Recorte em mar/2011 (início da metodologia atual) para todas; antes disso, "referência
  indisponível". Mês do contrato ainda sem média: usa a última divulgada por até 3 meses,
  com aviso; depois, não compara. Nunca troca de modalidade.
- **Atualização:** `node scripts/atualizar-taxas-bcb.mjs` depois de cada divulgação mensal do
  BC (o script confere formato, buracos e início; se algo falhar, não reescreve). O
  `npm test` confere pontos da série. Sem consulta ao BC em tempo de execução (o site é
  estático e o CORS da API não é garantido): o "cache" é o arquivo versionado.

## Fontes confirmadas

| fato | fonte | tipo |
|---|---|---|
| Juros acima de 12% a.a., por si só, não indicam abusividade | STJ, Súmula 382; JT 48, tese 4 (Tema 25) | oficial |
| Taxa acima da média, por si só, não configura abusividade | STJ, JT 48, tese 8 | oficial |
| Revisão em situações excepcionais, abusividade cabalmente demonstrada | STJ, JT 48, tese 12 (Tema 27); REsp 1.061.530 | oficial |
| Sem prova da taxa: média do BC, salvo se a cobrada for mais vantajosa | Súmula 530 (Tema 233) | oficial |
| Juiz não reconhece de ofício abusividade de cláusula bancária | Súmula 381 (Tema 36) | oficial |
| Anual > 12× mensal basta para a taxa efetiva anual | Súmula 541 (Temas 246/247) | oficial |
| Capitalização inferior à anual desde 31/03/2000, se pactuada | Súmula 539 | oficial |
| Instituições financeiras fora da Lei de Usura; administradoras de cartão são IF | JT 48, teses 15 e 17; Súmula 283 | oficial |
| Taxa diária na capitalização diária: Tema 1.474 afetado, processos suspensos | STJ, notícia 19/10/2026 | oficial |
| CET: definição, fórmula, taxa anual, informar antes e no contrato | Res. CMN 4.881/2020, arts. 1º a 8º | oficial |
| Cheque especial: até 8% a.m., desde 06/01/2020 | Res. CMN 4.765/2019, art. 3º | oficial |
| Rotativo e parcelamento da fatura: encargos até 100% do valor original, dívidas desde 03/01/2024 | Secom/Presidência 03/01/2024 (Lei 14.690/2023) | oficial |
| Proibida tarifa de liquidação antecipada | Res. CMN 3.516/2007, art. 1º | oficial |
| Redução proporcional dos juros na quitação antecipada | CDC, art. 52, § 2º | oficial |
| Relatório de empréstimos (Registrato/SCR), gratuito, gov.br prata/ouro | gov.br, serviço do BC | oficial |
| Reclamação no BC: banco responde em até 10 dias úteis | gov.br, serviço do BC | oficial |

## Pendente (revisão humana)


- **Auditoria de 31/12/2026 (especialista em consumidor e matemática financeira + QA), aplicado:** médias do BC atualizadas com `scripts/atualizar-taxas-bcb.mjs` até nov/2026 (antes paravam em out/2026: contrato de nov dizia "a média do mês ainda não foi divulgada" e o de dez usava out) e com as revisões do BC (25463 out/2026 7,42 → 7,44; 25464 ago e set/2026 6,39 e 6,42 → 6,40 e 6,47; 25471 ago e set/2026 1,97 e 1,96 → 1,96 e 1,94), conferidas na API do SGS; testes de pontos da série refeitos. Página: tabela de médias, exemplos de 2%, 10% e 15%, R$ 30 mil em 48× (R$ 972,09 → R$ 984,04), R$ 20 mil em 24× (pessoal R$ 1.673,97 → R$ 1.711,76; INSS R$ 1.028,89 → R$ 1.033,62) e exemplo do veículo de agosto (1,97% → 1,96% revisado: parcela à média R$ 1.620,16 → R$ 1.616,85, diferença R$ 8.646,72 → R$ 8.805,60, 0,53 → 0,54 pp, 27% → 28%). Componente: taxa digitada no rotativo ou no cheque especial não segue mais para um crédito parcelado (ficava escondida em "Mais detalhes" e trocava o resultado: 2,00% virava 14,00%); valor com mais de 9 dígitos, sinal de menos ou dois números ("3200 250") não passa pela máscara e dá erro (antes "10.000.000,00" virava R$ 1.000.000,00 e "-500" virava 5,00); taxa "1.000" (ponto de milhar) dá erro em vez de virar 1%, e ",5" e "5," são aceitos; cheque especial com cobrança antes de 06/01/2020 diz que o limite de 8% ainda não existia (Res. CMN 4.765, arts. 3º e 6º, PDF aberto nesta auditoria; antes pedia para conferir "se foi cobrada a partir de 06/01/2020"). As Res. 4.765 e 4.881 abriram desta vez: fecha a pendência de 19/12 sobre elas.
- **Auditoria de 31/12/2026, sem fonte que decida (para o Renato):** rotativo: o teto de 100% vale para dívidas "contraídas a partir de" 03/01/2024 (Secom), mas a ferramenta decide pela data da cobrança dos juros (os textos são condicionais); perguntar a data em que a dívida entrou no rotativo? A Lei 14.690 não abriu no Planalto. Carência: a ferramenta supõe a 1ª parcela 1 mês depois (dito nas hipóteses); com 2 meses de carência a taxa real cai (2,92% → 2,20% no caso de R$ 10 mil em 12 × R$ 1.000), o que pode fazer um contrato parecer acima da média; campo de data da 1ª parcela seria recurso novo. CET mensal por (1+a)^(1/12) − 1, e a Res. 4.881 usa dias corridos: diferença pequena.
- **Auditoria de 31/12/2026, para a próxima:** SAC com 1ª parcela e taxa informadas mostra uma 1ª parcela que a pessoa não digitou (R$ 1.240 com R$ 1.120 digitados; o aviso "números não fecham" aparece); data incompleta: o 1º clique em Calcular se perde (o botão desce com a mensagem) e o 2º diz "Informe a data da contratação"; taxa "0" recusada, mas taxa zero pelas parcelas é aceita; valor inválido escondido em "Menos detalhes" é ignorado com o aviso ainda na tela; rotativo e cheque especial: "Informe a data da contratação" e "contratado em" no resumo, para a data da cobrança; taxas mensal e anual que não batem no rotativo sem aviso; parcela que não paga nem os juros do mês com taxa informada não é explicada; título "Cenário A e cenário B" sem cenário B; memória com "-R$" quando o contrato é mais barato; "1 meses", "das 1 parcelas", "Análise do seu outro tipo de crédito", "falta:" com 2 itens; a 320 px valores na casa dos milhões se sobrepõem no bloco de comparação.

- **Auditoria de 19/12/2026, sem fonte que decida:** Res. CMN 4.765 (teto de 8% do cheque
  especial) e 4.881 (CET) não abriram no site de normativos do BC nesta sessão (veio HTML,
  não o PDF); os textos ficaram como estavam. Citar, se o Renato quiser, que o REsp 1.061.530
  menciona precedentes com 1,5, 2 e 3 vezes a média sem fixar múltiplo (a frase atual, "o STJ
  não fixou um múltiplo", está correta). O consignado do INSS do exemplo segue a regra
  "parcela × n" (R$ 4.693,36 de juros); a tabela da calculadora dá R$ 4.693,37, porque a
  última parcela fecha com os juros exatos (1 centavo).

- **Aplicar na próxima revisão (16/12/2026, rotina mensal de SEO):** as duas primeiras fontes da visão de IA de "calculadora de juros abusivos" são a Calculadora do Cidadão do BCB e a calculadora da Defensoria RS. Citar e linkar a do BCB perto do lead, como conferência oficial. **Aplicado em 25/12/2026:** frase no fim do lead com o link para a Calculadora do Cidadão, "financiamento com prestações fixas" (página aberta em 25/12/2026: calcula a taxa mensal, o número de meses, a prestação ou o valor financiado), e o link no campo `fontes`. A da Defensoria RS ficou de fora: a do Banco Central, órgão que publica as taxas médias usadas na conta, basta como conferência oficial.

- **Res. CMN 5.004/2022 (liquidação antecipada):** revogou os arts. 2º e 3º da 3.516 e a
  4.320 a partir de 02/05/2022. O texto final não abriu no portal do BC; li a minuta do Voto
  33/2022 (taxa pactuada para o valor presente em prefixados). A calculadora usa a taxa do
  contrato e diz que é estimativa, sem citar a 5.004.
- **Lei 14.690/2023:** o Planalto estava fora do ar; o teto do rotativo está citado pela nota
  da Secom. Conferir o artigo da lei.
- **Teto do consignado INSS:** fixado pelo INSS por recomendação do CNPS (Res. CNPS 1.362,
  notícia do INSS atualizada em 28/10/2026; texto corrigido em 07/12/2026); não achei o teto
  de 2026. A calculadora não embute número e manda ao Meu INSS.
- **Auditoria de 07/12/2026, sem correção (uso, sem erro de conta):** aviso "Confira o campo
  marcado" fica na tela depois de editar outro campo; Enter não calcula (não há `<form>`);
  máscara de moeda enche pela direita ("1500" vira R$ 15,00); "0" parcelas aparece como "falta"
  e não como erro; a tabela de amortização rola dentro da caixa no celular (sem coluna fixa);
  contraste do botão principal no hover (4,33:1, axe sério só no hover; é a cor de destaque do
  site inteiro); SAC com principal mínimo e 600 parcelas acumula centavos na última; a
  liquidação antecipada com parcela e taxa informadas desconta as parcelas do contrato à taxa
  informada (regra do CDC, art. 52, § 2º, sem norma que defina a taxa quando as duas não batem).
- **Jurisprudência em Teses nº 48 e notícia do Tema 1.474:** o site do STJ recusou a conexão em
  07/12/2026; súmulas e o Tema 27 foram conferidos no PDF de verbetes e na página do tema.
- **Artigo do BPC:** cita a média do consignado INSS de ago/2026 (1,82%), com o mês escrito; na
  próxima revisão dele, trocar pela média mais recente (out/2026: 1,76%).
- **Tema 1.474 (taxa diária):** acompanhar.
- **Imobiliário:** séries de recursos direcionados; o indexador (TR, IPCA) não entra na
  conta.

## Decisões

- Nenhuma classificação automática ("abusivo", "ilegal"); a palavra só aparece nas
  explicações jurídicas. Teste garante que memória e hipóteses não dizem "ilegal",
  "abusivo", "devolver" nem "tem direito".
- Cenário B rotulado como comparação matemática, nunca "valor a devolver".
- Diferença relativa (% maior que a média) mostrada com nome claro, junto com os pontos
  percentuais.
- Taxa: informada > anual convertida > calculada sobre o financiado > calculada sobre o
  recebido. A calculada sobre o recebido fica perto do CET (sem IOF por datas).
- Saldo devedor com parcelas pagas = valor presente das restantes à taxa do contrato.
- Rotativo e cheque especial: sem parcelas; compara a taxa e mostra juros de um mês.
- Sem SoftwareApplication (sem avaliações reais); Article, FAQPage e BreadcrumbList já
  existem. AdSense só automático, sem bloco manual reservado (mesma limitação das outras).
- PDF pelo "Imprimir ou salvar em PDF" do navegador, com a memória aberta na impressão.

## Analytics

`juros_simulador_visualizado`, `juros_simulador_iniciado`, `juros_modalidade_selecionada`
(modalidade), `juros_taxa_calculada` (modalidade, origem da taxa),
`juros_comparacao_exibida` (modalidade, acima/abaixo/sem referência), `juros_pdf_gerado`,
`juros_compartilhamento` (canal), `juros_artigo_clicado` (destino). Nunca valores ou taxas.

## Testes

Auditoria de 19/12/2026: as tabelas de parcela fixa (Price e a do contrato) deixaram de
arredondar os juros mês a mês sobre o saldo arredondado. O saldo de cada linha passou a ser o
valor presente exato das parcelas que faltam, arredondado; a amortização é a diferença entre
dois saldos e os juros, o resto da parcela. Antes, em prazo longo e taxa alta, o saldo se
afastava do real: 600 × R$ 600 sobre R$ 10.000 mostrava 599 meses sem amortizar e a última
parcela de R$ 10.000; à média de 6,54% o cenário B somava R$ 402.400,00 em vez de
R$ 392.400,00; 120 × R$ 950 dava juros de R$ 162,30 na última parcela em vez de R$ 82,42.
A referência em Python (`tests/referencia/juros.py`) mudou para a mesma regra, escrita à
parte, e os dois batem linha a linha. Também novo: sinal `taxa-calculada-menor` quando a taxa
digitada é maior que a das parcelas (os números não fecham). 3 testes novos.

17 testes: Price e SAC contra referência em Decimal (inclusive 360 meses e taxa zero),
exemplos de livro (R$ 10.000 a 2% em 12x = R$ 945,60; SAC R$ 12.000 a 1% = R$ 780 de
juros; 8% a.m. = 151,8% a.a.), tabelas fecham em zero, taxa implícita com parcelas iguais
e variáveis (bisseção x Newton), conversões, liquidação, séries sem buracos e pontos
conferidos na API, referência indisponível, CET x taxa, tarifas, taxas que não batem,
SAC, dados incompletos, valores extremos, regras por modalidade. Playwright a 320 px com
axe em todas as etapas.

## Para medir

A partir de 10/11/2026: `calculadora de juros abusivos`, `taxa média banco central
financiamento`, `juros abusivos financiamento veículo`. No GA4: modalidade mais usada e
quantas comparações ficam acima da média.
