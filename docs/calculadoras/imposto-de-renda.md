# Calculadora: imposto de renda 2026 do salário (`/calculadoras/imposto-de-renda`)

Escrita e publicada em 19/10/2026, a partir dos prints do Renato. Usa a
mesma ferramenta (`calculadora-ir-salario`) do artigo da isenção de R$ 5 mil.

## Por que existe

"Calculadora imposto de renda 2026" e "calcular imposto de renda salário"
são buscas de quem quer a conta pronta, diferentes de "isenção imposto de
renda 5 mil" (o artigo). Os resultados são calculadoras (Contec, DIEESE,
Brasilprev, Receita).

## Prints recebidos

Duas buscas pedidas ao Renato em 19/10/2026, recebidas às 15h08. Prints em
`docs/calculadoras/prints/imposto-de-renda/` (os da segunda busca começam
com `calcular-salario-`).

| print | conteúdo | onde entrou |
|---|---|---|
| Autocompletar `calculadora imposto de renda 2026` | g1; receita federal; mensal; autonomo; aluguel; anual; salario; clt | "salário mensal e CLT" no título; H2 de autônomo, aluguel e anual. "g1" e "receita federal" são navegação |
| Visão geral de IA (1ª busca) | indica o simulador de alíquotas efetivas da Receita e a calculadora do Contábeis; regras da Lei 15.270 | passo 4 do cálculo. Não é fonte |
| PAA e resultados (1ª busca) | Como calcular o IR de 2026? · Quem ganha 7 mil paga quanto? · Quem ganha R$ 8.000 paga quanto? · Simulador de restituição 2026? Resultado: Contec "Calculadora de IRRF 2026: isenção até R$ 5 mil" | H2 do cálculo, H2 de 7 mil e de 8 mil; FAQ da restituição |
| Autocompletar `calcular imposto de renda salário` | salário 2026; desconto imposto de renda salário; como calcular sobre salário 2026/2025; no salário mensal; salário mínimo | H2 "Como calcular o imposto de renda mensal de 2026?"; FAQ do salário mínimo |
| Visão geral de IA (2ª busca) | passo a passo: bruto, INSS, R$ 189,59 por dependente | lista de passos |
| PAA e resultados (2ª busca) | Quem ganha R$ 7.000 paga quanto? · Quem ganha 6.000 paga quanto? · Quem ganha R$ 8.000? · Como calcular o IRPF mensal para 2026? Resultados: DIEESE, Brasilprev | H2 de 6 mil; título do H2 do cálculo com "mensal" |

## Fontes confirmadas

As mesmas do [artigo da isenção](../artigos/isencao-imposto-de-renda-5-mil.md):
tabela mensal de 2026 e exemplos da Receita, art. 3º-A e 11-A da Lei 9.250
atualizada (Câmara), INSS de 2026. Valores dos exemplos: cálculo próprio com
o motor `src/lib/tributos/`; o de R$ 6.000 tem a mesma redução do exemplo 4
da Receita (R$ 179,75), mas o exemplo usa o INSS de 2025.

## Pendente

- **Auditoria de 24/12/2026, aplicado:** memória com empate entre o INSS e o simplificado (R$ 5.754,89: dizia "as deduções legais, que são maiores"; agora "são iguais; o resultado é o mesmo"); dica dos dependentes ("pode diminuir a base em até R$ 189,59", só quando as deduções passam do simplificado); artigo da isenção: 10% dos dividendos sobre o total pago quando passa de R$ 50 mil no mês (Lei 15.270, art. 6º-A).
- **Auditoria de 24/12/2026, para a próxima:** sem salário, o erro dos dependentes não é anunciado na região viva; região viva fala a cada tecla; "5,500.00" com a mensagem de casas decimais; anel de foco com contraste abaixo de 3:1 (estilo compartilhado); "PL 1.087/2025 aprovado no Senado em 5/11/2025" ainda sem conferência em fonte oficial.
- **Auditoria de 30/12/2026 (conferir o holerite e comparador de salário), aplicado:** comparador: na redução de salário que leva o IR a até R$ 10,00 (5.027,94 → 5.027,93), o resumo dizia "o líquido cai R$ 10,01" com o líquido subindo; agora diz que o líquido sobe e cita a Lei 9.430/1996, art. 67; redução que não muda o líquido diz isso, e não "cai R$ 0,00"; a linha do IR mostra "Não retido", como a calculadora, quando há imposto devido de até R$ 10,00; o sinal de menos tipográfico (−) recebe a mesma mensagem do hífen. Conferidor: INSS, IR e pensão somados acima dos vencimentos dão erro (antes, pensão de 6.000 num holerite de 6.000 "batia"); a mensagem de espera pede só o campo que falta; o rótulo da pensão cita decisão judicial, acordo homologado ou escritura pública (Lei 9.250/1995, art. 4º, II). Leitor de valores: "r$" minúsculo aceito (teste em tests/dinheiro.test.mjs). Rodapé "Regras de 2026 revisadas em": 30/12/2026, porque os dois especialistas conferiram hoje as faixas do INSS e do IRRF, dependente, simplificado e redução no gov.br (estava em 19/10, e o "Como calculamos" dizia 18/12). Contas: 30 casos do conferidor e 14 pares do comparador (28 colunas, iguais à calculadora) batem centavo a centavo.
- **Auditoria de 30/12/2026, para a próxima:** o conferidor não compara o líquido (só INSS e IR; recurso novo, se o Renato quiser); nenhuma dica avisa para não tirar vale-transporte, plano de saúde e faltas do total de vencimentos; erro falso no INSS que pisca enquanto se corrige os vencimentos (mesma causa da região viva que fala a cada tecla); aviso "Arraste" aparece de cerca de 420 a 639 px com a tabela cabendo, a seta cai sozinha a 390 px, e a região rolável tem parada de Tab no computador; no comparador, a 390 px a coluna "Novo" fica escondida e, rolada, a coluna "Atual" perde o "R$" sob a coluna fixa; enquanto se digita o novo salário aparece por instantes uma "redução" com a nota da Constituição; trocar de modo apaga o campo sem anúncio; "," sozinho sem dica no comparador; salários iguais com IR de até R$ 10,00 sem a nota do art. 67; "pensão alimentícia, que reduz o imposto" é absoluto (só reduz quando as deduções legais passam do simplificado); "o imposto de renda não muda" quando só o IR devido (não retido) sobe; percentual ora com, ora sem casa decimal.

- **Fronteira do art. 67 da Lei 9.430/1996 (auditoria de 18/12/2026):** em R$ 5.027,94 a conta dá
  IR de R$ 10,01 (exato 10,0016), retido; uma folha que arredonde a redução 1 centavo diferente
  chega a R$ 10,00 e não retém, e a conferência mostra "holerite menor em R$ 10,01". A lista de
  causas já cita o art. 67. Não mexi: tratar como "confere" seria regra sem fonte.
- **Comparador sem pensão alimentícia (auditoria de 18/12/2026, para o Renato):** a pensão reduz o
  IR (Lei 9.250/1995, art. 4º, II) e o comparador não tem o campo; hoje há uma nota mandando usar a
  calculadora principal. Opções: (a) manter a nota; (b) campo de pensão no comparador.

- **Auditoria de 12/12/2026 (baixo, sem conta errada):**
  - "Não deu para copiar... selecione o resumo": o resumo não aparece na página (componente compartilhado `Compartilhar`; vale para todas as calculadoras);
  - valores da lei escritos no texto do componente (R$ 2.428,80, R$ 5.000, R$ 978,62, 0,133145): trocar por `parametros-2026.ts` antes das tabelas de 2027;
  - caixa de detalhes fechada pela pessoa não mostra que tem erro dentro;
  - ",," e ".." com mensagem de casas decimais; "1.234.56" aceito como R$ 1.234,56;
  - na impressão, a memória de cálculo sai fechada;
  - citação do exemplo 5 da Receita, no artigo da isenção, entre aspas mas não literal ("se utiliza nessa tabela de redução o valor do salário (R$ 7.607,20), e não o da base de cálculo"): ajustar na próxima revisão do artigo.

- **Carnê-leão (autônomo e aluguel):** o texto só diz que é pago pelo
  carnê-leão, sem detalhar deduções; não pesquisado. Aluguel coberto em 08/12/2026 pelo artigo
  `/artigos/imposto-de-renda-aluguel` (aplicar na próxima revisão: um link para ele onde o
  texto cita o carnê-leão; a calculadora não serve para aluguel, porque desconta INSS).
- **Link do simulador da Receita** citado pela IA: endereço não conferido.

### Auditoria de 27/11/2026: não corrigido (baixo)

- Textos da memória de cálculo com números fixos (R$ 2.428,80, R$ 5.000, R$ 7.350, 978,62 − 0,133145): trocar por `PARAMETROS_2026` na virada para 2027.
- Sem aviso de salário abaixo do mínimo; "1.5000" mostra mensagem de casas decimais.
- ~~Ferramentas irmãs: conferir-holerite sem erro para vencimentos "0" e pensão maior que os vencimentos; comparador-de-salario sem erro para salário "0" e mensagem de "centavos" no campo de %.~~ Corrigido na auditoria de 06/12/2026.

### Auditoria de 06/12/2026 (conferir-holerite e comparador-de-salario): não corrigido

- **Tolerância de 2 centavos no IR:** só a combinação de INSS truncado com redução da Lei 15.270 truncada dá 2 centavos (ex.: R$ 5.755,01). Ficou a tolerância de 1 centavo e um item novo na lista de causas ("diferença de poucos centavos costuma ser arredondamento"); mudar a tolerância é decisão do Renato.
- **Leitor de valores (`lerReais`, comum a todas as ferramentas):** "6.000.00" vira R$ 6.000,00 e "1.500.50" vira R$ 1.500,50, sem aviso. O palpite costuma ser certo; mudar afeta todas as ferramentas, então fica para uma revisão do leitor com testes próprios.
- **Base do IR x total de vencimentos:** a ferramenta usa o mesmo valor como base do INSS e rendimento do IR. A dica do campo agora manda deixar de fora reembolsos e verbas sem desconto de INSS; listar verbas uma a uma (salário-família, diárias, ajuda de custo) exige conferir cada uma na Lei 8.212, art. 28, § 9º, que não abriu nesta sessão.

## Decisões

- **Título** "Calculadora imposto de renda 2026: salário mensal e CLT":
  "mensal", "salário" e "clt" vêm do autocompletar; a descrição traz a
  isenção de R$ 5 mil (gancho do Contec e do DIEESE) e "grátis e sem cadastro".
- **H2 com os valores do PAA** (6, 7 e 8 mil) e tabela de 3 a 8 mil.
- **FAQ com 5 perguntas**: salário mínimo, até R$ 5 mil, dependente,
  restituição, 13º.
- **Links:** daqui para o artigo da isenção e a calculadora do 13º; do
  artigo da isenção para cá.

## Para medir

A partir de ~5/11 e em março de 2027: "calculadora imposto de renda 2026",
"calculadora imposto de renda 2026 mensal", "calcular imposto de renda
salário", "quem ganha 7 mil paga quanto de imposto de renda".

## Auditoria e evolução (19/10/2026)

Pedido do Renato: auditar e evoluir a calculadora sem refazer do zero.

### O que a auditoria achou

| problema | gravidade | evidência | correção |
|---|---|---|---|
| Texto dizia que o caso de R$ 6.000 era "o mesmo cálculo do exemplo oficial da Receita" | média (informação imprecisa) | o exemplo 4 da Receita usa R$ 649,60 de INSS (tabela de 2025) e chega a R$ 382,88; o nosso, com o INSS de 2026, a R$ 385,10 | texto explica a diferença e linka o exemplo |
| R$ 7.000: redução de R$ 46,605 sem regra de arredondamento definida | baixa (1 centavo) | o código antigo arredondava só o imposto final (R$ 754,75); o texto dizia redução de R$ 46,60, que não bate com nenhuma das duas contas | regra única: cada etapa arredondada ao centavo (redução R$ 46,61, imposto R$ 754,74); a página avisa que a folha pode diferir em 1 centavo. Correção da auditoria de 27/11/2026: a frase antiga dizia que, em 235 mil salários entre R$ 5.000,01 e R$ 7.350, só o de R$ 7.000 mudava; a recontagem do especialista tributário achou 58.729 salários (sem dependentes) com 1 centavo de diferença entre as duas regras, como R$ 5.271,88 (97,36 aqui, 97,37 arredondando só no fim). Não é erro legal: a Receita não fixa a regra, e a página avisa a diferença de 1 centavo |
| Pensão alimentícia judicial (dedução legal, Lei 9.250, art. 4º, II) não era aceita | média | campo inexistente | modo avançado com pensão |
| Horas extras e adicionais só entravam somados à mão no salário | baixa | — | campo próprio no modo avançado |
| "6 ou mais" dependentes calculava como 6 | baixa | select com 0–6 | campo numérico até 20 |
| Contas em ponto flutuante (reais com `Math.round(x*100+1e-6)`) | baixa (sem erro encontrado) | — | motor em centavos inteiros, com arredondamento explícito |
| Parâmetros de 2026 espalhados em `decimo-terceiro.ts` | manutenção | — | `src/lib/tributos/parametros-2026.ts`, único lugar com os números |
| Sem testes automatizados | alta para manutenção | — | `npm test` (tests/tributos.test.mjs) |
| Cabeçalho do site passava da tela em celulares de 320px (todas as páginas) | média | scrollWidth 355px em 320px | margem e logo menores só abaixo de 360px |
| Tabelas do texto com rolagem lateral não recebiam foco pelo teclado (WCAG) | média | axe: scrollable-region-focusable | `tabindex="0"` nas tabelas do texto e contorno de foco |

Conferido e correto: tabela do INSS de 2026 (Portaria Interministerial MPS/MF
nº 13/2026), tabela do IRRF, R$ 189,59 por dependente, desconto simplificado de
R$ 607,20 alternativo às deduções (Lei 9.250, art. 4º, § 2º; "substitui todas
as deduções legais", Receita), redução sobre o rendimento e não sobre a base
(art. 3º-A, §§ 1º e 2º, exemplo 5 da Receita).

### O que mudou

- **Motor:** `src/lib/tributos/parametros-2026.ts` (parâmetros por ano, com
  `revisadoEm`, a data da última conferência — só mudar depois de conferir de
  novo) e `src/lib/tributos/calculo.ts` (INSS por faixa, IRRF com memória de
  cálculo, salário líquido, comparação). `decimo-terceiro.ts` virou adaptador:
  13º e rescisão usam o mesmo motor, com resultados idênticos (testado).
- **Leitura dos campos:** `src/lib/dinheiro.ts` (valida e converte para
  centavos; mensagens de erro).
- **Calculadora:** salário líquido em destaque, barra de composição com
  legenda em texto, memória de cálculo em 12 passos, modo avançado fechado
  por padrão, copiar, WhatsApp e imprimir (nada sai da página sem clique).
- **Comparador** (`comparador-de-salario`): aumento em %, em R$ ou novo
  salário, com ganho líquido, diferenças de INSS e IR e quanto do aumento fica.
- **Conferência do holerite** (`conferir-holerite`): informado × estimado ×
  diferença, com causas comuns e sem afirmar erro da empresa.
- **Página:** H3 "Tabela do IRRF 2026", seções do comparador e do holerite,
  "Como calculamos" (regras, revisão, escopo, fora da conta, arredondamento,
  privacidade e aviso), FAQ da pensão (6 perguntas). Uma página pode ter
  várias ferramentas diferentes (cada uma uma vez).

### Testes

`npm test`: 5 exemplos oficiais da Receita, 29 salários (faixas e bordas,
dependentes, pensão, teto do INSS, simplificado × legais) com valores de uma
conta independente em decimal (Python), regras (redução sobre o rendimento,
nunca somar as deduções), comparador e leitura dos campos.

### Fora da conta (limitações declaradas na página)

Férias, previdência complementar (o limite de 12% é anual e a regra mensal não
foi conferida), parcela isenta de aposentados com 65 anos ou mais, pró-labore,
autônomos e mais de uma fonte pagadora.

### AdSense

O AdSense ainda não está ativo (`site.adsense` vazio). Quando ativar: não usar
anúncio dentro das ferramentas (entre campos e resultado ou na memória de
cálculo); com anúncios automáticos, conferir na pré-visualização do AdSense e
excluir áreas que caiam dentro das calculadoras; preferir posições entre seções
do texto, com espaço reservado para não deslocar o layout.
