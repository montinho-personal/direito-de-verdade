---
titulo: "Calculadora de reajuste de aluguel pelo IGP-M, IPCA ou INPC"
tituloSeo: "Calculadora de reajuste de aluguel 2026: IGP-M, IPCA e INPC"
descricao: "Calculadora de reajuste de aluguel 2026: IGP-M de 6,26% e IPCA de 4,82% em 12 meses. Veja o novo valor e a variação de cada mês, com índices oficiais."
categoria: moradia
publicadoEm: 2026-12-06
atualizadoEm: 2026-12-22
faq:
  - pergunta: "Qual o IGP-M dos últimos 12 meses para o reajuste do aluguel?"
    resposta: "6,26%, de dezembro de 2025 a novembro de 2026, para os contratos que reajustam em dezembro de 2026 pelo mês anterior. Um aluguel de R$ 2.000 passa a R$ 2.125,20. Para outro mês, escolha o mês do reajuste na calculadora."
  - pergunta: "Pode aumentar 400 reais de aluguel?"
    resposta: "Só pelo índice do contrato, a cada 12 meses, ou por acordo. Um aumento de valor fixo, como R$ 400, precisa da concordância do inquilino (Lei do Inquilinato, artigo 18). Sem acordo, depois de 3 anos de contrato, o proprietário ou o inquilino pode pedir à Justiça a revisão do aluguel para o preço de mercado; o prazo conta do início do contrato ou do último acordo de valor (artigo 19)."
  - pergunta: "O reajuste vale também para o condomínio e o IPTU?"
    resposta: "Não. O índice do contrato reajusta o aluguel. O condomínio e o IPTU têm valores próprios, definidos pelo condomínio e pela prefeitura. Por isso, digite na calculadora só o valor do aluguel."
  - pergunta: "A calculadora serve para aluguel comercial?"
    resposta: "Serve. A Lei do Inquilinato vale para a locação de imóvel urbano (artigo 1º) e tem uma seção própria para a locação não residencial (artigos 51 a 57), e o reajuste segue o índice do contrato a cada 12 meses. A conta é a mesma."
  - pergunta: "Dá para calcular o reajuste de 2027?"
    resposta: "Sim, assim que o índice do período for divulgado. A calculadora mostra até que mês tem cada índice. Se o seu ainda não saiu, ela avisa qual mês falta."
  - pergunta: "A calculadora guarda os meus dados?"
    resposta: "Não. A conta é feita no seu navegador, não pede nome, CPF nem endereço, e nada do que você digita é enviado ou guardado."
fontes:
  - nome: "Lei nº 8.245/1991 (Lei do Inquilinato), artigos 1º, 17, 18 e 19, texto atualizado (Câmara dos Deputados)"
    url: "https://www2.camara.leg.br/legin/fed/lei/1991/lei-8245-18-outubro-1991-322506-normaatualizada-pl.html"
  - nome: "Lei nº 10.192/2001, artigo 2º: reajuste anual, texto atualizado (Câmara dos Deputados)"
    url: "https://www2.camara.leg.br/legin/fed/lei/2001/lei-10192-14-fevereiro-2001-365669-normaatualizada-pl.pdf"
  - nome: "Banco Central: IGP-M, série 189 do Sistema Gerenciador de Séries Temporais"
    url: "https://api.bcb.gov.br/dados/serie/bcdata.sgs.189/dados/ultimos/12?formato=json"
  - nome: "IBGE: IPCA, número-índice e acumulado em 12 meses (Sidra, tabela 1737)"
    url: "https://sidra.ibge.gov.br/tabela/1737"
  - nome: "IBGE: INPC, número-índice e acumulado em 12 meses (Sidra, tabela 1736)"
    url: "https://sidra.ibge.gov.br/tabela/1736"
  - nome: "Banco Central: Calculadora do Cidadão, correção de valores por índices de preços"
    url: "https://www3.bcb.gov.br/CALCIDADAO/publico/corrigirPorIndice.do?method=corrigirPorIndice"
---

Para calcular o **reajuste do aluguel**, multiplique o aluguel atual por 1 mais a variação do índice do contrato nos 12 meses anteriores. Em dezembro de 2026, o **IGP-M** acumulado em 12 meses é de **6,26%** (até novembro) e o **IPCA**, de **4,82%** (também até novembro). Um aluguel de R$ 2.000 vai a **R$ 2.125,20** pelo IGP-M ou a **R$ 2.096,40** pelo IPCA. A calculadora abaixo faz a conta com o índice e o mês do seu contrato, usando os números do [Banco Central](https://api.bcb.gov.br/dados/serie/bcdata.sgs.189/dados/ultimos/12?formato=json) e do [IBGE](https://sidra.ibge.gov.br/tabela/1737).

<!-- ferramenta: calculadora-reajuste-aluguel -->

## Como fazer o cálculo do reajuste de aluguel?

1. **Veja o índice no contrato.** Em geral, é o IGP-M ou o IPCA; às vezes, o INPC ou o IVAR. A lei proíbe fixar o aluguel em moeda estrangeira e reajustá-lo pela variação do câmbio ou do salário mínimo ([Lei do Inquilinato, artigo 17](https://www2.camara.leg.br/legin/fed/lei/1991/lei-8245-18-outubro-1991-322506-normaatualizada-pl.html)).
2. **Ache o mês do reajuste.** É o aniversário do contrato ou do último reajuste: o aumento só pode acontecer uma vez a cada 12 meses ([Lei 10.192/2001, artigo 2º](https://www2.camara.leg.br/legin/fed/lei/2001/lei-10192-14-fevereiro-2001-365669-normaatualizada-pl.pdf)).
3. **Pegue o acumulado em 12 meses.** São os 12 meses anteriores ao reajuste, ou o período que o contrato indicar: alguns usam o último índice já divulgado, que pode ser de dois meses antes.
4. **Faça a conta:** novo aluguel = aluguel atual × (1 + acumulado ÷ 100).

| conta (reajuste em dezembro de 2026, pelo IGP-M) | valor |
| --- | --- |
| aluguel atual | R$ 2.000,00 |
| IGP-M de dezembro de 2025 a novembro de 2026 | 6,26% |
| aumento (R$ 2.000 × 6,26%) | R$ 125,20 |
| **novo aluguel** | **R$ 2.125,20** |

O acumulado não é a soma dos 12 meses: cada mês incide sobre o anterior. Por isso a calculadora usa o produto das variações do IGP-M e o número-índice do IBGE no IPCA e no INPC, e mostra a variação de cada mês para você conferir.

## Qual o IGP-M dos últimos 12 meses para o aluguel?

Acumulado em 12 meses dos três índices mais usados, nos meses mais recentes:

| 12 meses até | IGP-M | IPCA | INPC |
| --- | --- | --- | --- |
| setembro de 2026 | 3,35% | 4,58% | 4,29% |
| outubro de 2026 | 5,25% | 4,63% | 4,49% |
| novembro de 2026 | 6,26% | 4,82% | 4,89% |

IGP-M calculado a partir das variações mensais da série 189 do Banco Central; IPCA e INPC conforme o acumulado divulgado pelo IBGE. A tabela de todos os meses de 2026 está no artigo sobre [qual índice vale no reajuste do aluguel e quando ele pode ser aplicado](/artigos/reajuste-do-aluguel).

## Quanto o aluguel pode aumentar em 2026?

A lei não fixa um teto: o aluguel sobe o que o índice do contrato subiu nos 12 meses. Para um reajuste em dezembro de 2026, isso dá 6,26% pelo IGP-M, 4,82% pelo IPCA e 4,89% pelo INPC. Um aumento maior que o índice, ou de valor fixo, só com acordo entre proprietário e inquilino (artigo 18). Sem acordo, depois de 3 anos de contrato, qualquer um dos dois pode pedir à Justiça a **revisão** do aluguel, para levá-lo ao preço de mercado (artigo 19).

## E se o índice ficar negativo?

O aluguel pode cair. A lei não trata do índice negativo: vale o que o contrato diz. Se ele impede a redução, o aluguel fica igual; se não diz nada, proprietário e inquilino podem combinar por escrito o que fazer (artigo 18). O IGP-M ficou negativo em 12 meses para os reajustes de dezembro de 2025 a abril de 2026: para o reajuste de março, por exemplo, ele acumulava −2,66%. A calculadora mostra o valor reduzido e o aviso.

## Reajuste por IVAR, IGP-DI ou outro índice

Escolha "Outro índice" e digite o acumulado em 12 meses do período do seu contrato, que a instituição responsável pelo índice divulga. A calculadora aplica o percentual e arredonda ao centavo. Para uma conferência oficial com qualquer período, use também a [Calculadora do Cidadão do Banco Central](https://www3.bcb.gov.br/CALCIDADAO/publico/corrigirPorIndice.do?method=corrigirPorIndice), que corrige valores pelo IGP-M, IPCA, INPC e IGP-DI. Ela usa mais casas decimais, e a diferença cresce com o valor do aluguel: alguns centavos num aluguel comum, perto de R$ 1 num de R$ 150 mil.

## O que a calculadora não faz

- Não lê o seu contrato: o índice e o período são os que você escolher. Se a cláusula previr outra regra, o resultado muda.
- Não calcula reajustes atrasados de mais de um ano de uma vez nem a revisão judicial, que segue o preço de mercado.
- Usa os índices divulgados até a última atualização da página (veja os meses no rodapé da calculadora).

Se o reajuste pesou e você pensa em sair do imóvel antes do fim do contrato, faça a conta na [calculadora de multa por quebra de contrato de aluguel](/calculadoras/multa-rescisao-aluguel). Índices revisados em 20/12/2026 (até novembro de 2026). Esta simulação é informativa e não substitui a orientação de um advogado ou da Defensoria Pública.
