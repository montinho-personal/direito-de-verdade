# Artigo: imposto de renda sobre aluguel recebido (`/artigos/imposto-de-renda-aluguel`)

Criado e publicado em 08/12/2026, pedido do Renato ("Criar próximos 2 artigos"), 1º dos dois
(depois: alienação parental).

## Por que existe

Pauta de 06/12/2026 (candidatos da calculadora de reajuste e do contrato de aluguel): PAA "Como
não pagar imposto de renda sobre aluguel recebido em 2026?" e o carnê-leão pendente no doc da
calculadora de IR. Busca o ano todo, com pico em março a maio (declaração anual) e dúvida nova
em 2026 (redução até R$ 5 mil e boatos da reforma tributária sobre aluguel).

## Prints recebidos (SerpApi, 08/12/2026)

JSON em `prints/imposto-de-renda-aluguel/`. Celular, São Paulo. 4 consultas: 2 páginas e 2
autocompletares (as duas visões de IA vieram completas, sem pedido a mais).

| busca | conteúdo | onde entrou |
|---|---|---|
| `imposto de renda aluguel`, autocompletar | **pessoa física** · **reforma tributária** · **pessoa jurídica** · **2026** · **2027** · **airbnb** · **pessoa física alíquota** · imóvel pessoa jurídica · de imóveis · **pessoa jurídica para pessoa física** · **por temporada** · **recebido** · 2025 · **não residente** | título e H1 (recebido, 2026); H2 da alíquota; H3 PF × PJ; H2 da reforma e H3 de 2027; H3 de temporada (Airbnb sem a marca, na FAQ "e parecidos") e de não residente. "2025": fora (o texto é de 2026; a tabela de 2025 está na Receita) |
| idem, PAA | **Qual a alíquota de IR para aluguel?** · **Como faço para declarar o aluguel?** · **Onde lançar aluguel recebido no IR 2026?** · **É verdade que vai ser cobrado imposto sobre o aluguel?** | os quatro viraram H2 ou H3 com a pergunta quase literal |
| idem, visão de IA | rendimento tributável; PF = carnê-leão até o último dia útil do mês seguinte; PJ = sem carnê-leão, ficha de PJ com CNPJ da empresa; despesas dedutíveis (IPTU, condomínio, taxa da imobiliária); Bens e Direitos e DIMOB. Fontes: QuintoAndar, C6, YouTube (2), **Receita (imobiliária)**, meutudo, stays.net, IOB, Lokatell | não é fonte. Formato (quem paga → como paga → o que descontar) copiado no lead e na ordem dos H2. Tudo conferido na Receita |
| idem, orgânicos | 7 blogs de imobiliária e contabilidade (exclusivesul, vivali, megabrasil, econet, âmbito jurídico, market4u, contábeis de 2020) | o site não aparece. Nenhum órgão oficial no top 7; blogs comerciais e um texto de 2020: concorrência fraca. Ninguém traz a redução de 2026 com exemplo |
| `carnê leão aluguel`, autocompletar | **2026 tabela** · **recebido de imobiliária** · de imóveis · **valor mínimo** · recebido · 2026 · 2025 · **como fazer** · como preencher · 2025 tabela · **deduções** · **o que pode ser deduzido** · pessoa jurídica · airbnb · imobiliária | tabela 2026; H3 da imobiliária; FAQ do valor mínimo; passo a passo; H2 "O que pode ser descontado". "Como preencher" campo a campo: fora (tela muda; o texto aponta o serviço oficial) |
| idem, PAA | Qual a alíquota? · **Como será o imposto sobre aluguel em 2027?** · Como declarar? · Onde lançar no IR 2026? | H3 de 2027 |
| idem, visão de IA | carnê-leão obrigatório para aluguel de PF, mesmo com imobiliária; Darf 0190; PJ retém na fonte; deduções; reforma e manutenção não. Fontes: **gov.br (Apurar carnê-leão)**, Pilota (2), YouTube (2), Contabilizei, Instagram, Lello | não é fonte; conferido no manual da Receita (perguntas 207 e 445 a 449) |
| idem, orgânicos | htcontabil, contabilidadepelanda, market4u, sindifiscope, Agibank (2024), fórum Contábeis, Anter, vscontabilidade | o site não aparece; fórum e página de 2024 no top 8: concorrência fraca |

**Formato:** artigo. Há calculadora de IR de aluguel de imobiliária entre as fontes da visão de
IA (Pilota), mas nenhuma nos primeiros orgânicos; vídeos aparecem no carrossel. Sem mapa.

## Fontes confirmadas (08/12/2026)

| fato | fonte | tipo |
|---|---|---|
| Aluguel de PF: carnê-leão; de PJ: retenção na fonte pela locatária, mesmo via imobiliária; ajuste na DAA; condomínio proporcional ao quinhão; exemplo PJ R$ 6.000 com IRRF R$ 574,29 e exemplo PF com desconto simplificado no carnê-leão (Telma, R$ 20,36); fichas, código 71; não residente 15% na fonte pelo procurador; temporada igual ao aluguel comum (90 dias, quarto incluído), comissão da plataforma dedutível, taxas de limpeza tributáveis; fato gerador = pagamento à imobiliária | Perguntas e Respostas IRPF 2026, perguntas 207 a 210 | oficial |
| Só 4 exclusões, com ônus do locador; IPTU à vista abatido nos meses seguintes no mesmo ano; reforma e advogado não; aluguel pago como locatário não; condomínio ordinário e extraordinário sim; associação de proprietários não; multas, juros e benfeitorias somam | idem, perguntas 214 e 445 a 449 | oficial |
| Rendimentos sujeitos ao carnê-leão (locação), deduções do aluguel, comunhão 50% / totalidade, condomínio proporcional | Receita, carnê-leão: rendimentos | oficial |
| Darf 0190, vencimento, multa 0,33%/dia até 20%, Selic + 1%, Darf < R$ 10 adiado; salário não entra no carnê-leão | Receita, carnê-leão: como pagar | oficial |
| Imobiliária: aluguel de PF vai no carnê-leão; valor líquido da taxa; DIMOB e malha | Receita, "Recebo aluguéis de uma imobiliária" | oficial |
| Redução mensal (até R$ 5.000 zera; R$ 978,62 − 0,133145 × rendimento até R$ 7.350) para rendimentos sujeitos à incidência mensal | Lei 9.250, art. 3º-A (Câmara, id 362566) | oficial |
| Exemplo R$ 6.000 → R$ 394,54; duas rendas de R$ 4.000 sem retenção, diferença no ajuste anual | Receita, notícia de 11/12/2025 | oficial |
| Tabela mensal 2026 | Receita, tabelas 2026 (e `parametros-2026.ts`) | oficial |
| PF só contribui IBS/CBS com > 3 imóveis e > R$ 240 mil/ano (IPCA); transição 2027–2033; residencial com redução de 70%; R$ 600 por imóvel; temporada como hospedagem só para contribuinte | Receita (29/01/2026) e Fazenda (28/01/2026) | oficial |

Conta do exemplo de R$ 4.000: R$ 3.500 × 15% − R$ 394,16 = R$ 130,84, zerado pela redução
(rendimento ≤ R$ 5.000). Conta do exemplo de R$ 6.000: igual à da Receita.

## Pendente

- **Redução mensal no carnê-leão:** a lei fala em "rendimentos sujeitos à incidência mensal" e a
  Receita aplica a tabela de 2026 a quem tem só aluguel; não li um exemplo da Receita de
  carnê-leão de 2026 com a redução (o manual de 2026 usa casos de 2025). Se a Receita publicar,
  citar.
- **"Como não pagar imposto sobre aluguel"** (PAA da pauta): o texto responde com o que é legal
  (descontos e a redução). Pessoa jurídica (holding) para alugar: fora, sem fonte oficial lida e
  perto de consultoria.
- **Redução anual (art. 11-A) na declaração de 2027:** só citada como "tudo é somado"; detalhar
  quando a Receita publicar as regras da declaração 2027.
- **Solução de Consulta Cosit 55/2020** (retenção pela PJ, código 3208): não lida; o texto usa o
  manual da Receita.

## Decisões

- Slug `imposto-de-renda-aluguel` (busca principal), com carnê-leão no título.
- Sem nome de plataforma (Airbnb) nem de imobiliária.
- Não linka a calculadora de IR: ela desconta INSS de salário e daria número errado para aluguel.
  Candidata a "aluguel" como opção, se o Renato quiser.
- Reforma tributária com só o que a Receita e a Fazenda dizem; nada de alíquota final do IBS/CBS.

## Para medir

A partir de ~22/12/2026 e de novo em março a maio de 2027 (declaração): `imposto de renda
aluguel`, `imposto de renda aluguel recebido`, `carnê leão aluguel`, `carnê leão aluguel 2026`,
`carnê leão aluguel deduções`, `imposto sobre aluguel reforma tributária`.
