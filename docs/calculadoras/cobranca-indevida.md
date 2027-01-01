# Calculadora: cobrança indevida 2026 (`/calculadoras/cobranca-indevida`)

Publicada em 26/10/2026, a pedido do Renato ("Prompt mestre — Calculadora de
Cobrança Indevida 2026"), sem os prints do Google (pedido dele: publicar e revisar
depois). Ferramenta nova `calculadora-cobranca-indevida`
(`src/components/calculadora-cobranca-indevida.tsx` e
`src/components/cobranca-indevida/textos.tsx`); motor em `src/lib/cobranca-indevida/`
(`regras.ts`, `ipca.ts`, `calculo.ts`). Liga com `/artigos/cobranca-indevida` nos dois
sentidos.

## Por que existe

O artigo de cobrança indevida explica o dobro, mas não faz a conta de várias
cobranças, com datas, pagamento parcial, estorno parcial e correção. A busca
principal é `calculadora de cobrança indevida`; secundárias: `devolução em dobro`,
`como calcular cobrança indevida`, `repetição de indébito cálculo`. Sem volume
confirmado (não inventar). Pico esperado: faturas depois da Black Friday e do fim
de ano.

## Prints recebidos

Arquivos em `prints/cobranca-indevida/` (16/11/2026).

| print | conteúdo | onde entrou |
|---|---|---|
| `calculadora cobrança indevida`, autocompletar (1) | código civil · quanto tempo demora · 123 milhas · cabe indenização · indébito · valor · tarifas bancárias | H2 "Repetição de indébito: CDC e Código Civil (artigo 940)"; FAQ "Quanto tempo demora para receber a devolução?"; H2 "Cobrança indevida dá direito a indenização?"; exemplo virou "tarifa bancária, seguro ou pacote". 123 milhas: fora |
| visão geral de IA (2) | calculadoras de escritórios; conta: valor a mais × parcelas, simples ou dobro, correção (IPCA/INPC) e juros | não é fonte; confirma o método da calculadora |
| PAA e "Outras pessoas" (3, 4) | Qual o valor da indenização por cobrança indevida? · calculadora de juros abusivos · Pode cobrar 2% ao dia? · Calculadora do Cidadão · revisional de juros | H2 da indenização (sem valor, Súmula 385); link para a calculadora de juros abusivos. 2% ao dia: sem fonte, fora |
| `devolução em dobro`, autocompletar, PAA e "Outras pessoas" (5 a 8) | cdc · stj · modulação · art 323 · cc · independe/exige má-fé · Tema 929 STJ · modulação dos efeitos · Quando é cabível? · O que diz o art. 940 do CC? · O que diz a Súmula 385? · O STJ decidiu sobre o indébito repetitivo? | seção "O que decidiu o STJ no Tema 929 (2026)" com a tese oficial; texto da modulação refeito; art. 940 e Súmula 385. "art 323": fora |

Tema 929: tese conferida na página oficial do STJ (acórdão publicado em 03/11/2026). A tese não fala de modulação; "afastada" vem da cobertura do julgamento (Conjur, 20/09/2026, e blogs jurídicos), por isso o texto diz "a cobertura informa" e manda conferir. Avisos da calculadora (`textos.tsx`) e comentário de `regras.ts` atualizados; a conta não mudou; `npm test` passou (268).

## Fontes confirmadas

Pesquisa de 22 e 26/10/2026; downloads em `scratchpad/cob/` e `scratchpad/cobcalc/`
da sessão.

| fato | fonte | tipo |
|---|---|---|
| Dobro do que pagou em excesso, com correção e juros legais, salvo engano justificável | CDC, art. 42, parágrafo único (planalto.gov.br, l8078compilado) | oficial |
| Dobro independe de má-fé; basta contrariar a boa-fé objetiva | STJ, EAREsp 676.608/RS, inteiro teor (DJe 30/03/2021) | oficial |
| Modulação: em contratos de consumo sem serviço público do Estado ou de concessionária, a regra só atinge cobranças "pagas após a data da publicação do presente acórdão" | idem, ementa | oficial |
| Prazo de 10 anos (CC 205) para telefonia, como na Súmula 412 (água e esgoto) | EAREsp 676.608; Súmula 412 | oficial |
| Tema 929 julgado em 15/09/2026; "Aguardando a publicação do acórdão"; acórdão sem data de publicação | página do Tema 929 no STJ, consultada em 26/10/2026 | oficial |
| Correção pelo IPCA quando o índice não foi convencionado nem está em lei específica | CC, art. 389, parágrafo único (Lei 14.905/2024) | oficial |
| Juros de mora desde a citação inicial | CC, art. 405 | oficial |
| Taxa legal = Selic − IPCA; metodologia do CMN, divulgada pelo BCB | CC, art. 406, §§ 1º e 2º; Resolução CMN 5.171/2024 (bcb.gov.br) | oficial |
| Restituição de quem recebeu o indevido; prova do erro por quem pagou voluntariamente | CC, arts. 876 e 877 | oficial |
| Dívida já paga cobrada na Justiça: dobro do que foi cobrado | CC, art. 940 (já no artigo) | oficial |
| IPCA número-índice dez/2009 a set/2026 (3017,59 a 7695,82) | IBGE Sidra 1737, v. 2266; igual à série 433 do BCB nos 141 meses desde 2015 | oficial |
| Telecom: dobro com correção e juros de 1% ao mês; índice da prestadora ou da Anatel (RGC, art. 64) | gov.br/anatel, "Cobrança" | oficial |
| Luz: dobro corrigido pelo IPCA, salvo erro do consumidor | gov.br/aneel, "Como resolver" | oficial |
| SAC: suspensão imediata da cobrança contestada; 7 dias para resposta; **só serviços regulados pelo Poder Executivo federal** (art. 1º); corrigido em 26/10/2026, antes citado como regra geral | Decreto 11.034/2022 | oficial |
| Juizado: até 20 SM sem advogado; até 40 SM | Lei 9.099/1995, arts. 3º e 9º | oficial |

## Como a conta é feita (metodologia)

- Por cobrança: pago a mais = max(0, pago − correto). "Paguei tudo" usa pago = cobrado;
  "não paguei" zera o pago e leva ao cenário de contestação.
- Simples = Σ pago a mais − devolvido; dobro = 2 × Σ pago a mais − devolvido; mínimo 0.
  Os dois são alternativos e nunca somados.
- Correção: valor × IPCA(último mês divulgado) ÷ IPCA(mês do pagamento), em centavos,
  meio centavo para cima. O devolvido é corrigido da data da devolução. Correção nunca
  negativa.
- Juros: não calculados (ver Decisões).
- Repetições: "quantos meses seguidos" gera uma cobrança por mês no mesmo dia (31 vira o
  último dia do mês).
- Avisos: Tema 929; modulação (pagamento até 30/03/2021 fora de luz e água; telecom com
  ressalva da telefonia fixa); índice antes de 30/08/2024; pagamentos com mais de 5 ou
  10 anos; devolvido maior que o pago a mais; pagamento incerto; mês sem IPCA ainda.
- Testes: `tests/cobranca-indevida.test.mjs` contra a referência em Python
  (`tests/referencia/cobranca_indevida.py`): não paga, integral, parcial, abaixo do
  correto, múltiplas, devolvidos, devolvido maior, zerados, datas inválidas, modulação
  no dia e no dia seguinte, sem IPCA, mais de 5 e de 10 anos, arredondamento e limites.
  Conta conferida à mão: R$ 10.000 de set/2025 = R$ 10.457,61 em set/2026.
- Interface conferida no Playwright: 4 etapas a 320 px, axe sem violações em cada etapa,
  foco no título de cada etapa, máscara de moeda, eventos do GA4.

## Eventos do Analytics

`calculadora_cobranca_visualizada`, `_iniciada`, `_etapa_concluida` (etapa),
`_resultado` (situação, tipo do problema, pagamento, várias cobranças sim/não),
`_pdf`, `_compartilhamento` (canal), `_artigo_clicado` (destino). Nunca valores,
datas, nomes ou respostas da etapa 4.

## Pendente (revisão humana especializada)


- **Auditoria de 01/01/2027 (especialista em consumidor e financeira + QA), aplicado:** Juizado Especial Cível: "R$ 32.420 em 2026" → "R$ 34.860 em 2027" na FAQ, na seção "E se a empresa se recusar" e nos próximos passos do resultado (salário mínimo de R$ 1.743,00 desde 01/01/2027, Decreto 13.219/2026, art. 1º, aberto no Planalto hoje; Lei 9.099, art. 9º); seção de prazo cita o prazo de 3 anos no reajuste de plano de saúde declarado nulo (Tema repetitivo 610 do STJ, tese lida no site do STJ; CC art. 206, § 3º, IV); link do Decreto 11.034 trocado pelo endereço final (d11034.htm, sem o redirecionamento 301); data da devolução incompleta ou impossível dá "Data incompleta ou impossível" (dizia "Informe a data."); leitor de valores recusa "2.500.5" (teste em tests/dinheiro.test.mjs). IPCA conferido até nov/2026 no IBGE e no BC: sem divergência. Contas: 14 casos à mão batem centavo a centavo.
- **Auditoria de 01/01/2027, sem fonte que decida (para o Renato):** aviso a partir de 3 anos na calculadora (hoje só 5 e 10) para plano de saúde: não há opção "plano de saúde" nos tipos de cobrança, seria recurso novo; o dobro corrigido é arredondado à parte (R$ 320,25, e não 2 × R$ 160,12 = R$ 320,24; diferença máxima de R$ 0,01 por pagamento), as duas leituras são defensáveis; "nas obrigações de contrato, os juros contam da citação" (art. 405) vem da jurisprudência, não lida.
- **Auditoria de 01/01/2027, para a próxima:** título, H1 e `<title>` dizem "Calculadora de Cobrança Indevida 2026" (revisar o ano com pesquisa); valor cobrado "0" dá "Informe o valor cobrado."; "1,234.56" com mensagem de "2 casas"; anel de foco `ring-gold/60` com contraste de cerca de 1,67:1 (WCAG pede 3:1; estilo do site todo); campos de data sem `min` e `max`; avisos fora do resumo copiado e total de bilhões sem aviso (já vistos em 08/12). IPCA de dez/2026 sai por volta de 09/01: atualizar a tabela e o exemplo de R$ 150.

- **Auditoria de 20/12/2026:** o Tema 929 do STJ foi julgado em 15/09/2026 e o acórdão saiu
  em 03/11/2026 (página do tema, conferida pelo especialista); a tese bate com o aviso do site
  e não fala em modulação. Revisar o item abaixo na próxima revisão da página. Continua aberto:
  os artigos do INSS (inss-em-barueri, advogado-previdenciario, juizado-especial-federal)
  chamam a calculadora para descontos do INSS, mas contra o INSS não vale o dobro do CDC e a
  correção da Fazenda segue regra própria (EC 113/2021, não lida).

- **Tema 929 do STJ:** tese a publicar. Quando sair, rever os avisos, a modulação e o
  texto "quando a devolução é em dobro". Pode mudar tudo o que é dobro.
- **Devolvido abatido do dobro:** a calculadora tira o valor estornado do dobro
  (2 × excesso − devolvido). É a leitura mais comum, mas não há tese vinculante lida;
  um advogado de consumidor deve confirmar.
- **Termo inicial e convenção da correção:** do mês seguinte ao pagamento (sem a
  inflação do próprio mês). Conservador; conferir com a prática dos tribunais e com a
  Calculadora do Cidadão.
- **Índice antes de 30/08/2024:** a calculadora usa o IPCA em todo o período, com aviso;
  tribunais estaduais usavam tabelas próprias (INPC, por exemplo).
- **Telecom:** internet e TV tratadas como contrato privado na modulação; telefonia fixa
  com ressalva. Juros de 1% ao mês da Anatel não calculados: o RGC não diz o termo
  inicial no trecho lido.
- **Prazo fora de água, esgoto e telefonia:** não fixado; só aviso de 5 e 10 anos.
- **Planalto fora do ar** em parte da pesquisa: textos do CDC e do CC lidos nos
  arquivos baixados em 22/10/2026.
- **Auditoria de 08/12/2026, sem fonte que decida (para o Renato):**
  - mês do pagamento na correção: a calculadora corrige a partir do mês seguinte ao pagamento; a Calculadora do Cidadão do BC, consultada pelo especialista, incluiu o mês inicial (R$ 150 de 03/2025 a 10/2026 dá R$ 160,44 lá e R$ 159,55 aqui). Nem o CC art. 389 nem a Res. CMN 5.171 decidem. Avaliar uma nota na página;
  - ferramenta nos artigos de INSS e do Juizado Especial Federal: o dobro do CDC é contra o fornecedor (associação ou banco), não contra o INSS; contra a Fazenda a correção e os juros têm regra própria (pista: EC 113/2021, art. 3º, Selic; texto oficial não abriu). Rever a frase "calcule o valor a pedir de volta" no artigo do JEF;
  - devolução feita fora da Justiça e o dobro do restante: depende da prova (Tema 929 fala de omissão ou recusa);
  - telecom, juros de 1% ao mês pela regra da Anatel: a página da Anatel não abriu (proteção contra robôs).
- **Rotina do IPCA:** ao atualizar `src/lib/cobranca-indevida/ipca.ts`, atualizar o exemplo de R$ 150 da página; o teste "exemplo da página" falha até isso ser feito.

## Decisões

- **Juros fora da conta:** o CC 405 manda contar da citação, data que a pessoa não tem;
  1% ao mês fixo seria sem fundamento (pedido do prompt). O resultado explica e manda à
  Calculadora do Cidadão do BCB.
- **SoftwareApplication fora:** sem avaliações reais, e exigiria mexer no componente de
  todas as páginas; a página já tem Article, FAQPage e BreadcrumbList.
- **Sem parâmetros de URL:** nada do que é digitado vai para o endereço, para não gerar
  páginas duplicadas nem expor valores; compartilhar só por clique (copiar, WhatsApp,
  imprimir/PDF).
- **AdSense:** o site usa anúncios automáticos, sem espaço manual dentro do formulário.
  Não há como reservar espaço fixo sem criar bloco manual; fica como melhoria futura.
- **URL:** `/calculadoras/cobranca-indevida`, no padrão das outras calculadoras (o
  prompt sugeria `/calculadora-cobranca-indevida`).
- **Gerador de reclamação:** planejado, não feito (pedido do prompt).
- **Nada de dano moral calculado** nem promessa de valor.

## Para medir

A partir de 09/11/2026 no Search Console: `calculadora de cobrança indevida`,
`calculadora devolução em dobro`, `cobrança indevida valor em dobro`, `como calcular
cobrança indevida`. No GA4: taxa de `_resultado` sobre `_iniciada` e a etapa em que
mais gente para.
