# Artigo: consumação mínima, couvert, 10% e comida no cinema (`/artigos/consumacao-minima`)

Criado e publicado em 08/12/2026, pedido do Renato ("Pode criar os 3 próximos"), 2º dos três
(antes: aposentadoria especial; depois: multa para cancelar academia ou faculdade).

## Por que existe

Pauta (linha 3 da lista de novembro): a visão de IA da busca de venda casada citava cinema,
consumação mínima e escola como exemplos, e o artigo de venda casada deixou esses casos de fora
por falta de fonte oficial. Esta peça traz os casos com fonte (Procon e STJ) e linka a venda
casada, sem repetir o artigo 39 inteiro.

## Prints recebidos (SerpApi, 08/12/2026)

JSON em `prints/consumacao-minima/`. Celular, São Paulo. 5 consultas: 2 páginas, 2
autocompletares e 1 pedido a mais para a visão de IA da 1ª busca. A 3ª busca da pauta
(`lista de material escolar abusiva`) não foi feita: o site já tem o artigo de material escolar
(revisado com SerpApi em 22/11/2026); aqui só entra um link para ele.

| busca | conteúdo | onde entrou |
|---|---|---|
| `consumação mínima é legal`, autocompletar (`consumação mínima`) | em restaurantes · **é ilegal** · **cdc artigo** · cdc · **é uma prática abusiva** · é proibido · em inglês · **é crime** · praia grande · porto seguro · porto de galinhas · é permitido · **em bares** · axe moi · **significado** | título, lead e 1º H2 (ilegal, CDC art. 39, bares); FAQ "é crime?" e "o que significa?". Praias e casa noturna com nome: fora |
| idem, PAA | **O que significa consumação mínima?** · Sou obrigado a pagar antes de consumir? · **Sou obrigado a pagar a taxa de serviço do restaurante?** · **Pode tirar o couvert da conta?** | H2 da taxa de serviço e H2 do couvert (pergunta literal); "o que significa" na FAQ. Pagar antes de consumir: fora (sem fonte oficial lida) |
| idem, visão de IA | ilegal; CDC trata como prática abusiva e venda casada; em SP, **Lei 11.886/2005**; pode cobrar entrada e couvert artístico informado; recusar e ir ao Procon. Fontes: Alesp (notícia de 2005), Jusbrasil (2), Facebook, O Globo, Instagram (3), Procon SC | não é fonte. **A lei citada está revogada** (Lei 17.832/2023, consolidação): o texto cita o art. 109 da lei nova e explica a troca. Formato (sim/não + o que pode cobrar + o que fazer) copiado no lead e na tabela |
| idem, orgânicos | Alesp (notícia de 2005), Jusbrasil, Migalhas, Jusbrasil, Facebook, Instagram, Jusbrasil, Gazeta do Povo ("consumação mínima pode voltar") | o site não aparece. Alesp com notícia de 2005 de lei revogada, Jusbrasil e redes sociais: concorrência fraca |
| `pode entrar com comida no cinema`, autocompletar | cinemark · uci · vip · kinoplex · moviecom · **sem ser do cinema** · gnc · **do shopping** · cinépolis · cinesystem · shoppings com nome | H2 do cinema (regra geral vale para qualquer rede). Nomes de rede e shopping: fora (marca) |
| idem, PAA | Pode entrar com McDonald's no Cinemark? · **O que pode levar no cinema para comer?** · Pode levar Burger King no cinema? · Qual foi o primeiro filme do mundo? | H3 "O que levar no cinema para comer?"; as perguntas de lanchonete viraram, sem marca, a FAQ do fast food. Primeiro filme: fora (fora do tema) |
| idem, visão de IA | pode levar itens similares aos da bombonière; STJ REsp 1.331.948 e CDC 39, I; pode barrar comida de cheiro forte se avisar. Fontes: Prefeitura de Sorocaba, G1, Instagram (3), Facebook do STJ, YouTube, TikTok | não é fonte. Conferido na notícia do STJ (2016) e no Procon Sorocaba |
| idem, orgânicos | Jusbrasil, **Procon Sorocaba**, Instagram, Reddit, Idec, MPGO, G1 | o site não aparece. Reddit e Instagram no top 4: concorrência fraca |

**Formato:** artigo. Sem calculadora, sem mapa, sem vídeo no topo.

## Fontes confirmadas (08/12/2026)

| fato | fonte | tipo |
|---|---|---|
| Art. 39, I (condicionar a outro produto ou a limites quantitativos), III e parágrafo único (produto sem pedido = amostra grátis), V (vantagem manifestamente excessiva); art. 42, parágrafo único (dobro); art. 56 (sanções) | CDC, texto atualizado (Câmara) | oficial |
| SP: proibida a consumação mínima em bares, boates e congêneres, inclusive por drinques, vales e brindes (art. 109); Lei 11.886/2005 consolidada e revogada formalmente "sem modificação do alcance" (arts. 3º, XVII, e 211). A ADI no TJSP sobre a lei atingiu só os arts. 194 e 195 | Lei 17.832/2023, texto compilado (Alesp); ficha da Lei 11.886 ("Revogada pela Lei 17.832") | oficial |
| Consumação mínima proibida; só entrada e consumo; couvert artístico só com apresentação e aviso na entrada e no cardápio; 10% facultativo e não automático; proibida multa por perda de comanda | Procon SC, "Dicas do Procon SC para consumo em bares e restaurantes", 06/10/2026 | oficial |
| Cinema: pode entrar alimento igual ou similar ao vendido, mesmo de outra marca; pode barrar gorduroso, de odor forte, molho ou sorvete se não vender e avisar; se não vende nada, pode proibir com aviso | Procon Sorocaba (Prefeitura de Sorocaba), 11/09/2025 | oficial |
| STJ, 3ª Turma, REsp 1.331.948, relator Villas Bôas Cueva: impor compra só no cinema é venda casada dissimulada; efeitos limitados à comarca de Mogi das Cruzes | notícia do STJ de 16/06/2016 (lida por agente de busca; o site do STJ recusa curl daqui) | oficial |

## Pendente

- **Acórdão do REsp 1.331.948:** só a notícia do STJ foi lida (o acórdão está em PDF no site do
  STJ, que bloqueia acesso automático daqui). A frase "iguais ou similares" vem do Procon
  Sorocaba, não do acórdão.
- **"Sou obrigado a pagar antes de consumir?"** (ficha pré-paga, cartão de consumo): sem fonte
  oficial lida.
- **Couvert de entrada:** o texto aplica o art. 39, III do CDC (amostra grátis). Se aparecer
  orientação de Procon sobre o pãozinho, citar.
- **"Consumação mínima pode voltar"** (Gazeta do Povo): projeto não identificado; acompanhar
  na rotina mensal de alerta de regra.

## Decisões

- Slug `consumacao-minima` (busca principal); cinema, couvert, 10% e comanda como H2 e H3.
- Nada de nome de rede de cinema ou de lanchonete, mesmo nas perguntas do Google.
- A lei revogada aparece no texto só para explicar a troca: é o que os concorrentes e a visão
  de IA ainda citam, e é o dado que só este artigo tem.
- Material escolar: só um link para o artigo que já existe.

## Para medir

A partir de ~22/12/2026: `consumação mínima é legal`, `consumação mínima é ilegal`,
`consumação mínima lei`, `taxa de serviço é obrigatória`, `pode tirar o couvert da conta`,
`pode entrar com comida no cinema`, `o que pode levar no cinema para comer`.
