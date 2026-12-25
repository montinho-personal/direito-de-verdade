# Calculadora: seguro-desemprego 2026 (`/calculadoras/seguro-desemprego`)

Escrita e publicada em 19/10/2026, a partir dos prints do Renato. Usa a
ferramenta `calculadora-seguro-desemprego` (a mesma do artigo
[seguro-desemprego 2026](../artigos/seguro-desemprego-2026.md)).

## Por que existe

"Calculadora seguro-desemprego" é a busca de quem quer a conta pronta. Os
concorrentes do topo (Carmelitas, UOL) só dão o valor; a nossa dá valor,
número de parcelas e total, com o arredondamento da lei.

## Prints recebidos

Recebidos em 19/10/2026 (computador, 17h27). Os dois chegaram só como
imagem na conversa, sem arquivo; a pasta
`docs/calculadoras/prints/seguro-desemprego/` fica à espera do reenvio.

| print | conteúdo | onde entrou |
|---|---|---|
| Autocompletar `calculadora seguro-desemprego` | 2026; econet; seguro desemprego; 2025; idinheiro; online; doméstica; catho; 2024; valor | "2026" e "online" no título; H2 da doméstica; H2 comparando 2026, 2025 e 2024; H2 de exemplos de valor. Econet, idinheiro e catho são navegação |
| Visão geral de IA | média dos 3 últimos salários brutos; faixas; piso R$ 1.621 e teto R$ 2.518,65; 3/4/5 parcelas; carência por pedido; cita UOL e Carmelitas | passo a passo da conta; tabela de parcelas completa (a da IA simplifica); FAQ do bruto ou líquido |

## Fontes confirmadas

As do artigo, mais: tabela de 2024 (faixas, teto R$ 2.313,74, mínimo
R$ 1.412, vigência 11/01/2024) na página do MTE "seguro-desemprego formal";
teto de 2025 (R$ 2.424,11) e piso de 2025 (R$ 1.518), **oficiais** na notícia do MTE "Seguro-Desemprego 2025: atualização das faixas e valores do benefício" (02/01/2025, https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2025/janeiro/seguro-desemprego-2025-atualizacao-das-faixas-e-valores-do-beneficio, lida em 13/12/2026: "invariável de R$ 2.424,11", vigência a partir de 11/01/2025), e "os novos montantes
valem tanto para quem recebe o seguro-desemprego como para quem ainda dará
entrada no pedido" na Agência Brasil de 12/01/2026. Exemplos: cálculo
próprio com `src/lib/seguro-desemprego.ts`.

## Pendente

- **Auditoria de 25/12/2026, aplicado:** mês trabalhado só em parte: dica no campo do último salário e frase no passo 1 das duas páginas ("vale o salário do mês completo, não o saldo de dias"; página do MTE "seguro-desemprego formal", aberta em 25/12/2026). Valores do resultado quebravam no meio do número no celular ("R$ 7.736,0" / "0"): o componente passou a usar a `Linha` compartilhada, com o valor sem quebra.
- **Auditoria de 25/12/2026, sem fonte que decida (decisão do Renato):** férias e hora extra na média. O FAQ e o artigo dizem "hora extra habitual entra; férias, 13º e salário-família ficam de fora", como a página do MTE ("horas extras, segundo sua habitualidade"; "as férias… não integram"). A Resolução Codefat 957/2022, art. 39, § 1º, manda usar o salário de contribuição (Lei 8.212, art. 28, I), pelo qual férias gozadas e hora extra eventual entrariam. As duas fontes são oficiais e divergem.
- **Auditoria de 25/12/2026, para a próxima:** teto no alto da faixa 2 (média de R$ 3.702,70 a R$ 3.703,98: a letra do art. 4º, § 4º, daria R$ 2.519; a ferramenta fica em R$ 2.518,65, o "invariável" do MTE); a Resolução 957 abriu no in.gov.br em 25/12/2026 (arts. 12, 36, 39, 41 confirmam o que as páginas citam); trocar a Agência Brasil da tabela de 2025 pela notícia do MTE de 02/01/2025; dica de meses: aviso prévio indenizado "poderá integrar" os meses trabalhados (página do MTE); "2.500.5" aceito como R$ 2.500,50 e mensagem errada para "2500,,", ambos no leitor `lerReais`, compartilhado; foco com contraste de 2,5:1 (estilo compartilhado); região viva relê o resultado a cada tecla.

- **Auditoria de 13/12/2026 (não mexidos):** "2.50" é lido como R$ 2,50 (leitura de valores
  compartilhada por todas as calculadoras; a tela avisa quando a média fica abaixo do mínimo);
  o `data-track` é o mesmo na página da calculadora e no artigo (padrão de todas as
  ferramentas; o GA4 separa pela página); os campos voltam vazios ao navegar e voltar.

- **Auditoria de 28/11/2026 (dúvidas sem fonte que decida, não mexidas):**
  - arredondamento no teto: a Lei 7.998, art. 4º, § 4º, manda arredondar para o real
    de cima, mas o MTE publica o teto como "invariável de R$ 2.518,65"; a ferramenta
    arredonda tudo menos o teto (leitura do MTE);
  - a média é arredondada para centavos antes da conta (R$ 2.100 / 2.100 / 2.100,01
    dá R$ 1.680; sem arredondar daria R$ 1.681): sem regra oficial lida;
  - onde o doméstico pede: a página do MTE diz "unidades de atendimento do MTE ou
    órgãos autorizados" e o FAQ do gov.br diz "apenas nas Superintendências"; o texto
    fala em "MTE ou Sine";
  - carência medida pelos meses dos 36 (a lei mede em 18, 12 e cada um dos 6): a
    tela avisa a exigência; pedir um segundo campo fica para decisão do Renato;
  - Resolução Codefat 957/2022 não abriu (in.gov.br com erro 502); as mudanças das
    Resoluções 1.027/2025 e 1.043/2026 não foram lidas.
- Prints em arquivo (reenvio).
- Faixas completas de 2025: lidas em 13/12/2026 na mesma notícia do MTE (até R$ 2.138,76 × 0,8; até R$ 3.564,96, excedente × 0,5 + R$ 1.711,01); a tabela da página segue só com piso e teto.
- INSS sobre a parcela: sem norma em vigor que mande descontar (a MP
  905/2019 perdeu a vigência); o texto não fala de INSS.

## Decisões

- **Título** "Calculadora seguro-desemprego 2026 online: valor e parcelas"
  (59): "2026" e "online" do autocompletar; "valor e parcelas" é o que
  a calculadora entrega a mais.
- **Descrição** com o teto e a promessa das três respostas (parcela,
  número, total).
- **Tabela de exemplos com totais** de 4 e 5 parcelas (os concorrentes só
  dão a parcela).
- **FAQ com 5**: bruto ou líquido, hora extra, reajuste para quem já
  recebia, salário mínimo, valor máximo.
- **Links**: para o artigo do seguro-desemprego e a calculadora de
  rescisão; o artigo linka para cá.

## Para medir

A partir de ~10/11 e no pico de janeiro: "calculadora seguro-desemprego",
"calculadora seguro desemprego 2026", "calculadora seguro desemprego
online", "calculadora seguro desemprego doméstica", "calculadora seguro
desemprego valor".
