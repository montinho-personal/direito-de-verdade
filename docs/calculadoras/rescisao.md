# Calculadora: rescisão trabalhista 2026 (`/calculadoras/rescisao`)

Escrita e publicada em 19/10/2026, a partir dos prints do Renato. Usa a
ferramenta `calculadora-rescisao` (a mesma do artigo da demissão sem justa
causa), que ganhou o campo "motivo da saída".

## Por que existe

"Calculadora rescisão" é busca de quem quer a conta pronta. A visão geral
de IA manda informar o motivo da saída (sem justa causa, pedido, acordo,
justa causa, experiência): a calculadora passou a cobrir os quatro
primeiros.

## Prints recebidos

Recebidos em 19/10/2026 (celular, 15h37). Prints em
`docs/calculadoras/prints/rescisao/`. Não vieram PAA nem "Outras pessoas
pesquisaram" ("Só tem esses", disse o Renato); as perguntas vêm do artigo
da demissão e do autocompletar.

| print | conteúdo | onde entrou |
|---|---|---|
| Autocompletar `calculadora rescisão` | clt; trabalhista; 2026; de contrato; clt 2026; idinheiro; de contrato temporário; sem carteira assinada; experiência; com fgts e multa | "CLT 2026" e "FGTS e multa de 40%" no título; "trabalhista" no H1 e na descrição; H2 de FGTS e multa, de experiência e de temporário/sem carteira. "idinheiro" é navegação |
| Visão geral de IA | informar datas, remuneração e variáveis, motivo do desligamento (sem justa causa, pedido, acordo do art. 484-A, justa causa, fim da experiência), férias e 13º; cita Carmelitas e RescisãoIA | campo "motivo da saída" na calculadora; H2 do que informar; tabela por tipo de rescisão |

## Fontes confirmadas

As do [artigo da demissão](../artigos/demissao-sem-justa-causa.md), mais o
art. 484-A da CLT (acordo: metade do aviso indenizado e da multa, demais
verbas inteiras, saque de até 80%, sem seguro-desemprego), lido no texto
atualizado da Câmara. Justa causa: só saldo de salário e férias vencidas
com 1/3 (art. 146, caput e parágrafo único; Lei 4.090, art. 3º; Súmula 171).
Pedido de demissão: 13º e férias proporcionais (Súmula 261), sem aviso
indenizado, multa, saque nem seguro. Exemplos: cálculo próprio com
o motor `src/lib/trabalhista/rescisao.ts`.

IR de até R$ 10,00 sobre o saldo de salário não é retido: Lei 9.430/1996, art. 67
(planalto.gov.br, lido na auditoria de 15/12/2026), a mesma regra da calculadora de IR do
salário (`RETENCAO_DISPENSADA_ATE`). Não vale para o 13º, tributado só na fonte, fora do
ajuste anual.

13º no pedido de demissão: Súmula 157 do TST ("A gratificação instituída pela Lei nº 4.090, de
13.07.1962 é devida na resilição contratual de iniciativa do empregado"), lida no PDF da
Resolução 121/2003 (juslaboris.tst.jus.br) na auditoria de 16/12/2026; a Lei 4.090, art. 3º, só
fala da dispensa sem justa causa. Seguro-desemprego: depende da carência da Lei 7.998, art. 3º, I
(12 meses nos últimos 18 no 1º pedido, 9 nos últimos 12 no 2º, 6 nos demais), por isso a tabela
diz "pode ter".

## Pendente

- **Auditoria de 27/12/2026 (acordo e pedido de demissão), aplicado:** saída de 2027 em diante: a explicação do INSS avisa que a tabela de 2027 ainda não tinha sido publicada e que o valor pode mudar (a página do INSS só traz a de janeiro de 2026; atualizar quando a portaria de 2027 sair); multa do FGTS "sobre o valor informado" → "sobre o valor informado mais os depósitos da rescisão" (Lei 8.036, art. 18, § 1º; no exemplo do artigo do acordo, 20% de R$ 9.516 = R$ 1.903,20); resumo copiado com cada desconto na sua linha (o desconto do aviso não cumprido sumia no total); "1 dia de aviso não cumpridos" → "cumprido".
- **Auditoria de 27/12/2026, sem fonte que decida (para o Renato):** desconto do aviso maior que as verbas: a tela diz "confira com a empresa como fica essa diferença", e nenhuma fonte lida diz se a sobra pode ser cobrada do trabalhador (CLT, art. 487, § 2º, e 477, § 5º); projeção do aviso no 13º e nas férias no acordo (art. 484-A não decide; no exemplo do artigo, +R$ 560,83 se projetar); base do desconto do aviso com comissões (salário ou remuneração); INSS e IR do saldo sem abater o desconto do aviso; saldo de salário quando admissão e saída caem no mesmo mês (02/02 a 28/02 paga 27/30; 01/02 paga 30/30); desconto simplificado no 13º (IN RFB 2.141/2023, art. 13, não abriu).
- **Auditoria de 27/12/2026, para a próxima:** palavras e números quebrados a 320 px com R$ 100 mil ou mais ("Desconto/s", "R$ 1.160.384,7/2"; `Linha` e valor em destaque); aviso cumprido ou dias cumpridos maiores que o contrato aceitos sem aviso; ano de 5 dígitos na admissão dá "data futura"; artigo do pedido: lista de saques do FGTS como fechada (faltam 70 anos, desastre natural, órtese ou prótese; Lei 8.036, art. 20, XV, XVI e XVIII); data impossível ou pela metade (31/02, sem o ano) só avisa quando o foco sai do campo (o Chromium não dispara `input` com valor vazio; `Campo` em partes-da-calculadora.tsx, vale para todas as calculadoras com data); "100 200" no FGTS lido como R$ 100.200 (espaço de milhar aceito desde 26/12); "1/3 das férias (1/3)" repete a quantidade na memória e no resumo.
- **Auditoria de 28/12/2026 (conferir o TRCT e comparador), aplicado:** comparador e TRCT pedem "Corrija" sempre que a calculadora mostra erro em algum campo (data apagada pela metade, salário inválido, admissão futura), e não "Preencha"; o TRCT não pede "Corrija" no pedido com aviso parcial e dias ainda vazios (o comparador já fazia assim desde 16/12); a frase do leitor de tela cita as verbas em branco também quando há diferença; saída de 2027 em diante: o comparador e as causas do TRCT avisam que o INSS usa a tabela de 2026 (gov.br/inss só traz a tabela "a partir da competência janeiro de 2026"); na justa causa, as causas do TRCT dizem que o 13º proporcional não é devido (Lei 4.090/1962, art. 3º); a dica da 1ª parcela do 13º diz que a do ano passado já foi descontada em dezembro (Lei 4.749/1965, arts. 1º e 2º: adiantamento entre fevereiro e novembro, ou com férias pedidas em janeiro). Contas: 76 linhas do TRCT e cerca de 630 valores do comparador batem centavo a centavo com a conta à mão.
- **Auditoria de 28/12/2026, sem fonte que decida (para o Renato):** contrato de 1 ano exato (10/12/2025 a 09/12/2026) entra como 12/12 de férias proporcionais, e na justa causa a pessoa perde o período inteiro (R$ 5.333,33 num salário de R$ 4.000); férias vencidas em "Nenhum" com datas que já fecham um período completo: um dia a mais de contrato derruba a demissão de R$ 14.519,17 para R$ 9.709,17 (sugestão: avisar quando as datas mostram um período completo).
- **Auditoria de 28/12/2026, para a próxima:** comparador entre 640 e cerca de 665 px corta a coluna "Justa causa" sem o aviso "Arraste" (o aviso some a partir de 640 px); a 320 px só cabe uma coluna de valores; o comparador não mostra linha para o desconto do aviso, a 1ª parcela do 13º e os outros descontos (o líquido cai sem explicação) e não diz em qual coluna os descontos passam das verbas; saque-aniversário marcado continua valendo na justa causa sem nota; salário negativo diz "use só números" em vez de "não pode ser negativo"; "13º sobre a projeção do aviso (2/12)" junta meses de dois anos sem dizer.

- **Auditoria de 23/12/2026, aplicado:** multa estimada do FGTS sem contar duas vezes o mês da saída e o 13º do ano (contrato de 01 a 15/12/2026 com R$ 3.000: R$ 108,57 → R$ 56,00; teste novo); nota de que o IR do saldo pode sair pela soma com o salário pago no mesmo mês (Lei 7.713, art. 7º, § 1º); resumo copiado com "sobre o valor informado" e com o desconto que sobra; exemplo do artigo de rescisão indireta com as férias vencidas do 2º período (bruto R$ 7.513,88 → R$ 10.847,21; líquido R$ 7.206,26 → R$ 10.539,59; CLT, arts. 130 e 146).
- **Auditoria de 23/12/2026, para a próxima (sem urgência):** IR do saldo somado ao salário pago no mesmo mês poderia virar campo (hoje é só a nota); depósito de 8% do pedido e da justa causa não aparece na tela; exemplo da página sem dizer "sem férias vencidas"; "fica de fora" sem a regra das faltas no 13º (Lei 4.090, art. 1º, § 2º); "Última revisão: 19 de outubro de 2026, em 18 situações" e `REGRAS_DA_RESCISAO.revisadoEm` desatualizados (a referência tem 20 casos e a conta mudou em 11/12 e 23/12); saída em ano distante (2012, 1900) calcula com as tabelas de 2026 sem aviso; "0" dias de aviso cumpridos mostra mensagem do motor diferente da do "-1"; componentes compartilhados: "Selecione o resumo e copie" sem resumo visível quando a área de transferência é negada, erros de campo não anunciados ao leitor de tela, "3,000.00" com mensagem de casas decimais, contraste do foco abaixo de 3:1.


- **Auditoria de 11/12/2026 (sem fonte que decida, avisar o Renato):**
  - prazo de concessão das férias que vence durante a projeção do aviso (ex.: admissão 10/02/2024,
    saída 20/01/2026, prazo 09/02/2026, projeção até 22/02/2026): a conta paga simples; a dobra
    nesse caso é controversa (Súmula 371 do TST, não aberta);
  - 1ª parcela do 13º informada maior que o 13º devido é aceita sem aviso (os descontos maiores que
    as verbas já têm nota na tela);
  - `aria-live` lê o líquido a cada tecla (já anotado); sem botão "Limpar" (o cálculo é ao vivo);
  - "3.00" é lido como R$ 3,00 (coerente com o leitor de valores de todo o site).
- ~~Data apagada pela metade: o aviso dizia "Preencha o salário e as datas".~~ **Corrigido em
  11/12/2026** (o formulário recebe o aviso do campo e pede para corrigir).
- **Projeção do aviso no acordo:** fontes divergem; a calculadora não
  projeta e o texto diz isso.
- **Auditoria de 04/12/2026 (conferir TRCT e comparador; sem fonte que decida, avisar o Renato):**
  - Exatamente 1 ano de contrato (admissão 10/03/2025, dispensa 09/03/2026): a conta dá 0 ano
    completo (aviso de 30 dias, e recusa 1 período de férias vencidas); a partir de 10/03, 33 dias.
    O Código Civil (art. 132, § 3º) faz o prazo em anos vencer no dia de igual número; a contagem
    dos 12 meses de vigência para férias (CLT, art. 130) pode ler diferente. Mantido.
  - Modelo do TRCT em vigor: a Portaria MTE 1.621/2010 foi revogada pela Portaria MTP 671/2021,
    que não abriu (in.gov.br 502). As rubricas foram conferidas nas instruções de 2012.
  - Multa de 20% do acordo para quem está no saque-aniversário: o art. 20-D, § 7º, fala só da
    despedida sem justa causa; a tela manda conferir no app FGTS.
  - Uso, baixo: FGTS para fins rescisórios inválido com o campo escondido é ignorado nas colunas
    do comparador; `lerReais` aceita "12 3" como 123 (compartilhado com todas as calculadoras);
    o conferidor some e volta enquanto a calculadora está inválida.
- **Contrato temporário (Lei 6.019/1974):** regras não pesquisadas; só a
  menção.

### Auditoria de 26/11/2026: não corrigido (baixo ou decisão)

- `Escolha` (listas) não marca `aria-invalid` quando há erro (ex.: férias vencidas demais); a mensagem é lida pelo `aria-describedby`.
- `data-track="artigo:ferramenta-inline"` também nas páginas de calculadora: decisão de medição do Renato antes de mudar.
- Férias vencidas com padrão "Nenhum": quem nunca tirou férias e não mexe no campo fica sem o período (decisão de produto).
- Aviso trabalhado na demissão com mais de 30 dias e dobra das férias pela data de saída: interpretações já registradas acima.
- `aria-live` lê o líquido a cada tecla.

- **Auditoria de 03/12/2026 (acordo e pedido de demissão; sem fonte que decida, avisar o Renato):**
  - ano de serviço para o aviso proporcional: admissão em 01/02/2025 e saída em 31/01/2026 dá
    "0 anos" e 30 dias de aviso. O perito esperava 33. A Lei 810/1949, art. 1º (ano = do dia do
    início ao dia e mês correspondentes do ano seguinte), já usada nas férias, fecha o ano em
    01/02/2026, como faz o motor. Fica como está até a Nota Técnica MTE 184/2012 ser lida;
  - acordo sem projeção do aviso no 13º e nas férias: a CLT (arts. 484-A, II, e 487, § 1º) não
    diz se projeta o aviso inteiro, a metade ou nada. O artigo já avisa;
  - "outros descontos" sem teto: o art. 477, § 5º limita "qualquer compensação" a um mês de
    remuneração, mas nem todo desconto é compensação (pensão, por exemplo). O motor limita só o
    desconto do aviso;
  - data apagada pela metade: o campo mostra o erro, mas a caixa do resultado diz "Preencha o
    salário e as datas" (o erro fica só dentro do campo).
  - **auditoria de 15/12/2026:** saída depois de 20/12 com a 2ª parcela do 13º já paga: o
    formulário só aceita a 1ª parcela, então o 13º sai inteiro na rescisão. Fica como pergunta
    de produto (campo da 2ª parcela ou aviso), não como erro de conta;
  - **auditoria de 15/12/2026:** prazo de pagamento (saída + 10 dias, art. 477, § 6º) que cai
    em fim de semana ou feriado: a CLT não diz se antecipa ou prorroga. A tela mostra a data
    corrida;
  - **auditoria de 15/12/2026:** a Lei 810/1949 (contagem de ano) deu 404 no Planalto e na
    Câmara; a contagem foi conferida pelo Código Civil, art. 132, § 3º, que diz o mesmo.
  - **auditoria de 15/12/2026 (QA):** o que a pessoa digita antes de a página terminar de
    carregar some quando o JavaScript chega (o formulário do servidor é sempre em branco;
    `rescisao/formulario.ts`). Mudança de arquitetura do formulário, não de texto: fica para
    uma tarefa própria;
  - **auditoria de 15/12/2026 (QA):** com valores absurdos (salário de R$ 9.999.999,99) a 320
    px, palavras quebram no meio ("Descont|os"), sem rolagem lateral. Só com valores fora do
    real; fica anotado;
  - **auditoria de 15/12/2026 (QA):** saída muito no futuro (2030) é aceita com as tabelas de
    2026 sem aviso; data impossível (31/02) só mostra o erro ao sair do campo.

## Decisões

- **Título** "Calculadora rescisão CLT 2026: com FGTS e multa de 40%":
  junta "clt", "2026" e "com fgts e multa" do autocompletar.
- **Tabela comparando os 4 motivos** com valores do mesmo exemplo.
- **FAQ com 4**: prazo, aviso trabalhado ou indenizado, aviso no pedido,
  seguro no acordo.
- **Links:** para o artigo da demissão e a calculadora de IR; o artigo da
  demissão linka para cá.

## Para medir

A partir de ~10/11 e no pico de dezembro e janeiro: "calculadora rescisão",
"calculadora rescisão clt 2026", "calculadora rescisão trabalhista",
"calculadora rescisão com fgts e multa", "calculadora rescisão acordo".

## Auditoria e evolução (19/10/2026)

Pedido do Renato: auditar e evoluir a calculadora, com a conferência do TRCT
como prioridade, e só publicar depois dos testes.

### O que a auditoria achou

| problema | gravidade | evidência | correção |
|---|---|---|---|
| A projeção do aviso que completava um período de férias apagava os 12/12 daquele período | crítica | admissão 01/02/2023, saída 20/01/2026: a conta antiga recomeçava o período no aniversário dentro da projeção e pagava 1/12 em vez de 12/12 + 1/12 | avos contados desde o início do período em curso até o fim projetado (podem passar de 12) |
| Saldo de salário errado para quem entrou no mesmo mês da saída | alta | admissão 15/10, saída 20/10: pagava 20 dias em vez de 6 | dias contados desde a admissão |
| Pedido de demissão sem cumprir o aviso: nenhum desconto | alta | CLT, art. 487, § 2º | opções cumprido, em parte, não cumprido e dispensado; desconto até um mês de remuneração (art. 477, § 5º) |
| 1ª parcela do 13º já paga não era descontada | alta | saídas depois do pagamento da 1ª parcela | campo no cálculo detalhado |
| Férias vencidas nunca em dobro; só 0 ou 1 período | alta | CLT, arts. 134, 137 e 146 | até 2 períodos; dobra automática quando o prazo de concessão acabou antes da saída, com o terço sobre a dobra (Súmula 328) |
| Multa do FGTS sobre "saldo do extrato" | alta | a base legal são os depósitos do contrato com correção, mesmo os sacados (Lei 8.036, art. 18, § 1º), sem a distribuição de resultado (art. 13, § 7º) | campo "FGTS para fins rescisórios", com explicação; sem ele, estimativa identificada |
| Sem média de variáveis, adiantamentos e outros descontos | média | — | cálculo detalhado |
| Sem prazo de pagamento | média | CLT, art. 477, § 6º | data-limite no resultado e na memória |
| Contas em reais com ponto flutuante | baixa | — | motor em centavos inteiros |

Conferido e mantido: aviso 30 + 3 por ano até 90; projeção do aviso
indenizado na demissão sem justa causa (art. 487, § 1º; Súmula 371), contada
do dia seguinte (Súmula 380); 13º com 15 dias; férias com fração acima de 14
dias; Súmulas 171 e 261; sem INSS e IR no aviso indenizado e nas férias
indenizadas; FGTS de 8% sobre saldo, aviso e 13º (Súmula 305); acordo do art.
484-A (metade do aviso e da multa, saque de até 80%, sem seguro, § 2º).

### Pontos controversos (sinalizados na página)

- Projeção do aviso no acordo: a conta não projeta.
- Aviso proporcional no pedido de demissão: a conta usa 30 dias.
- Dias de aviso acima de 30 em aviso trabalhado: a conta trata como cumprido.
- Início do prazo de 10 dias no aviso indenizado: a conta usa a data da
  comunicação. A OJ 162 da SDI-1 (contagem do prazo) não pôde ser conferida:
  o site do TST bloqueia acesso automático.
- INSS do empregado sobre o 13º da projeção: a conta desconta, como regra
  geral do 13º (pendente desde o artigo da demissão).

### O que mudou

- Motor novo em `src/lib/trabalhista/`: `datas.ts` (datas em UTC, bissextos,
  soma de meses), `parametros.ts` (regras e data da revisão) e `rescisao.ts`
  (verbas, descontos, FGTS, prazo, validação). Usa o motor de INSS e IR de
  `src/lib/tributos`. O `src/lib/rescisao.ts` antigo saiu.
- Interface (`calculadora-rescisao.tsx`): resultado "Quanto você deve receber
  de rescisão?", FGTS separado do pagamento da empresa, seguro-desemprego como
  direito à parte, memória de cálculo por verba (quantidade, fórmula,
  explicação), etiquetas de informado e estimado, copiar, WhatsApp e imprimir.
- `conferir-trct.tsx`: compara 6 linhas do termo com a estimativa; diferença
  acima de R$ 1 é destacada com causas comuns, sem afirmar erro da empresa.
- `comparador-de-rescisao.tsx`: os 4 tipos de saída com os mesmos dados,
  com aviso de que é hipotético.
- As três ferramentas usam os mesmos dados digitados
  (`src/components/rescisao/formulario.ts`), só na memória do navegador.

### Testes

`npm test`: 18 situações conferidas com uma conta de referência escrita à
parte em Python (`tests/referencia/rescisao.py`), mais testes de valores
conferidos à mão, férias em dobro, FGTS (estimativa, saque-aniversário, saque
por modalidade), desconto maior que as verbas, entradas inválidas e datas.
No navegador: valores, TRCT, comparador, erros, 320/390/1280 px e
acessibilidade (axe, WCAG 2.2 AA) em todas as páginas.

### Fora da conta

Contrato de experiência e prazo determinado, rescisão indireta, culpa
recíproca, falecimento, estabilidades, convenção coletiva e faltas (que reduzem
os dias de férias, art. 130).
