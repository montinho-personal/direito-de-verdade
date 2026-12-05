"use client";

import { useId, useState } from "react";
import { lerFormulario13, NOMES_DOS_MESES, useFormulario13 } from "@/components/decimo/formulario";
import { Campo, Escolha } from "@/components/partes-da-calculadora";
import { lerReais, reais } from "@/lib/dinheiro";
import { calcular13 } from "@/lib/trabalhista/decimo-terceiro.ts";
import { DECIMO_TERCEIRO_2026 as P } from "@/lib/trabalhista/parametros.ts";

// O ano vem dos parâmetros, para não ficar velho na virada (auditoria de 05/12/2026)
const QUANDO = [
  ...NOMES_DOS_MESES.map((nome, i) => ({ valor: String(i + 1), nome: `${nome[0].toUpperCase()}${nome.slice(1)} de ${P.ano}` })),
  { valor: "depois", nome: `Janeiro de ${P.ano + 1} ou depois` },
];

// 13º com e sem um reajuste, com os mesmos dados da calculadora. O 13º usa o salário
// de dezembro (Decreto 10.854/2021, art. 76); a 1ª parcela, o do mês anterior a ela.
export function Comparador13({ nivelDoTitulo = 3 }: { nivelDoTitulo?: 2 | 3 }) {
  const id = useId();
  const Titulo = nivelDoTitulo === 2 ? "h2" : "h3";
  const f = useFormulario13();
  const { entrada } = lerFormulario13(f);
  const [novo, setNovo] = useState("");
  const [quando, setQuando] = useState("12");
  const lida = lerReais(novo);
  // Zero não é salário: avisa em vez de sumir com o resultado (auditoria de 05/12/2026)
  const leitura =
    lida.tipo === "valido" && lida.centavos === 0
      ? ({ tipo: "invalido", mensagem: "Informe um salário maior que zero." } as const)
      : lida;
  const preenchido = Boolean(f.salario.trim());

  const semReajuste = entrada ? calcular13({ ...entrada, reajuste: undefined }) : null;
  const comReajuste =
    entrada && leitura.tipo === "valido" && leitura.centavos > 0 && quando !== "depois"
      ? calcular13({ ...entrada, reajuste: { salario: leitura.centavos, mes: Number(quando) } })
      : semReajuste;
  const a = semReajuste?.ok ? semReajuste : null;
  const b = comReajuste?.ok ? comReajuste : null;
  const simulado = b !== null && b !== a;
  const igual = simulado && a !== null && b.bruto === a.bruto && b.primeira.valor === a.primeira.valor && b.totalLiquido === a.totalLiquido;
  const comPensao = Boolean(a && b && (a.pensao || b.pensao));
  const saiu = Boolean(a?.saiuNoAno);

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      data-track="artigo:ferramenta-inline"
      className="my-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Comparador</p>
      <Titulo id={`${id}-titulo`} className="mt-2 font-serif text-2xl leading-snug">
        Quanto muda o 13º com um aumento
      </Titulo>
      <p aria-live="polite" className="sr-only">
        {a && b && simulado
          ? igual
            ? "O 13º não muda."
            : `13º líquido: ${reais(a.totalLiquido)} com o salário atual e ${reais(b.totalLiquido)} com o novo salário.`
          : ""}
      </p>
      {!a ? (
        <p className="mt-4 rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
          {preenchido ? "Corrija o que a " : "Preencha primeiro a "}
          <a href="#calculadora-do-13" className="text-accent underline underline-offset-2">
            calculadora do começo da página
          </a>
          {preenchido
            ? " indica para simular o novo salário."
            : ". Depois informe o novo salário e quando ele passa a valer."}
        </p>
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Campo
              id={`${id}-novo`}
              rotulo="Novo salário bruto (R$)"
              exemplo="Ex.: 3.300,00"
              valor={novo}
              aoMudar={setNovo}
              erro={leitura.tipo === "invalido" ? leitura.mensagem : undefined}
            />
            <Escolha id={`${id}-quando`} rotulo="Passa a valer em" valor={quando} opcoes={QUANDO} aoMudar={setQuando} />
          </div>
          {entrada?.reajuste && (
            <p className="mt-4 text-sm leading-6 text-muted">
              A comparação parte do salário atual da calculadora, sem o reajuste informado lá: o
              novo salário é o que você digitar aqui.
            </p>
          )}
          {b && simulado && igual && (
            <p className="mt-6 rounded-xl border border-border bg-white px-4 py-4 text-base">
              {saiu
                ? "Com a saída no ano, o 13º da rescisão usa o salário do mês da saída: um novo salário depois dela não muda o valor."
                : "Com esse salário e esse mês, o 13º não muda."}
            </p>
          )}
          {b && simulado && !igual && (
            <div className="mt-6 space-y-4">
              <p className="rounded-xl border border-border bg-white px-4 py-4 text-base">
                {b.totalLiquido >= a.totalLiquido ? "Com o aumento" : "Com o novo salário, menor que o atual"}, o 13º
                líquido vai de <span className="tabular-nums">{reais(a.totalLiquido)}</span> para{" "}
                <strong className="tabular-nums">{reais(b.totalLiquido)}</strong>:{" "}
                {b.totalLiquido >= a.totalLiquido ? "mais" : "menos"}{" "}
                <strong className="tabular-nums">{reais(Math.abs(b.totalLiquido - a.totalLiquido))}</strong>.
              </p>
              {/* Rola para o lado no celular em vez de cortar (auditoria de 05/12/2026) */}
              <div
                className="overflow-x-auto rounded-xl border border-border bg-white"
                tabIndex={0}
                role="region"
                aria-label="13º com o salário atual e com o novo salário"
              >
                <table className="w-full min-w-[18rem] text-sm sm:text-base">
                  <caption className="sr-only">13º com o salário atual e com o novo salário</caption>
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th scope="col" className="sticky left-0 bg-white px-4 py-3 font-medium text-muted">
                        <span className="sr-only">Item</span>
                      </th>
                      <th scope="col" className="px-2 py-3 text-right font-medium">Salário atual</th>
                      <th scope="col" className="px-4 py-3 text-right font-medium">Novo salário</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border tabular-nums">
                    {(
                      [
                        ["13º bruto", a.bruto, b.bruto],
                        // Na saída no ano não há 1ª parcela, e o valor é o 13º da rescisão
                        ...(saiu ? [] : [["1ª parcela", a.primeira.valor, b.primeira.valor] as const]),
                        ["INSS + imposto", a.inss.total + a.irrf.imposto, b.inss.total + b.irrf.imposto],
                        ...(comPensao ? [["Pensão alimentícia", a.pensao, b.pensao] as const] : []),
                        [saiu ? "13º na rescisão" : "2ª parcela", a.segunda, b.segunda],
                        ["Total líquido", a.totalLiquido, b.totalLiquido],
                      ] as const
                    ).map(([nome, x, y]) => (
                      <tr key={nome}>
                        <th scope="row" className="sticky left-0 bg-white px-4 py-3 text-left font-normal text-muted">{nome}</th>
                        <td className="whitespace-nowrap px-2 py-3 text-right">{reais(x)}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-right">{reais(y)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm leading-6 text-muted">
                {saiu
                  ? "Com a saída no ano, o 13º da rescisão usa o salário do mês da saída: só conta o novo salário que começou até ela."
                  : "O 13º é calculado sobre o salário de dezembro: um aumento até dezembro muda o 13º inteiro, não só os meses depois dele. A 1ª parcela usa o salário do mês anterior ao pagamento; se o aumento veio depois dela, a diferença entra na 2ª."}
                {(a.faltouDescontar > 0 || b.faltouDescontar > 0) &&
                  " Os descontos passam do 13º em alguma coluna: a parte que não coube fica de fora do total."}
                {b.totalLiquido < a.totalLiquido &&
                  " Redução de salário só é permitida por convenção ou acordo coletivo (Constituição, art. 7º, VI)."}
              </p>
            </div>
          )}
          {quando === "depois" && (
            <p className="mt-4 rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
              Um aumento que só vale a partir de 2027 não muda o 13º de 2026, que usa o salário de
              dezembro de 2026. A exceção é o reajuste retroativo, como o de uma convenção coletiva
              assinada depois mas que vale desde um mês de 2026: aí a diferença do 13º também é
              devida. Para simular, escolha o mês a partir do qual o reajuste vale.
            </p>
          )}
        </>
      )}
    </section>
  );
}
