# Calculadora: reajuste de aluguel (`/calculadoras/reajuste-de-aluguel`)

Criada e publicada em 06/12/2026, pedido do Renato ("Pode criar os 2 primeiros"), 1º dos dois
candidatos da pauta (o 2º é "Contrato de aluguel: o que não pode faltar"). Ferramenta
`calculadora-reajuste-aluguel` (`src/components/calculadora-reajuste-aluguel.tsx`), motor em
`src/lib/aluguel/reajuste.ts`, INPC em `src/lib/aluguel/inpc.ts` (novo), IGP-M em
`src/lib/aluguel/igpm.ts` e IPCA em `src/lib/cobranca-indevida/ipca.ts` (compartilhados);
testes em `tests/reajuste-aluguel.test.mjs`, com referência em
`tests/referencia/reajuste_aluguel.py`.

## Por que existe

Pauta de 24/11/2026 (revisão do reajuste do aluguel): os 4 primeiros resultados de
`reajuste aluguel` eram calculadoras e tabelas, e "calculadora de reajuste de aluguel 2026"
apareceu em "Outras pessoas pesquisaram". Pico esperado em janeiro e fevereiro (mudanças e
renovações) e todo mês de aniversário de contrato.

## Prints recebidos (SerpApi, 06/12/2026)

JSON em `prints/reajuste-de-aluguel/`. Celular, São Paulo. 4 consultas (2 páginas, 2
autocompletares); visão de IA veio inteira, sem pedido extra.

| busca | conteúdo | onde entrou |
|---|---|---|
| `calculadora de reajuste de aluguel`, autocompletar | **2026** · **ipca** · **igpm** · 2026 ipca · **2027** · **ivar** · fgv · igp m fgv · anual · 2025 · **comercial** · **residencial** · 2024 · quinto andar (marca) | `tituloSeo` com 2026, IGP-M, IPCA e INPC; "Outro índice" na calculadora e H2 do IVAR/IGP-DI; FAQ do comercial e de 2027; anos de 2016 a 2027 no seletor. Marca: fora |
| idem, PAA | **Como fazer o cálculo para reajuste de aluguel?** · Como reajustar aluguel IGPM 2026? · Qual o valor do reajuste de aluguel para 2026? · **Qual o IGPM dos últimos 12 meses para aluguel?** | H2 do cálculo (passo a passo e exemplo); H2 do IGP-M dos últimos 12 meses (tabela set-nov); FAQ do IGP-M; H2 "Quanto o aluguel pode aumentar em 2026?" |
| idem, outras pesquisas | — (não veio) | — |
| idem, visão de IA | cita Cálculo Exato, Cálculo Jurídico e JusCálculos; conta na mão (índice do contrato, acumulado de 12 meses, aluguel × (1 + índice)); exemplo R$ 2.000 × 1,0509; "índice negativo pode reduzir, salvo cláusula"; periodicidade anual. Fontes: MySide, Debit, Cálculo Jurídico, Cálculo Exato, JusCálculos, Carmelitas, YouTube | não é fonte. Formato da resposta (passos + fórmula + exemplo com número) copiado no lead e no 1º H2, com fonte oficial. Índice negativo: só o que a lei permite dizer (o contrato decide) |
| `reajuste aluguel 2026`, autocompletar | igp m · ipca · calculadora · porcentagem · setembro · novembro · outubro · residencial · brasil · comercial · janeiro · valor · **inpc** · igp · índice | INPC na calculadora e na tabela; meses: seletor de mês. "Porcentagem/valor": lead com os números de dezembro |
| idem, PAA | **Quanto posso aumentar o aluguel em 2026?** · Como não pagar IR sobre aluguel recebido · Qual o IGPM dos últimos 12 meses · **Pode aumentar 400 reais de aluguel?** | H2 "Quanto o aluguel pode aumentar"; FAQ dos R$ 400 (arts. 18 e 19). IR do aluguel recebido: fora (ver Decisões) |
| idem, visão de IA | IGP-M 6,26% até novembro e IPCA 4,63% até outubro de 2026; INPC 4,49%; aplicar só sobre o aluguel, sem condomínio e IPTU; uma vez a cada 12 meses; índice negativo. Fontes: Porta 8, QuintoAndar, ImobiBrasil, Icatu, Debit, uCondo, Porto, YouTube, Cálculo Exato | os três números **conferidos na fonte oficial** (BC e IBGE) e batem; FAQ do condomínio e IPTU; dica do campo "só o aluguel" |
| orgânicos | `calculadora…`: Praedium, PagBank, Valor Investe, Basimob, RecargaPay, Imóvel Rio, SimulaDinheiro, Vivaprev. `reajuste aluguel 2026`: ABADI, CalculaCentro, MOBG, Up Imóveis, Start Grana, Construtora GRP, RANP, escritório, Instagram | o site não aparece. Concorrência de blogs de banco e imobiliária, alguns antigos (2024 e 2025) e uma página de Instagram: busca com prioridade. Diferencial: INPC, variação de cada mês e escolha do período |

**Formato:** a 1ª busca é dominada por calculadoras e artigos com calculadora: a peça é
ferramenta, com texto curto. Sem mapa (não é busca local).

## Fontes confirmadas (06/12/2026)

| fato | fonte | tipo |
|---|---|---|
| Lei do Inquilinato vale para locação de imóvel urbano (art. 1º); livre convenção, proibidos moeda estrangeira, câmbio e salário mínimo (17); novo valor ou cláusula de reajuste por acordo (18); revisão judicial depois de 3 anos, a preço de mercado (19) | Lei 8.245/1991, texto atualizado (Câmara), lido em 06/12/2026 | oficial |
| Reajuste por índices de preços em contratos de 1 ano ou mais; nulo com periodicidade inferior a 1 ano | Lei 10.192/2001, art. 2º (PDF da Câmara), lido em 29/10/2026 para o artigo | oficial |
| IGP-M mensal jan/2015 a nov/2026 (nov = 1,24%); acumulado até nov/2026 = 6,26% pelo produto das variações | Banco Central, SGS 189 (API), 06/12/2026 | oficial |
| IPCA número-índice até out/2026 (7.706,59); acumulado 12 meses até out = 4,63% | IBGE, Sidra 1737 (variáveis 2266 e 2265), 06/12/2026 | oficial |
| INPC número-índice dez/2014 a out/2026; acumulado 12 meses set = 4,29%, out = 4,49% | IBGE, Sidra 1736 (variáveis 2289 e 2292), 06/12/2026 | oficial |
| Calculadora do Cidadão corrige por IGP-M, IPCA, INPC e IGP-DI | Banco Central (conferido para o artigo do reajuste) | oficial |

Conferência: o acumulado em 12 meses tirado do número-índice bate com o divulgado pelo IBGE
em todos os meses (IPCA 71 de 71, INPC 131 de 131), e o teste compara o motor com esses
números em todos os meses da tabela.

## Como a conta é feita

- Período: 12 meses que terminam no mês anterior ao reajuste (padrão) ou dois meses antes
  (contrato que usa o último índice divulgado).
- IGP-M: produto exato das variações mensais do BC; IPCA e INPC: razão dos números-índice
  do IBGE. Acumulado arredondado a 2 casas, como é divulgado.
- Novo aluguel: aluguel × (1 + acumulado), arredondado ao centavo (meio para longe do zero).
- Índice negativo: mostra o valor reduzido e o aviso de que vale o contrato (art. 18).
- Mês sem índice: diz qual falta e o último disponível; oferece o período de dois meses
  antes ou o "Outro índice".

## Atualização dos índices

As três tabelas precisam de um mês novo a cada divulgação (IGP-M no fim do mês, pela FGV;
IPCA e INPC por volta do dia 10, pelo IBGE). Ao atualizar o IPCA, rodar também
`tests/referencia/cobranca_indevida.py` (a tabela é compartilhada) e conferir os testes do
aluguel atrasado. Entra na revisão de índices da pauta.

## Pendente

- **Aplicar na próxima revisão (20/12/2026, auditoria):** o IPCA e o INPC de novembro de 2026
  entraram nas tabelas (IBGE, Sidra 1737 e 1736); a tabela do texto com os acumulados em 12
  meses vai até outubro de 2026: acrescentar novembro com os três índices. **Aplicado em 21/12/2026:** acumulado em 12 meses até novembro de 2026 conferido no IBGE (Sidra 1737, variável 2265: IPCA 4,82%; Sidra 1736, variável 2292: INPC 4,89%); linha de novembro da tabela, lead (R$ 2.000 → R$ 2.096,40 pelo IPCA, igual à calculadora), descrição e "Quanto o aluguel pode aumentar" atualizados. Fica para a próxima revisão do artigo `/artigos/reajuste-do-aluguel`: a tabela dele vai até outubro de 2026.

- IVAR e IGP-DI: só pelo campo "Outro índice" (o site da FGV não abriu daqui; o IGP-DI tem
  a série 190 no BC, que poderia virar tabela se a busca pedir).
- Novembro de 2026 do IPCA e do INPC: **entrou em 20/12/2026**. Dezembro sai por volta de 10/01/2027 (IBGE) e no fim de dezembro (IGP-M).
- **Da auditoria de 22/12/2026, sem fonte que decida:** (1) o IGP-M em 12 meses é o produto das variações mensais do Banco Central (série 189), arredondado a duas casas; a FGV calcula pelo número-índice e, segundo o especialista (de memória, sem conferir: o site da FGV não abre daqui), pode divergir em 0,01 ponto em alguns meses (abril e dezembro de 2021); o artigo avisa, a calculadora não; (2) aplicar o acumulado arredondado a duas casas é convenção, a lei não fala. Uso, para a próxima: a mensagem de estado é lida duas vezes pelo leitor de tela (texto visível e região `aria-live`); "Ver a variação de cada mês" tem 20 px de altura; o anel de foco é claro demais (`ring-gold/40`).
- Reajuste atrasado de mais de um ano: fora da calculadora (o artigo do reajuste manda
  negociar e procurar orientação).

## Decisões

- Página de calculadora, com o texto curto e a tabela só dos 3 meses mais recentes, para
  não competir com o artigo do reajuste (que tem a tabela de todos os meses de 2026 e as
  regras); os dois se linkam.
- "Como não pagar imposto de renda sobre aluguel recebido" (PAA): fora; é tributário, para
  o proprietário, e não foi conferido na Receita. Vai para a pauta como "não recomendo" por
  enquanto.
- Visão de IA cita só calculadoras privadas; o lead e o 1º H2 respondem no mesmo formato,
  com o Banco Central e o IBGE como fonte.
- Sem SoftwareApplication; Article, FAQPage e BreadcrumbList como as outras.
- Auditoria de 10/12/2026: as três tabelas conferidas mês a mês com o BC (SGS 189, 143 meses)
  e o IBGE (Sidra 1737, 203 meses; Sidra 1736, 143 meses), sem diferença; 16 casos à mão
  batem ao centavo. Textos corrigidos pela Lei 8.245: o art. 17 proíbe moeda estrangeira,
  variação cambial e salário mínimo (não "só o dólar"); o art. 19 deixa o locador ou o
  locatário pedir a revisão, com o prazo contado do contrato ou do último acordo; o art. 1º
  diz "imóvel urbano", e a locação não residencial está nos arts. 51 a 57. "Outro índice":
  −50% passou a ser aceito (a mensagem diz "entre −50 e 100"), o sinal de menos sozinho não
  marca erro e o campo abre o teclado de texto, porque o decimal do iPhone não tem o menos.
- O seletor de ano começa em 2016, embora o IPCA dê para reajustes desde 2011: mantido, por
  ser o mesmo limite dos três índices na tela.

## Para medir

A partir de ~20/12/2026: `calculadora de reajuste de aluguel`, `calculadora de reajuste de
aluguel 2026`, `calculadora reajuste aluguel ipca`, `calculadora reajuste aluguel igpm`,
`reajuste aluguel 2026`, `igpm 12 meses aluguel`.
