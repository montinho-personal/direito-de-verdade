# Auditoria diária das ferramentas

Pedido do Renato em 26/11/2026: rotina diária, **2 ferramentas por dia**, com especialistas de
cada área. Roteiro de cada ferramenta (o mesmo da regra "Testar tudo" do CLAUDE.md, mais a
conferência das contas):

1. Abrir o site no navegador (build de produção, `npx next start -p 3100`, Chromium).
2. Testar botões e funcionalidades: todos os campos, opções, botões, limpar, mudar de modo,
   valores extremos (zero, vazio, muito alto, centavos, datas na virada de mês e de ano).
3. Verificar a versão mobile (390 px): sem rolagem lateral, campos e resultado legíveis,
   teclado numérico onde couber, acessibilidade (axe) sem falha grave.
4. Executar os testes automatizados: `npm test`, `npm run lint`,
   `node scripts/verificar-site.mjs <páginas onde a ferramenta aparece>`.
5. **Verificar se as contas estão 100% corretas:** pelo menos 5 casos calculados à mão pelo
   especialista, a partir da lei e das tabelas oficiais do ano (não a partir do código), e
   comparados com o que a ferramenta mostra na tela, centavo por centavo. Incluir casos de
   borda (faixa da tabela, teto, piso, arredondamento, proporcional de 1/12, mês de 31 dias).
6. Identificar os erros e corrigi-los: cada erro de conta vira **teste novo** em
   `tests/<ferramenta>.test.mjs` antes da correção (o teste falha, a correção faz passar).
   Texto errado na página (regra, exemplo, valor) é corrigido com a fonte oficial e sobe o
   `atualizadoEm` da página.
7. Repetir os testes depois das correções, até tudo passar. Só então publicar no `main` e
   conferir no ar.

## Os especialistas (subagentes, um por área)

Cada ferramenta é auditada por **dois especialistas independentes**, que não veem as
conclusões um do outro, e eu confiro cada achado antes de mexer em qualquer coisa:

| especialista | ferramentas |
| --- | --- |
| **Perito contábil trabalhista** (cálculos de rescisão e folha, CLT, súmulas do TST) | rescisão, 13º, férias, FGTS, horas extras, seguro-desemprego, acordo, pedido de demissão, conferir TRCT, comparadores de rescisão e de 13º, conferir 13º |
| **Especialista tributário** (IRPF, INSS, tabelas da Receita, tributação de importação) | IR do salário, conferir holerite, comparador de salário, compra internacional |
| **Especialista previdenciário** (Lei 8.213, Decreto 3.048, portarias do INSS) | auxílio-doença |
| **Especialista em direito do consumidor e matemática financeira** (CDC, Lei do Inquilinato, juros, correção, Banco Central) | cobrança indevida, juros abusivos, aluguel atrasado, multa de aluguel, simulador de compras online, simulador de voo (com a Resolução ANAC 400) |
| **Engenheiro de qualidade (QA)**, em todas | navegador, celular, acessibilidade, campos e botões, valores extremos, código da ferramenta |

Regra de fato continua valendo: a conta do especialista tem de citar a fonte oficial (lei,
tabela, portaria, súmula). Divergência entre especialista e ferramenta sem fonte que decida
não vira correção: vira "Pendente" no doc da calculadora e aviso ao Renato.

## Fila (2 por dia, na ordem; ao fim, recomeça do 1)

| ordem | ferramenta | onde aparece (testar em todas) | especialista | última auditoria |
| --- | --- | --- | --- | --- |
| 1 | calculadora-rescisao | /calculadoras/rescisao, /artigos/demissao-sem-justa-causa, /artigos/rescisao-indireta e mais 3 | trabalhista | 26/11/2026 |
| 2 | calculadora-13-salario | /calculadoras/13-salario, /artigos/13-salario | trabalhista | 26/11/2026 |
| 3 | calculadora-ir-salario | /calculadoras/imposto-de-renda, /artigos/isencao-imposto-de-renda-5-mil e mais 1 | tributário | 27/11/2026 |
| 4 | calculadora-ferias | /calculadoras/ferias, /artigos/como-calcular-ferias, /artigos/faltas-justificadas | trabalhista | 27/11/2026 |
| 5 | calculadora-fgts | /calculadoras/fgts e mais 4 artigos | trabalhista | 28/11/2026 |
| 6 | calculadora-seguro-desemprego | /calculadoras/seguro-desemprego, /artigos/seguro-desemprego-2026 | trabalhista | 28/11/2026 |
| 7 | calculadora-horas-extras | /calculadoras/horas-extras, /artigos/adicional-noturno e mais 2 | trabalhista | 03/12/2026 |
| 8 | calculadora-auxilio-doenca | /calculadoras/auxilio-doenca | previdenciário | 03/12/2026 |
| 9 | calculadora-acordo-de-demissao | /artigos/acordo-de-demissao | trabalhista | 03/12/2026 |
| 10 | calculadora-pedido-de-demissao | /artigos/pedido-de-demissao | trabalhista | 03/12/2026 |
| 11 | conferir-trct | /calculadoras/rescisao | trabalhista | — |
| 12 | comparador-de-rescisao | /calculadoras/rescisao | trabalhista | — |
| 13 | conferir-13 | /calculadoras/13-salario | trabalhista | — |
| 14 | comparador-13 | /calculadoras/13-salario | trabalhista | — |
| 15 | conferir-holerite | /calculadoras/imposto-de-renda | tributário | — |
| 16 | comparador-de-salario | /calculadoras/imposto-de-renda | tributário | — |
| 17 | calculadora-compra-internacional | /calculadoras/taxa-de-importacao, /artigos/taxa-compras-internacionais | tributário | — |
| 18 | calculadora-juros-abusivos | /calculadoras/juros-abusivos, /artigos/superendividamento e mais 1 | consumidor e financeira | — |
| 19 | calculadora-cobranca-indevida | /calculadoras/cobranca-indevida e mais 6 | consumidor e financeira | — |
| 20 | calculadora-aluguel-atrasado | /calculadoras/aluguel-atrasado | consumidor e financeira | — |
| 21 | calculadora-multa-aluguel | /calculadoras/multa-rescisao-aluguel, /artigos/despejo-por-falta-de-pagamento e mais 1 | consumidor e financeira | — |
| 22 | simulador-compras-online | /calculadoras/simulador-direitos-compras-online, /artigos/procon-barueri e mais 1 | consumidor | — |
| 23 | simulador-voo | /calculadoras/simulador-direitos-voo-atrasado-cancelado | consumidor | — |

A lista completa de páginas de cada ferramenta sai de
`grep -rl "<!-- ferramenta: NOME -->" content`. Ferramenta nova entra no fim da fila.

## Registro

| data | ferramenta | casos conferidos | erros achados | corrigido em |
| --- | --- | --- | --- | --- |
| 26/11/2026 | calculadora-rescisao | perito trabalhista: 11 casos à mão (sem justa causa com Lei 12.506, pedido, justa causa com férias em dobro, acordo, teto do INSS e IR alto, dia 14 x 15, exemplo da página e do artigo), todos batem centavo a centavo; tabelas de INSS e IRRF 2026 conferidas no gov.br. QA: 6 páginas, computador e celular, valores extremos | **contas: nenhum erro.** Uso: campo escondido (FGTS, saldo, dias de aviso) bloqueava o resultado sem mensagem; comparador ignorava o FGTS informado no pedido e na justa causa; data impossível sem aviso; ano 0020 virava 1920; admissão no futuro aceita; número grande vazava no celular estreito; TRCT dizia "conferem" com campo inválido; "1621," piscava erro; mensagem de dias e de anos; linha "Descontos R$ 0,00"; texto do IR ("isenção" acima de R$ 7.350); exemplo do artigo ("saldo" do FGTS) | 8a9d17b e o commit seguinte |
| 26/11/2026 | calculadora-13-salario | perito trabalhista: 17 casos à mão (ano todo, admissão 14/02 x 15/02, faltas, mínimo, faixas e teto, dependentes, média, limite de R$ 5.000,01, saída no ano, reajuste, variáveis mês a mês); tabelas e exemplos da página e do artigo conferidos. QA: 2 páginas, computador e celular | **conta: 1ª parcela com variáveis mês a mês usava a média até novembro em vez da média até o mês anterior ao pagamento** (art. 78, § 1º; R$ 1.636,37 → R$ 1.750,00 com a 1ª em julho; o total não muda); a referência em Python tinha o mesmo erro e foi corrigida. Uso: reajuste desfeito sumia com o resultado; memória contraditória na saída no ano; "sai da 2ª parcela" na rescisão; 1ª parcela informada maior que o 13º sem alerta; "− R$ 0,00" em vez de "Isento"; comparador com salário menor falava em "aumento"; caixa de seleção pequena no celular | 8a9d17b e o commit seguinte |
| 27/11/2026 | calculadora-ir-salario | especialista tributário: 32 casos à mão (bordas de todas as faixas do INSS e do IRRF, R$ 5.000 / 5.000,01, R$ 7.350 / 7.350,01, simplificado x deduções, dependentes, pensão com redução limitada, teto), todos batem; tabelas de 2026 conferidas no gov.br e na Receita; exemplos dos dois textos conferidos. QA: 3 páginas, 1280, 390 e 320 px | **contas: nenhum erro.** Uso: campo escondido apagava o resultado sem mensagem; pensão maior que o salário dava líquido negativo; "− R$ 0,00" em vez de "Isento"; "Resumo copiado" ficava velho (todas as calculadoras); "(0%)" nos percentuais; memória do INSS somava 1 centavo a mais que o total; fórmula da redução escrita com resultado errado quando limitada (art. 3º-A, § 1º); faixa "de R$ 1.621,00"; tabela do conferir-holerite cortada no celular; doc com contagem errada de casos de 1 centavo; texto do artigo ("não tem desconto") | commit desta auditoria |
| 27/11/2026 | calculadora-ferias | perito trabalhista: 29 casos à mão (30 dias, abono, faixas de faltas do art. 130, mínimo, bordas da redução, média, fracionamento, datas, dobra), todos batem; CLT, Lei 810/1949, Lei 4.749/1965 e tabelas de 2026 lidas. QA: 3 páginas, 1280, 390 e 320 px | **regra: admissão em 29/02 usava o dia 28 como aniversário** (Lei 810/1949, art. 3º manda o primeiro dia seguinte; prazo de concessão 27/02 → 28/02, dobra de 3 → 2 dias no caso testado); referência em Python corrigida. **Texto: o artigo dizia que vender 10 dias dá R$ 1.333,33 a mais no recibo** (o recibo bruto é o mesmo; o ganho é R$ 1.000 de salário dos dias trabalhados). Uso: campo escondido; líquido negativo com pensão alta; resumo sem pensão e sem dobra; admissão depois do início com mensagem errada; contrato de mais de 60 anos; aviso da 1ª parcela do 13º em dezembro e das tabelas de 2027; prazo da venda sempre no passado; "Isento" | commit desta auditoria |
| 28/11/2026 | calculadora-fgts | perito trabalhista: 30 casos à mão (depósito CLT, aprendiz e doméstico, prazos com feriado e fim de semana, regra antiga do dia 7, saldo de 1 ano, entrada no meio do mês, multa de 40% e 20% nos 7 motivos, 3,2% do doméstico, saque-aniversário em 15 bordas, janela, volta ao saque-rescisão, rescisão, conferência); Lei 8.036, CLT, LC 150 e FAQ do FGTS Digital lidos. QA: 5 páginas, 1280, 390 e 320 px, 5 modos | **regras:** janela do saque-aniversário pulava a que ainda estava aberta (art. 20, § 24; outubro em 28/11: 2027 → 01/10 a 31/12/2026); 1/3 de férias com FGTS na saída com férias indenizadas (art. 15, § 6º; R$ 2.133,33 → R$ 2.080,00) e em mês de afastamento; valor sacável sem os depósitos da rescisão (R$ 14.111,11 → R$ 14.543,21) e, no acordo, acima do que há na conta (R$ 12.777,77 → R$ 11.987,65); conferência acusava novembro e dezembro quando a 1ª parcela do 13º é paga em novembro (FAQ 02.08); prazo de 10 dias da rescisão não aparecia (CLT 477, § 6º); texto dizia que feriado estadual e municipal antecipa o prazo (FAQ 03.20: não); exemplo da página com multa "em torno de R$ 863,83" sem aviso prévio; referência em Python corrigida. **Uso:** multa seguia com o saldo antigo depois de mudar salário, admissão ou vínculo; campo escondido bloqueava o resultado (multa e saldo); data final não podia ser apagada; conferência em branco com período vazio; seletor de ano mostrava um ano e calculava outro; número grande cortado em 320 px; aviso de "vazio" com campo inválido; "Setembro De"; sinal da diferença no resumo | commit desta auditoria |
| 28/11/2026 | calculadora-seguro-desemprego | perito trabalhista: 34 casos à mão (bordas das faixas de 2026 e do piso, teto, média de 1, 2 e 3 salários, 1º, 2º e 3º pedido nas bordas de carência e de parcelas, doméstico), todos batem; tabela de 2026 conferida na notícia do MTE de 12/01/2026, Lei 7.998 e Decreto 12.797. QA: 2 páginas, 1280, 390 e 320 px | **contas: nenhum erro.** **Regra:** fração de mês cortada para baixo (art. 4º, § 3º: 15 dias ou mais é mês inteiro; agora o campo pede número inteiro e explica a regra). **Uso:** sem validação nenhuma ("-2000" virava 2000, "1e5" virava 15, meses negativos davam 5 parcelas, sem limite de meses); doméstico exigia salário; número enorme vazava em 320 px; mensagem do 3º pedido; motor sem teste (teste novo com 23 casos do perito). **Texto:** fonte da tabela trocada da Agência Brasil para a notícia do MTE (abre sem login); faixa do piso "até R$ 2.026,25" | commit desta auditoria |
| 03/12/2026 | calculadora-horas-extras | perito trabalhista: 14 casos à mão (44h, salário mínimo com minutos, divisor 200 e 180, 100%, domingo sem folga, noturna urbana, rural e doméstica, convenção, holerite com divisor 240, março de 2023, valores altos), todos batem centavo a centavo; CLT, Lei 605, Decreto 10.854, Lei 5.889, LC 150, Súmulas e teses do divisor do TST lidas; textos das 4 páginas conferidos. QA: 4 páginas, 1280, 390 e 320 px, 3 modos, ~60 casos-limite | **contas: nenhum erro.** **Regra/texto:** dica das horas noturnas sem a Súmula 60, II (horas depois das 5h de quem fez a jornada toda à noite); FAQ da 12x36 dizia "o TST tem usado o divisor 220" sem fonte (saiu); aviso do rural dizia 25% com convenção maior; aviso da EC 141 dizia "Desde 16/12/2026" antes da data; artigo do adicional noturno com 1,1428 (≈ 1,1429). **Uso:** "Outro percentual" vazio descartava as horas sem aviso; campo escondido da convenção travava a conta; domingo com folga ficava sem explicação; limite de 200 h valia por campo (agora a soma); mensagem de "mínimo 50%" para adicional acima de 300%; convenção noturna sem limite; DSR pago ignorado sem aviso; DSR sem o valor pago sem retorno; "0" horas pagas tratado como vazio; mensagem de espera com erro do motor. Dúvidas sem fonte em "Pendente" do doc | commit desta auditoria |
| 03/12/2026 | calculadora-auxilio-doenca | especialista previdenciário: 14 casos à mão (exemplo, piso, teto, limite dos 12, menos de 12 contribuições, empate, centavos e meio centavo, limite abaixo do mínimo), todos batem; Lei 8.213 (arts. 25, 29, 33, 59 a 61), EC 103 (art. 26) e Portaria Interministerial MPS/MF 13/2026 lidas. QA: 1 página, 1280, 390 e 320 px, 29 entradas | **contas: nenhum erro.** **Texto/regra:** dica mandava dividir por 12 mesmo com menos de 12 contribuições (art. 29, § 10: divide pelos existentes; R$ 1.621,00 → R$ 2.184,00 no caso testado); aviso dizia "91% da sua média dá menos que o mínimo" quando o piso vinha do limite dos 12; aviso do teto dizia que o auxílio ficava no máximo mesmo limitado pelos 12; faltava o art. 60, § 1º (pedido com mais de 30 dias de afastamento conta do pedido) na página e no artigo. **Uso:** 12 últimos e média em zero sem mensagem; média dos 12 acima do teto; salário de benefício elevado ao mínimo sem aviso; texto de espera errado com erro no outro campo | commit desta auditoria |
| 03/12/2026 | calculadora-acordo-de-demissao | perito trabalhista: 9 casos à mão (dia 14 x 15, aviso de 36, 45 e 90 dias pela metade, tetos do INSS e IR, admitido no mês, aviso trabalhado, 1 ano e 1 dia, exemplo e comparativo do artigo), 8 batem centavo a centavo; CLT 484-A, Lei 12.506, Lei 8.036, Lei 7.998 e tabelas de 2026 lidas. QA (as duas páginas): 1280, 390 e 320 px, navegação, histórico, rede lenta | **contas: nenhum erro.** O 9º caso (1 ano exato sem os 3 dias) segue a Lei 810/1949 e foi para "Pendente". **Uso:** o motivo e os dados de uma página passavam para a outra ao navegar sem recarregar ("Leia também") e ao voltar pelo histórico; o servidor mandava sempre "sem justa causa" (quem digitava antes de a página carregar ficava com a multa de 40%). Agora cada página começa do zero com o seu motivo, também no HTML do servidor. **Texto:** "abrir mão de 20% do saque" (os 20% ficam na conta) | commit desta auditoria |
| 03/12/2026 | calculadora-pedido-de-demissao | perito trabalhista: 12 casos à mão (exemplo do artigo com aviso cumprido, não cumprido e 15 dias, dia 14 x 15 x 17, mínimo com férias vencidas, R$ 12.000 com IR, redução do IR de 2026, menos de 1 ano, 2 períodos vencidos com dobra, 2 dias), todos batem; CLT, Súmulas 157, 171, 261 e 276, Lei 9.250 e tabelas de 2026 lidas | **contas: nenhum erro.** **Uso:** os mesmos do acordo (motivo vazando entre páginas); erro "Informe de 1 a 29 dias" antes de digitar; férias vencidas a mais sem aria-invalid; memória dizia "Aviso prévio: 30 dias" sem dizer se foi cumprido. **Texto:** férias somavam "cada mês completo" (CLT 146: também a fração acima de 14 dias); exemplo sem dizer que não há férias vencidas | commit desta auditoria |
