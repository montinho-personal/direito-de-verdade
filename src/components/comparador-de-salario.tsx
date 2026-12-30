"use client";

import { useId, useState } from "react";
import { Campo, NotaDaEstimativa } from "@/components/partes-da-calculadora";
import { MAXIMO_EM_CENTAVOS, lerQuantidade, lerReais, percentualPorMil, reais } from "@/lib/dinheiro";
import { compararSalarios } from "@/lib/tributos/calculo.ts";

type Modo = "novo" | "percentual" | "reais";

const MODOS: { valor: Modo; nome: string }[] = [
  { valor: "percentual", nome: "Aumento em %" },
  { valor: "reais", nome: "Aumento em R$" },
  { valor: "novo", nome: "Novo salário" },
];

// Mostra quanto de um aumento sobra no bolso depois do INSS e do imposto de renda
export function ComparadorDeSalario({ nivelDoTitulo = 3 }: { nivelDoTitulo?: 2 | 3 }) {
  const id = useId();
  const Titulo = nivelDoTitulo === 2 ? "h2" : "h3";
  const [modo, setModo] = useState<Modo>("percentual");
  const [atual, setAtual] = useState("");
  const [valor, setValor] = useState("");
  const [dependentes, setDependentes] = useState("");

  const leituraAtual = lerReais(atual);
  const leituraDoValor = lerReais(valor);
  const leituraDosDependentes = lerQuantidade(dependentes, 20);

  let novoEmCentavos: number | null = null;
  if (leituraAtual.tipo === "valido" && leituraDoValor.tipo === "valido" && leituraAtual.centavos > 0) {
    // No modo percentual, "10,5" vira 1050 (centésimos de ponto percentual)
    novoEmCentavos =
      modo === "novo"
        ? leituraDoValor.centavos
        : modo === "reais"
          ? leituraAtual.centavos + leituraDoValor.centavos
          : leituraAtual.centavos + Math.round((leituraAtual.centavos * leituraDoValor.centavos) / 10000);
  }
  const erroDoAtual =
    leituraAtual.tipo === "invalido"
      ? leituraAtual.mensagem
      : leituraAtual.tipo === "valido" && leituraAtual.centavos === 0
        ? "O salário atual precisa ser maior que zero."
        : undefined;
  const erroDoValor =
    leituraDoValor.tipo === "invalido"
      ? modo === "percentual"
        ? /^[-−]/.test(valor.trim())
          ? "Digite o aumento sem sinal. Para simular uma redução, use a opção Novo salário."
          : "Digite só o número do percentual, com até 2 casas depois da vírgula (ex.: 10 ou 10,5)."
        : /^[-−]/.test(valor.trim())
          ? "Digite o aumento sem sinal. Para simular uma redução, use a opção Novo salário."
          : leituraDoValor.mensagem
      : modo === "novo" && leituraDoValor.tipo === "valido" && leituraDoValor.centavos === 0
        ? "O novo salário precisa ser maior que zero."
        : novoEmCentavos !== null && novoEmCentavos > MAXIMO_EM_CENTAVOS
          ? "Com esse aumento, o novo salário passa de R$ 10 milhões. Confira o valor."
          : undefined;
  const erroDosDependentes =
    leituraDosDependentes.tipo === "invalido" ? leituraDosDependentes.mensagem : undefined;
  const comErro = [erroDoAtual, erroDoValor, erroDosDependentes].filter(Boolean).length;
  const quantidade = leituraDosDependentes.tipo === "valido" ? leituraDosDependentes.quantidade : 0;
  const comparacao =
    comErro === 0 && novoEmCentavos !== null && novoEmCentavos > 0 && leituraDosDependentes.tipo === "valido"
      ? compararSalarios(
          { salario: leituraAtual.tipo === "valido" ? leituraAtual.centavos : 0, dependentes: quantidade },
          { salario: novoEmCentavos, dependentes: quantidade },
        )
      : null;
  const textoSemResultado =
    comErro > 0
      ? comErro === 1
        ? "Corrija o campo marcado com erro para comparar."
        : `Corrija os ${comErro} campos marcados com erro para comparar.`
      : modo === "novo"
        ? "Digite o salário atual e o novo salário para ver quanto sobra de verdade."
        : "Digite o salário atual e o aumento para ver quanto sobra de verdade.";
  // IR devido de até R$ 10,00 aparece como "Não retido", como na calculadora, e não como R$ 0,00
  // igual ao isento (auditoria de 30/12/2026)
  const celula = (valor: unknown) => {
    if (typeof valor === "number") return reais(valor);
    const r = valor as { irrf: { imposto: number }; irrfRetido: number };
    return r.irrf.imposto > 0 && r.irrfRetido === 0 ? "Não retido" : reais(r.irrfRetido);
  };
  const mudanca = (diferenca: number, nome: string) =>
    diferenca === 0
      ? `${nome} não muda`
      : `${nome} ${diferenca > 0 ? "sobe" : "cai"} ${reais(Math.abs(diferenca))}`;
  // Aumento que faz o líquido cair: o IR passa de R$ 10,00 e volta a ser retido (Lei 9.430/1996,
  // art. 67; auditoria de 18/12/2026)
  const liquidoCai = Boolean(comparacao && comparacao.aumentoBruto > 0 && comparacao.aumentoLiquido < 0);
  // IR de até R$ 10,00 no mês: devido, mas não retido (acerto na declaração anual)
  const irNaoRetido = Boolean(
    comparacao &&
      [comparacao.atual, comparacao.novo].some((r) => r.irrf.imposto > 0 && r.irrfRetido === 0),
  );
  const resumo = comparacao
    ? liquidoCai
      ? `Com esse aumento bruto de ${reais(comparacao.aumentoBruto)}, o líquido cai ${reais(Math.abs(comparacao.aumentoLiquido))} por mês.`
      : comparacao.aumentoBruto > 0 && comparacao.aumentoLiquido === 0
        ? `O aumento bruto de ${reais(comparacao.aumentoBruto)} não muda o salário líquido.`
        : comparacao.aumentoBruto > 0
      ? `Ganho líquido de ${reais(comparacao.aumentoLiquido)} por mês, de um aumento bruto de ${reais(comparacao.aumentoBruto)}.`
      : comparacao.aumentoBruto === 0
        ? `Sem aumento: o salário líquido continua ${reais(comparacao.atual.liquido)} por mês.`
        : // Redução que faz o IR cair para até R$ 10,00 aumenta o líquido; a frase dizia "cai"
          // (auditoria de 30/12/2026)
          comparacao.aumentoLiquido > 0
          ? `O novo salário é ${reais(Math.abs(comparacao.aumentoBruto))} menor, mas o líquido sobe ${reais(comparacao.aumentoLiquido)} por mês: o imposto de renda fica em até R$ 10,00 e deixa de ser retido (Lei 9.430/1996, art. 67).`
          : comparacao.aumentoLiquido === 0
            ? `A redução bruta de ${reais(Math.abs(comparacao.aumentoBruto))} não muda o salário líquido.`
            : `O novo salário é menor: o líquido cai ${reais(Math.abs(comparacao.aumentoLiquido))} por mês, de uma redução bruta de ${reais(Math.abs(comparacao.aumentoBruto))}.`
    : "";

  const rotuloDoValor =
    modo === "novo" ? "Novo salário bruto (R$)" : modo === "reais" ? "Aumento bruto (R$)" : "Aumento (%)";

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      data-track="artigo:ferramenta-inline"
      className="my-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Comparador</p>
      <Titulo id={`${id}-titulo`} className="mt-2 font-serif text-2xl leading-snug">
        Quanto do aumento cai na sua conta
      </Titulo>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">Como você quer informar o aumento</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {MODOS.map((item) => (
            <label
              key={item.valor}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm has-[:checked]:border-gold has-[:checked]:bg-gold/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/60"
            >
              <input
                type="radio"
                name={`${id}-modo`}
                value={item.valor}
                checked={modo === item.valor}
                onChange={() => {
                  setModo(item.valor);
                  setValor("");
                }}
                className="accent-[var(--accent)]"
              />
              {item.nome}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Campo
          id={`${id}-atual`}
          rotulo="Salário bruto atual (R$)"
          exemplo="Ex.: 5.000,00"
          valor={atual}
          aoMudar={setAtual}
          erro={erroDoAtual}
        />
        <Campo
          id={`${id}-valor`}
          rotulo={rotuloDoValor}
          exemplo={modo === "percentual" ? "Ex.: 10" : modo === "reais" ? "Ex.: 500,00" : "Ex.: 6.000,00"}
          valor={valor}
          aoMudar={setValor}
          erro={erroDoValor}
        />
        <Campo
          id={`${id}-dependentes`}
          rotulo="Dependentes no IR"
          exemplo="Ex.: 0"
          modo="numeric"
          valor={dependentes}
          aoMudar={setDependentes}
          erro={erroDosDependentes}
        />
      </div>

      <div className="mt-6">
        {comparacao ? (
          <div className="space-y-4">
            <p className="rounded-xl border border-border bg-white px-4 py-4 text-base">
              {liquidoCai ? (
                <>
                  Com esse aumento bruto de <span className="tabular-nums">{reais(comparacao.aumentoBruto)}</span>, o
                  líquido <strong>cai</strong>{" "}
                  <strong className="tabular-nums">{reais(Math.abs(comparacao.aumentoLiquido))} por mês</strong>: o
                  imposto de renda do mês passa de R$ 10,00 e volta a ser descontado (Lei 9.430/1996, art. 67).
                </>
              ) : comparacao.aumentoBruto > 0 && comparacao.aumentoLiquido === 0 ? (
                <>{resumo}</>
              ) : comparacao.aumentoBruto > 0 ? (
                <>
                  Seu ganho líquido real seria de{" "}
                  <strong className="tabular-nums">{reais(comparacao.aumentoLiquido)} por mês</strong>,
                  de um aumento bruto de{" "}
                  <span className="tabular-nums">{reais(comparacao.aumentoBruto)}</span>.
                  {comparacao.percentualQueFicaPorMil !== null && (
                    <>
                      {" "}
                      Ficam com você{" "}
                      <strong className="tabular-nums">
                        {percentualPorMil(comparacao.percentualQueFicaPorMil)}
                      </strong>{" "}
                      do aumento.
                    </>
                  )}
                </>
              ) : (
                <>
                  {resumo}
                  {comparacao.aumentoBruto < 0 &&
                    " Redução de salário só é permitida por convenção ou acordo coletivo (Constituição, art. 7º, VI)."}
                </>
              )}
            </p>
            <p className="text-xs text-muted sm:hidden" aria-hidden="true">
              Arraste a tabela para o lado para ver a coluna Novo →
            </p>
            <div
              tabIndex={0}
              role="region"
              aria-label="Tabela do salário atual e do novo; role para o lado no celular"
              className="overflow-x-auto rounded-xl border border-border bg-white focus-visible:outline-2 focus-visible:outline-gold"
            >
              <table className="w-full min-w-[20rem] text-sm sm:text-base">
                <caption className="sr-only">Comparação do salário atual com o novo</caption>
                <thead>
                  <tr className="border-b border-border text-left">
                    <th scope="col" className="sticky left-0 bg-white px-4 py-3 font-medium text-muted">
                      Valor mensal
                    </th>
                    <th scope="col" className="px-2 py-3 text-right font-medium">
                      Atual
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-medium">
                      Novo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border tabular-nums">
                  {[
                    ["Salário bruto", comparacao.atual.bruto, comparacao.novo.bruto],
                    ["INSS", comparacao.atual.inss.total, comparacao.novo.inss.total],
                    ["Imposto de renda", comparacao.atual, comparacao.novo],
                    ["Salário líquido", comparacao.atual.liquido, comparacao.novo.liquido],
                  ].map(([nome, a, n]) => (
                    <tr key={nome as string}>
                      <th scope="row" className="sticky left-0 bg-white px-4 py-3 text-left font-normal text-muted">
                        {nome as string}
                      </th>
                      <td className="whitespace-nowrap px-2 py-3 text-right">{celula(a)}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">{celula(n)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {comparacao.aumentoBruto !== 0 && (
              <ul className="space-y-1 text-sm text-muted">
                <li>
                  {mudanca(comparacao.diferencaInss, "O INSS")} e{" "}
                  {mudanca(comparacao.diferencaIrrf, "o imposto de renda")}.
                </li>
                {irNaoRetido && (
                  <li>
                    Imposto de renda de até R$ 10,00 no mês não é descontado (Lei 9.430/1996, art. 67), mas
                    continua devido e entra no acerto da declaração anual.
                  </li>
                )}
              </ul>
            )}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
            {textoSemResultado}
          </p>
        )}
        <p aria-live="polite" className="sr-only">
          {comparacao ? resumo : comErro > 0 ? textoSemResultado : ""}
        </p>
      </div>

      <p className="mt-4 text-xs leading-5 text-muted">
        O comparador não considera pensão alimentícia, que reduz o imposto de renda: com pensão, use a
        calculadora do começo da página para cada salário.
      </p>
      <NotaDaEstimativa />
    </section>
  );
}
