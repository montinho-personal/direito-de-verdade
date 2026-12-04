# Estabilidade da gestante (`/artigos/estabilidade-da-gestante`)

## Por que existe

Tema trabalhista de alta procura que o site não tinha. Pedido do Renato em 06/11/2026: criar os três próximos sem prints e anotar o que falta. Sem época de pico. Revisado com o SerpApi em 04/12/2026 (rotina diária).

## Prints recebidos

Dados do SerpApi de 04/12/2026 (Google Brasil, celular, São Paulo, pt-BR), em `prints/estabilidade-da-gestante/`.

| print | conteúdo | onde entrou |
|---|---|---|
| `estabilidade-gestante.json`: autocompletar | CLT, artigo 391, quanto tempo, 5 meses após o parto, após retorno da licença, experiência, prazo determinado, temporário (Lei 6.019), pedido de demissão, pós-parto 1 ano | H2 "O que diz a CLT", "Quanto tempo dura", H3 da volta da licença, H2 de experiência e temporário; "1 ano" respondido no H2 de duração (a lei fala em 5 meses) |
| `estabilidade-gestante.json`: As pessoas também perguntam | O que diz a CLT; quanto tempo após a gravidez; nova lei para gestantes em 2026; artigo 391 | H2 da CLT (com 391 e 391-A), H2 de duração, FAQ da nova lei |
| `estabilidade-gestante.json`: Outras pessoas pesquisaram | CLT, 12 meses, ADCT, CF, rescisão indireta, doméstica, indenização substitutiva | doméstica (H2 novo, LC 150), indenização substitutiva (H2 da demitida), ADCT no lead; 12 meses no H2 de duração |
| `estabilidade-gestante.json`: visão de IA | resposta direta: proíbe demissão da confirmação até 5 meses; vale sem aviso, em experiência e aviso prévio; reintegração ou indenização substitutiva. Cita TRT4, TST, Jusbrasil, escritório | lead reescrito no mesmo formato, com experiência e Súmula 244 |
| `demitida-gravida-o-que-fazer.json`: autocompletar | descobri depois, sem saber, experiência, valor, quais os direitos | FAQ "descobri depois"; H2 "quais os meus direitos e o que fazer"; FAQ do custo |
| `demitida-gravida-o-que-fazer.json`: As pessoas também perguntam | quanto custa demitir grávida; prazo para demitir; não quero mais trabalhar; fui demitida, quais direitos | FAQ do custo; H2 da demitida; H2 do pedido de demissão (abre mão da estabilidade) |
| `demitida-gravida-o-que-fazer.json`: Outras pessoas pesquisaram | quanto devo receber, não quero voltar, sou obrigada a voltar, um mês depois descobri, temporário, perdi o bebê, indenização, faltas, justa causa | ver Decisões |
| `demitida-gravida-o-que-fazer.json`: visão de IA | lista de passos: confirmar a data, avisar por escrito, guardar documentos, reintegração ou indenização, 2 anos. Cita GOV.BR (cartilha do MTE), TST, escritórios, Âmbito Jurídico, YouTube | passo "guarde os documentos" e prazo de 2 anos com a fonte (CF, art. 7º, XXIX) |

**Formato:** texto. Os primeiros resultados são artigos (TRT4, Jusbrasil, Gupy, Centro Paula Souza, TST, Conjur; na segunda busca, TST, blogs de escritórios, cartilha do MTE). Sem calculadora nem mapa.

**Concorrentes:** TRT4 (página da Escola Judicial de 2014), Jusbrasil, Gupy (blog de RH), Instagram (4º), Centro Paula Souza (manual interno). Na segunda busca, 5 dos 8 são escritórios e blogs. Fracos (rede social, página antiga, blogs): prioridade mantida.

## Fontes confirmadas

| fato | fonte | tipo |
|---|---|---|
| Vedada a dispensa sem justa causa da gestante, da confirmação da gravidez até 5 meses após o parto | ADCT, art. 10, II, b (citado pelo STF e pela Súmula 244); cartilha Proteja a Maternidade (MTE, gov.br) | oficial |
| Basta a gravidez anterior à dispensa sem justa causa, mesmo sem conhecimento (RE 629053) | STF, Tema 497 | oficial |
| Desconhecimento não afasta a indenização (I); reintegração só durante o período, depois salários e demais direitos (II); estabilidade no contrato por tempo determinado (III) | Súmula 244 do TST, Res. 185/2012 (juslaboris, `2012_res0185.pdf`) | oficial |
| Gravidez não é justo motivo (391); gravidez no aviso prévio e adotante (391-A); licença de 120 dias, até 28 dias antes do parto (392); experiência é prazo determinado (443, § 2º, c); justa causa (482); pedido de demissão do estável (500) | CLT, texto atualizado (Câmara) | oficial |
| Doméstica: mesma estabilidade, inclusive no aviso prévio | LC 150/2015, art. 25, parágrafo único (Câmara) | oficial |
| Ação trabalhista até 2 anos após o fim do contrato | CF, art. 7º, XXIX (Câmara) | oficial |
| Experiência e prazo determinado com estabilidade; gravidez no aviso prévio | TRT4, Escola Judicial (12/05/2014), confirma a Súmula 244, III | oficial (tribunal), usado só como apoio |

## Pendente

- **Tema 55 do TST** (pedido de demissão da gestante sem assistência sindical é inválido): as páginas do TST não abriram na rede da sessão (HTTP 202). A página cita só o art. 500 e diz que o pedido "pode ser anulado".
- **Temporário (Lei 6.019):** a página só linka `/artigos/trabalho-temporario`, que tem a mudança de 2026 com dois veículos. Trocar pela fonte oficial do TST quando abrir.
- **"Não quero voltar" / "sou obrigada a voltar"** (recusa da reintegração): sem fonte oficial lida; as páginas que ranqueiam são de escritórios. Pista: jurisprudência do TST sobre recusa de reintegração.
- **"Nova lei para gestantes em 2026"**: a FAQ diz que a regra dos 5 meses continua no texto atualizado da CLT e cita a Lei 15.371/2026 (pai). Conferir de novo na próxima revisão.

## Decisões

- Sem ferramenta embutida: nenhuma calculadora calcula a indenização da estabilidade; o texto linka a calculadora de rescisão para conferir as verbas pagas.
- Contrato de experiência passou de "decisões diferentes" para "sim", pela Súmula 244, III (antes sem a fonte lida). O artigo do contrato de experiência ainda diz "decisões diferentes": anotado no doc dele para a próxima revisão.
- Indenização: o texto diz "salários e demais direitos" (Súmula 244, II); a lista da visão de IA (13º, férias + 1/3, FGTS) ficou de fora por não estar na fonte.
- "12 meses" e "1 ano": a lei diz 5 meses; o texto manda conferir a convenção coletiva com o sindicato, sem afirmar que alguma preveja mais.
- Ficou de fora: perdi o bebê (anotado em licença-maternidade, CLT art. 395); faltas da gestante (anotado em faltas justificadas, CLT art. 392, § 4º, II); rescisão indireta da gestante (sem fonte específica); "prazo para demitir gestante" (respondido pela duração).

## Para medir

A partir de ~18/12/2026: "estabilidade gestante", "estabilidade gestante quanto tempo", "estabilidade gestante contrato de experiência", "demitida grávida o que fazer", "estabilidade gestante doméstica".
