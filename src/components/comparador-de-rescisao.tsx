"use client";

import { useId, type ReactNode } from "react";
import { lerFormulario, useFormulario } from "@/components/rescisao/formulario";
import { reais } from "@/lib/dinheiro";
import { calcularRescisao, type Motivo, type ResultadoDaRescisao } from "@/lib/trabalhista/rescisao.ts";

// Mesma ordem da tabela do texto (auditoria de 04/12/2026)
const CENARIOS: { motivo: Motivo; nome: string; aviso: "indenizado" | "trabalhado" | undefined }[] = [
  { motivo: "sem-justa-causa", nome: "Demissão sem justa causa", aviso: "indenizado" },
  { motivo: "pedido", nome: "Pedido de demissão", aviso: "trabalhado" },
  { motivo: "acordo", nome: "Acordo", aviso: "indenizado" },
  { motivo: "justa-causa", nome: "Justa causa", aviso: undefined },
];

const SAQUE: Record<ResultadoDaRescisao["fgts"]["saque"], string> = {
  tudo: "Saca tudo",
  "ate-80": "Até 80%",
  "so-multa": "Só a multa",
  nao: "Não saca",
};

// Os quatro tipos de saída com os mesmos dados, lado a lado. É hipotético: a
// modalidade não é escolha só do trabalhador.
export function ComparadorDeRescisao({ nivelDoTitulo = 3 }: { nivelDoTitulo?: 2 | 3 }) {
  const id = useId();
  const Titulo = nivelDoTitulo === 2 ? "h2" : "h3";
  const formulario = useFormulario();
  const { entrada, erros } = lerFormulario(formulario);
  // A coluna do motivo escolhido acima usa os dados exatos da calculadora (inclusive o
  // aviso), para repetir o mesmo resultado; as outras são a simulação (auditoria de 04/12/2026)
  const cenarios = entrada
    ? CENARIOS.map((c) => {
        const escolhido = c.motivo === entrada.motivo;
        const r = calcularRescisao(escolhido ? entrada : { ...entrada, motivo: c.motivo, aviso: c.aviso });
        return { ...c, escolhido, r: r.ok ? r : null };
      })
    : null;
  const validos = cenarios?.every((c) => c.r)
    ? (cenarios as { nome: string; escolhido: boolean; r: ResultadoDaRescisao }[])
    : null;
  // Pedido com aviso cumprido em parte e os dias ainda vazios: a calculadora pede os dias, não
  // aponta erro (auditoria de 16/12/2026)
  const faltamDias =
    formulario.motivo === "pedido" && formulario.avisoPedido === "parcial" && !formulario.diasCumpridos.trim();
  // Qualquer campo com erro na calculadora (data impossível, salário inválido, admissão futura): pedir
  // para corrigir, não para preencher (auditoria de 28/12/2026)
  const preenchido =
    Object.keys(erros).length > 0 ||
    (Boolean(formulario.salario && formulario.admissao && formulario.saida) && !faltamDias);
  const sobrou = validos?.some((c) => c.r.descontoQueSobrou > 0);
  const escolhida = validos ? validos.findIndex((c) => c.escolhido) : -1;
  // Demissão ou acordo com aviso trabalhado na calculadora: a coluna escolhida sai sem aviso
  // indenizado e pode parecer menor que o acordo (auditoria de 16/12/2026)
  const avisoTrabalhado =
    entrada !== null &&
    entrada !== undefined &&
    (entrada.motivo === "sem-justa-causa" || entrada.motivo === "acordo") &&
    entrada.aviso === "trabalhado";

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      data-track="artigo:ferramenta-inline"
      className="my-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Comparador</p>
      <Titulo id={`${id}-titulo`} className="mt-2 font-serif text-2xl leading-snug">
        Compare os tipos de saída
      </Titulo>

      {!validos ? (
        <p className="mt-4 rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
          {preenchido ? "Corrija o que a " : "Preencha a "}
          <a href="#calculadora-de-rescisao" className="text-accent underline underline-offset-2">
            calculadora do começo da página
          </a>
          {preenchido
            ? " indica para comparar os tipos de saída."
            : " para comparar, com os mesmos dados, quanto você receberia em cada tipo de saída."}
        </p>
      ) : (
        <>
          <p className="mt-2 text-sm leading-6 text-muted">
            Simulação hipotética com o salário e as datas da calculadora acima. A coluna
            marcada com &ldquo;sua escolha&rdquo; repete o resultado da calculadora; nas outras, o
            aviso é indenizado na demissão e no acordo e cumprido no pedido (os dias de aviso
            trabalhados nos meses anteriores saem no salário normal; os do mês da saída entram no
            saldo de salário).{avisoTrabalhado &&
              " Na sua escolha, o aviso foi trabalhado e pago como salário durante o aviso, por isso essa coluna não tem aviso indenizado e pode ficar abaixo de outra."}{" "}
            O tipo de saída
            não é uma escolha só sua: a demissão depende da empresa, o acordo depende das
            duas partes e a justa causa depende de uma falta grave.
          </p>
          <p className="mt-3 text-xs text-muted sm:hidden" aria-hidden="true">
            Arraste a tabela para o lado para ver as quatro saídas →
          </p>
          <div className="mt-2 overflow-x-auto rounded-xl border border-border bg-white sm:mt-4" tabIndex={0} role="region" aria-label="Tabela de comparação dos tipos de saída">
            <table className="w-full min-w-[34rem] text-sm">
              <caption className="sr-only">Comparação dos tipos de saída com os mesmos dados</caption>
              <thead>
                <tr className="border-b border-border text-left">
                  <th scope="col" className="sticky left-0 bg-white px-3 py-3 font-medium text-muted">
                    <span className="sr-only">Item</span>
                  </th>
                  {validos.map((c) => (
                    <th key={c.nome} scope="col" className={`px-3 py-3 text-right font-medium ${c.escolhido ? "bg-accent/5" : ""}`}>
                      {c.nome}
                      {c.escolhido && <span className="block text-xs font-normal text-accent">sua escolha</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border tabular-nums">
                <Linha
                  nome="Líquido pago pela empresa"
                  valores={validos.map((c) => reais(c.r.liquido))}
                  escolhida={escolhida}
                  destaque
                />
                <Linha
                  nome="Aviso prévio indenizado"
                  valores={validos.map((c) => {
                    const aviso = c.r.verbas.find((v) => v.id === "aviso");
                    return aviso ? reais(aviso.valor) : "—";
                  })}
                  escolhida={escolhida}
                />
                <Linha
                  nome="Multa do FGTS"
                  valores={validos.map((c) =>
                    c.r.fgts.percentualDaMultaPorMil ? (
                      // Percentual numa segunda linha, para a tabela caber no computador (auditoria de 16/12/2026)
                      <>
                        {reais(c.r.fgts.multa)}
                        <span className="block text-xs text-muted">
                          {c.r.fgts.percentualDaMultaPorMil / 10}%{c.r.fgts.origemDaBase === "estimado" ? ", estimada" : ""}
                        </span>
                      </>
                    ) : (
                      "—"
                    ),
                  )}
                  escolhida={escolhida}
                />
                <Linha
                  nome="Saque do FGTS"
                  valores={validos.map((c) =>
                    c.r.motivo === "acordo" && c.r.fgts.saque === "nao" ? "Não saca o saldo" : SAQUE[c.r.fgts.saque],
                  )}
                  escolhida={escolhida}
                />
                <Linha
                  nome="Seguro-desemprego"
                  valores={validos.map((c) => (c.r.podeTerSeguroDesemprego ? "Pode ter direito" : "Não"))}
                  escolhida={escolhida}
                />
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted">
            A multa usa o FGTS informado na calculadora ou a estimativa. O seguro-desemprego
            depende do tempo trabalhado e é pago pelo governo. Com o saque-aniversário, a
            demissão libera só a multa e o acordo não libera o saldo (a lei não diz
            expressamente se a multa do acordo pode ser sacada).
            {sobrou && " Em alguma coluna, os descontos passam das verbas: o líquido fica em R$ 0,00 e a diferença não entra na conta."}
            {/* Saída de 2027 em diante: a mesma ressalva da calculadora (auditoria de 28/12/2026) */}
            {validos && validos[0].r.datas.saida.ano > 2026 &&
              ` O INSS de ${validos[0].r.datas.saida.ano} usa a tabela de 2026: a nova ainda não tinha sido publicada nesta revisão, e os valores podem mudar.`}
          </p>
        </>
      )}
    </section>
  );
}

function Linha({
  nome,
  valores,
  escolhida,
  destaque = false,
}: {
  nome: string;
  valores: ReactNode[];
  escolhida: number;
  destaque?: boolean;
}) {
  return (
    <tr>
      <th scope="row" className={`sticky left-0 bg-white px-3 py-3 text-left ${destaque ? "font-semibold" : "font-normal text-muted"}`}>
        {nome}
      </th>
      {valores.map((valor, i) => (
        <td
          key={i}
          className={`whitespace-nowrap px-3 py-3 text-right ${destaque ? "font-semibold" : ""} ${i === escolhida ? "bg-accent/5" : ""}`}
        >
          {valor}
        </td>
      ))}
    </tr>
  );
}
