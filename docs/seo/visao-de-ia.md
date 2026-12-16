# Visão de IA do Google: quem é citado nas buscas principais

Acompanhamento mensal pelo SerpApi (regra no CLAUDE.md, "Estratégias de SEO com o
SerpApi"). Celular, São Paulo. A visão de IA não é fonte de fato; aqui ela mede
visibilidade.

## Buscas acompanhadas

| busca | página do site |
|---|---|
| `despejo por falta de pagamento` | /artigos/despejo-por-falta-de-pagamento |
| `multa proporcional aluguel` | /calculadoras/multa-rescisao-aluguel |
| `juros de aluguel atrasado` | /calculadoras/aluguel-atrasado |
| `proprietário pediu o imóvel quanto tempo tenho para sair` | /artigos/proprietario-pediu-o-imovel |
| `cobrança indevida` | /artigos/cobranca-indevida |
| `devolução em dobro cobrança indevida` | /artigos/cobranca-indevida |
| `venda casada` | /artigos/venda-casada |
| `prazo para cobrar dívida` | /artigos/como-cobrar-divida-de-pessoa-fisica |
| `auxílio doença valor 2026` | /artigos/auxilio-doenca |
| `calculadora de juros abusivos` | /calculadoras/juros-abusivos |

Trocar uma busca por outra quando a página deixar de ser prioridade; no máximo 12.

## Histórico

### 16/11/2026 (linha de base, das pesquisas das peças)

| busca | visão de IA | cita o site? | quem cita |
|---|---|---|---|
| `despejo por falta de pagamento` | sim | não | Jusbrasil, EPD, ADVBOX, Bragheto, Arbitralis, Rocha Advogados |
| `multa proporcional aluguel` | sim | não | Feldmann, Frias Neto, Imobiliária Razão, Crédito Real, Jusbrasil, QuintoAndar, Tecnisa |
| `juros de aluguel atrasado` | sim | não | 99Contratos, BRCondos, Asaas, Neofin, QuintoAndar, Serasa, Locapay |
| `proprietário pediu o imóvel quanto tempo tenho para sair` | sim | não | Fuhro Souto, Jusbrasil, Regente, Serasa, Unio, Índice Imóveis |
| `cobrança indevida` | sim | não | EPD, Jusbrasil, Pedro de Queiroz, Procon SC, Serasa, TJDFT |
| `devolução em dobro cobrança indevida` | sim | não | Conjur, Idec, MPPR, Serasa |
| `venda casada` | sim | não | Idec, Procon SC, Jusbrasil, Projuris, Anatel, TJDFT |
| `prazo para cobrar dívida` | sim | não | Arbitralis, Cerizze, Idec, Jusbrasil |
| `auxílio doença valor 2026` | sim | não | Coalize, IEPREV, Ingrácio, Maria Teixeira, MVA |
| `calculadora de juros abusivos` | não medida pelo SerpApi (print do Renato: sim; cita BCB, Serasa) | não | — |

**Leitura:** 0 de 9 medidas citam o site, o esperado para páginas de dias ou semanas. As
citadas são, na maioria, páginas com resposta direta no topo, lista de passos e exemplo
com número. Em 3 buscas aparece fonte oficial (TJDFT, MPPR, Anatel, Procon SC): órgão
público entra; escritório e portal dominam o resto.

### 16/12/2026 (1ª medição mensal; JSON em `buscas/2026-12-16-visao-de-ia.json`)

| busca | visão de IA | cita o site? | quem cita | formato da resposta | site nos orgânicos |
|---|---|---|---|---|---|
| `despejo por falta de pagamento` | sim | não | ADVBOX, Jusbrasil, Gabriel Baptista, Rocha Advogados, Arbitralis, QuintoAndar, EPD (+ YouTube, Instagram) | ~710 caracteres, títulos e listas; cita a Lei 8.245 com link do Planalto | não (1ª página) |
| `multa proporcional aluguel` | sim | não | Crédito Real, Pilota Imóveis, CRECI-SC, QuintoAndar | ~670, títulos e listas | não |
| `juros de aluguel atrasado` | sim | não | Imobiliária Pirâmide, Locapay, BRCondos, 99Contratos, QuintoAndar | ~650, títulos e listas | não |
| `proprietário pediu o imóvel quanto tempo tenho para sair` | sim | não | Jusbrasil, Unio, Mellro, Serasa, Porta8, QuintoAndar (+ YouTube, TikTok) | ~710, títulos e listas | não |
| `cobrança indevida` | sim (pedido extra) | não | TJDFT, Jusbrasil, Sicredi, VLV, EPD, Procon SC, gov.br, SPC (+ YouTube, Instagram) | ~680, títulos e listas | não |
| `devolução em dobro cobrança indevida` | sim | não | TJDFT, Conjur, JOTA, Procon SC, TJSP (+ Instagram) | ~570, títulos e listas | não |
| `venda casada` | sim | não | TJDFT (2), Idec, Procon SC, Projuris, Anatel, Jusbrasil (+ Instagram, YouTube) | ~630, títulos e listas | não |
| `prazo para cobrar dívida` | sim | não | VLV, Arbitralis, HS Advocacia, Jusbrasil (2), Cerizze, Serasa, TJDFT, Idec (+ Instagram) | ~370, títulos e listas curtas | não |
| `auxílio doença valor 2026` | sim | não | Maria Teixeira, IEPREV, Ingrácio, Barbieri, Nakahashi, Taveira | ~860, títulos e listas | não |
| `calculadora de juros abusivos` | sim (1ª vez medida pelo SerpApi) | não | BCB (calculadora do cidadão), Defensoria RS (calculadora), Reis Revisional, Serasa, Martins Félix, Cálculo Revisional (+ Instagram, YouTube) | ~580, títulos e listas | não |

**Comparação com 16/11:** continua 0 de 10 citando o site, e o site não aparece na 1ª página
de nenhuma das 10 buscas no celular. Nenhuma visão de IA usou tabela: todas são resposta curta
com títulos e listas. Órgão público entra mais que no mês passado (TJDFT em 4 buscas, Procon SC em
3, TJSP, gov.br, Anatel, CRECI-SC, BCB, Defensoria RS), e rede social (Instagram, YouTube,
TikTok) passou a aparecer como fonte em 7 de 10. Na de juros abusivos, as duas primeiras fontes
são calculadoras oficiais (BCB e Defensoria RS): o formato ferramenta é o certo para essa busca.
