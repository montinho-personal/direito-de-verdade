"use client";

import { useId, useState } from "react";
import { Campo } from "@/components/partes-da-calculadora";
import { lerFormulario, useFormulario } from "@/components/rescisao/formulario";
import { lerReais, reais } from "@/lib/dinheiro";
import { calcularRescisao, type ResultadoDaRescisao } from "@/lib/trabalhista/rescisao.ts";

// Diferenças de até R$ 1 são tratadas como arredondamento
const TOLERANCIA = 100;

type Rubrica = {
  chave: string;
  nome: string;
  dica: string;
  estimar: (r: ResultadoDaRescisao) => number;
};

const soma = (r: ResultadoDaRescisao, ...ids: string[]) =>
  r.verbas.filter((v) => ids.includes(v.id)).reduce((total, v) => total + v.valor, 0);

const RUBRICAS: Rubrica[] = [
  {
    chave: "saldo",
    nome: "Saldo de salário",
    dica: "Dias trabalhados no mês da saída.",
    estimar: (r) => soma(r, "saldo"),
  },
  {
    chave: "aviso",
    nome: "Aviso prévio indenizado",
    dica: "Deixe vazio se o aviso foi trabalhado. No pedido de demissão sem cumprir o aviso, o desconto vai no total de descontos.",
    estimar: (r) => soma(r, "aviso"),
  },
  {
    chave: "decimo",
    nome: "13º salário",
    dica: "Some o 13º proporcional e o 13º sobre o aviso, se vierem separados. O 13º de ano anterior não pago fica de fora.",
    estimar: (r) => soma(r, "decimo-proporcional", "decimo-aviso"),
  },
  {
    chave: "ferias",
    nome: "Férias com 1/3",
    dica: "Some férias vencidas (com a dobra, se houver), proporcionais, sobre o aviso e o terço.",
    estimar: (r) => soma(r, "ferias-vencidas", "ferias-proporcionais", "ferias-aviso", "terco"),
  },
  {
    chave: "descontos",
    nome: "Total de descontos",
    dica: "INSS, imposto de renda, adiantamentos e outros descontos.",
    estimar: (r) => r.totalDeDescontos,
  },
  {
    chave: "liquido",
    nome: "Valor líquido",
    dica: "O total que a empresa vai pagar.",
    estimar: (r) => r.liquido,
  },
];

// Compara os valores do termo de rescisão (TRCT) com a estimativa da calculadora.
// É uma conferência preliminar: uma diferença não quer dizer erro da empresa.
export function ConferirTrct({ nivelDoTitulo = 3 }: { nivelDoTitulo?: 2 | 3 }) {
  const id = useId();
  const Titulo = nivelDoTitulo === 2 ? "h2" : "h3";
  const formulario = useFormulario();
  const { entrada, erros } = lerFormulario(formulario);
  const calculo = entrada ? calcularRescisao(entrada) : null;
  const r = calculo?.ok ? calculo : null;
  // Calculadora preenchida, mas com erro: pedir para corrigir, não para preencher (auditoria de 16/12/2026,
  // como o comparador desde 04/12)
  // Qualquer campo com erro na calculadora (data apagada pela metade, salário inválido) pede para corrigir, e pedido com aviso parcial sem os dias
  // ainda não tem erro: falta preencher (auditoria de 28/12/2026, como o comparador)
  const faltamDias =
    formulario.motivo === "pedido" && formulario.avisoPedido === "parcial" && !formulario.diasCumpridos.trim();
  const preenchido =
    Object.keys(erros).length > 0 ||
    (Boolean(formulario.salario && formulario.admissao && formulario.saida) && !faltamDias);
  const [valores, setValores] = useState<Record<string, string>>({});

  const linhas = r
    ? RUBRICAS.map((rubrica) => {
        const leitura = lerReais(valores[rubrica.chave] ?? "");
        return {
          ...rubrica,
          estimado: rubrica.estimar(r),
          leitura,
          empresa: leitura.tipo === "valido" ? leitura.centavos : null,
        };
      })
    : [];
  const comparadas = linhas.filter((l) => l.empresa !== null);
  // Campo com erro: não dá para dizer que os valores conferem (auditoria de 26/11/2026)
  const comErro = linhas.filter((l) => l.leitura.tipo === "invalido").length;
  const divergentes = comparadas.filter((l) => Math.abs((l.empresa ?? 0) - l.estimado) > TOLERANCIA);
  // Verba da estimativa deixada em branco: pode ser a verba que a empresa não pagou, e não
  // pode passar como "confere" (auditoria de 16/12/2026)
  const emBranco = linhas.filter(
    (l) =>
      l.empresa === null &&
      l.leitura.tipo !== "invalido" &&
      l.estimado > TOLERANCIA &&
      l.chave !== "descontos" &&
      l.chave !== "liquido",
  );

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      data-track="artigo:ferramenta-inline"
      className="my-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Conferência</p>
      <Titulo id={`${id}-titulo`} className="mt-2 font-serif text-2xl leading-snug">
        Confira o seu termo de rescisão (TRCT)
      </Titulo>

      {!r ? (
        <p className="mt-4 rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
          {preenchido ? "Corrija o que a " : "Preencha primeiro a "}
          <a href="#calculadora-de-rescisao" className="text-accent underline underline-offset-2">
            calculadora do começo da página
          </a>
          {preenchido
            ? " indica para conferir o termo."
            : ", com os mesmos dados do termo. Depois copie aqui os valores que a empresa informou."}
        </p>
      ) : (
        <>
          <p className="mt-2 text-sm leading-6 text-muted">
            Copie do termo de rescisão os valores de cada linha. Pode deixar em branco o
            que não encontrar. A comparação usa os dados que você digitou na calculadora
            acima.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {linhas.map((linha) => (
              <Campo
                key={linha.chave}
                id={`${id}-${linha.chave}`}
                rotulo={`${linha.nome} no termo (R$)`}
                exemplo="Opcional"
                valor={valores[linha.chave] ?? ""}
                aoMudar={(valor) => setValores((atuais) => ({ ...atuais, [linha.chave]: valor }))}
                erro={linha.leitura.tipo === "invalido" ? linha.leitura.mensagem : undefined}
                dica={linha.dica}
              />
            ))}
          </div>

          <div className="mt-6">
            {comparadas.length ? (
              <div className="space-y-4">
                {/* Rola para o lado no celular em vez de cortar a diferença (auditoria de 04/12/2026) */}
                <p className="text-xs text-muted sm:hidden" aria-hidden="true">
                  Arraste a tabela para o lado para ver a diferença →
                </p>
                <div
                  className="overflow-x-auto rounded-xl border border-border bg-white"
                  tabIndex={0}
                  role="region"
                  aria-label="Termo de rescisão comparado com a estimativa"
                >
                  <table className="w-full min-w-[22rem] text-sm sm:text-base">
                    <caption className="sr-only">Termo de rescisão comparado com a estimativa</caption>
                    <thead>
                      <tr className="border-b border-border text-left">
                        <th scope="col" className="sticky left-0 bg-white px-3 py-3 font-medium text-muted sm:px-4">
                          Verba
                        </th>
                        <th scope="col" className="px-2 py-3 text-right font-medium">
                          Estimativa
                        </th>
                        <th scope="col" className="px-2 py-3 text-right font-medium">
                          Empresa
                        </th>
                        <th scope="col" className="px-3 py-3 text-right font-medium sm:px-4">
                          Diferença
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border tabular-nums">
                      {comparadas.map((linha) => {
                        const diferenca = (linha.empresa ?? 0) - linha.estimado;
                        const confere = Math.abs(diferenca) <= TOLERANCIA;
                        return (
                          <tr key={linha.chave}>
                            <th scope="row" className="sticky left-0 bg-white px-3 py-3 text-left font-normal text-muted sm:px-4">
                              {linha.nome}
                            </th>
                            <td className="whitespace-nowrap px-2 py-3 text-right">{reais(linha.estimado)}</td>
                            <td className="whitespace-nowrap px-2 py-3 text-right">{reais(linha.empresa ?? 0)}</td>
                            <td className={`whitespace-nowrap px-3 py-3 text-right sm:px-4 ${confere ? "" : "font-semibold"}`}>
                              {confere ? "Confere" : `${diferenca > 0 ? "+" : "−"} ${reais(Math.abs(diferenca))}`}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs leading-5 text-muted">
                  Na diferença, &ldquo;+&rdquo; quer dizer que o termo traz mais do que a
                  estimativa e &ldquo;−&rdquo;, menos. Nos descontos, &ldquo;+&rdquo; é desconto a mais.
                </p>
                {emBranco.length > 0 && (
                  <p className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                    A estimativa tem{" "}
                    {emBranco
                      .map((l) => `${l.nome.toLowerCase()} de ${reais(l.estimado)}`)
                      .join(", ")
                      .replace(/, ([^,]*)$/, " e $1")}
                    , que você deixou em branco. Se {emBranco.length === 1 ? "essa verba não aparece" : "essas verbas não aparecem"} no
                    termo, digite 0 para comparar.
                  </p>
                )}
                {divergentes.length ? (
                  <div className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                    <p className="font-medium">
                      {divergentes.length === 1 ? "Uma linha ficou diferente" : `${divergentes.length} linhas ficaram diferentes`}{" "}
                      da estimativa:
                    </p>
                    {/* As diferenças por extenso, para o celular, onde a tabela rola (auditoria de 16/12/2026) */}
                    <ul className="mt-1 list-disc space-y-0.5 pl-5">
                      {divergentes.map((l) => {
                        const diferenca = (l.empresa ?? 0) - l.estimado;
                        return (
                          <li key={l.chave}>
                            {l.nome}: o termo traz {reais(Math.abs(diferenca))} a {diferenca > 0 ? "mais" : "menos"}
                          </li>
                        );
                      })}
                    </ul>
                    <p className="mt-2 font-medium">
                      Isso não quer dizer que a empresa errou: é uma conferência preliminar.
                      Diferenças costumam vir de:
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                      <li>convenção ou acordo coletivo da categoria, que pode dar valores a mais;</li>
                      <li>médias de horas extras, comissões e adicionais (informe no cálculo detalhado);</li>
                      <li>faltas, que diminuem o saldo e podem reduzir os dias de férias;</li>
                      <li>datas diferentes das que você digitou, como o último dia trabalhado;</li>
                      <li>no acordo, a contagem do aviso no tempo de serviço, que a calculadora não faz;</li>
                      <li>13º ou férias pagos antes, adiantamentos, pensão alimentícia e outros descontos;</li>
                      {/* Auditoria de 28/12/2026: saída em 2027 e 13º na justa causa sem explicação nas causas */}
                      {r.datas.saida.ano > 2026 && (
                        <li>
                          o INSS de {r.datas.saida.ano}: a estimativa usa a tabela de 2026, porque a nova ainda não
                          tinha sido publicada nesta revisão, e o termo pode usar a tabela nova;
                        </li>
                      )}
                      {r.motivo === "justa-causa" && (
                        <li>
                          na justa causa, o 13º proporcional não é devido (Lei 4.090/1962, artigo 3º): um 13º no
                          termo aparece como valor a mais;
                        </li>
                      )}
                      <li>regras que a calculadora não cobre, como estabilidade ou contrato com prazo.</li>
                    </ul>
                    {comErro > 0 && (
                      <p className="mt-2 font-medium">
                        {comErro === 1
                          ? "Um campo com erro ficou de fora da comparação: corrija para conferir tudo."
                          : `${comErro} campos com erro ficaram de fora da comparação: corrija para conferir tudo.`}
                      </p>
                    )}
                    <p className="mt-2">
                      Peça ao RH a explicação {divergentes.length === 1 ? "da linha que ficou diferente" : "das linhas que ficaram diferentes"}. Se a dúvida
                      continuar, o sindicato da categoria, um advogado trabalhista ou a
                      Defensoria Pública podem conferir o termo com você.
                    </p>
                  </div>
                ) : comErro ? (
                  <p className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                    Corrija {comErro === 1 ? "o campo marcado com erro" : `os ${comErro} campos marcados com erro`}{" "}
                    para terminar a conferência.
                  </p>
                ) : (
                  <p className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                    {emBranco.length
                      ? "Os valores que você copiou batem com a estimativa, mas confira as verbas deixadas em branco acima (diferença de até R$ 1 é arredondamento)."
                      : "Os valores que você copiou batem com a estimativa (diferença de até R$ 1 é arredondamento)."}
                  </p>
                )}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
                {comErro
                  ? `Corrija ${comErro === 1 ? "o campo marcado com erro" : `os ${comErro} campos marcados com erro`} para comparar.`
                  : "Digite pelo menos um valor do termo para comparar."}
              </p>
            )}
            <p aria-live="polite" className="sr-only">
              {comparadas.length
                ? divergentes.length
                  ? `${divergentes.length === 1 ? "1 diferença" : `${divergentes.length} diferenças`} em relação à estimativa.${emBranco.length ? " Há verbas da estimativa em branco." : ""}${comErro ? " Há campos com erro." : ""}`
                  : comErro
                    ? "Há campos com erro na conferência."
                    : emBranco.length
                      ? "Os valores digitados conferem; há verbas da estimativa em branco."
                      : "Os valores conferem com a estimativa."
                : comErro
                  ? "Há campos com erro na conferência."
                  : ""}
            </p>
          </div>
        </>
      )}
    </section>
  );
}
