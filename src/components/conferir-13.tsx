"use client";

import { useId, useState } from "react";
import { lerFormulario13, useFormulario13 } from "@/components/decimo/formulario";
import { Campo } from "@/components/partes-da-calculadora";
import { lerReais, reais } from "@/lib/dinheiro";
import { calcular13, type ResultadoDo13 } from "@/lib/trabalhista/decimo-terceiro.ts";

// Diferenças de até R$ 1 são tratadas como arredondamento
const TOLERANCIA = 100;

// Dicas de onde achar cada valor no holerite (auditoria de 05/12/2026)
const LINHAS: { chave: string; nome: string; dica: string; estimar: (r: ResultadoDo13) => number }[] = [
  { chave: "bruto", nome: "13º bruto", dica: "O valor cheio do 13º, antes dos descontos.", estimar: (r) => r.bruto },
  { chave: "primeira", nome: "1ª parcela", dica: "O valor recebido na 1ª parcela, que não tem descontos.", estimar: (r) => r.primeira.valor },
  {
    chave: "segunda",
    nome: "2ª parcela (líquida)",
    dica: "O líquido a receber do holerite da 2ª parcela, não o provento cheio do 13º.",
    estimar: (r) => r.segunda,
  },
  { chave: "inss", nome: "INSS", dica: "Vem descontado só no holerite da 2ª parcela.", estimar: (r) => r.inss.total },
  { chave: "irrf", nome: "Imposto de renda", dica: "Vem descontado só no holerite da 2ª parcela.", estimar: (r) => r.irrf.imposto },
];

// Compara o 13º pago pela empresa com a estimativa. Conferência preliminar: uma
// diferença não quer dizer erro da empresa.
export function Conferir13({ nivelDoTitulo = 3 }: { nivelDoTitulo?: 2 | 3 }) {
  const id = useId();
  const Titulo = nivelDoTitulo === 2 ? "h2" : "h3";
  const f = useFormulario13();
  const { entrada } = lerFormulario13(f);
  const calculo = entrada ? calcular13(entrada) : null;
  const r = calculo?.ok ? calculo : null;
  const [valores, setValores] = useState<Record<string, string>>({});
  const preenchido = Boolean(f.salario.trim());

  // Com a 1ª parcela digitada, a 2ª estimada parte dela: uma 1ª diferente não aparece
  // como duas diferenças (auditoria de 05/12/2026)
  const primeiraLida = lerReais(valores.primeira ?? "");
  const comPrimeira =
    r && entrada && primeiraLida.tipo === "valido" ? calcular13({ ...entrada, adiantamentoRecebido: primeiraLida.centavos }) : null;
  const r2 = comPrimeira?.ok ? comPrimeira : r;

  const linhas = r
    ? LINHAS.map((l) => {
        const leitura = lerReais(valores[l.chave] ?? "");
        const estimado = l.chave === "segunda" && r2 ? l.estimar(r2) : l.estimar(r);
        return { ...l, estimado, leitura, empresa: leitura.tipo === "valido" ? leitura.centavos : null };
      })
    : [];
  const comparadas = linhas.filter((l) => l.empresa !== null);
  const diferentes = comparadas.filter((l) => Math.abs((l.empresa ?? 0) - l.estimado) > TOLERANCIA);
  // Campo com erro: não dá para dizer que os valores conferem (auditoria de 05/12/2026)
  const comErro = linhas.filter((l) => l.leitura.tipo === "invalido").length;
  const textoDoErro = comErro === 1 ? "o campo marcado com erro" : `os ${comErro} campos marcados com erro`;

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      data-track="artigo:ferramenta-inline"
      className="my-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Conferência</p>
      <Titulo id={`${id}-titulo`} className="mt-2 font-serif text-2xl leading-snug">
        Confira o 13º que a empresa pagou
      </Titulo>
      {!r ? (
        <p className="mt-4 rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
          {preenchido ? "Corrija o que a " : "Preencha primeiro a "}
          <a href="#calculadora-do-13" className="text-accent underline underline-offset-2">
            calculadora do começo da página
          </a>
          {preenchido
            ? " indica para conferir o 13º."
            : " com o salário e os meses que a empresa considerou. Depois copie aqui os valores do holerite do 13º."}
        </p>
      ) : (
        <>
          <p className="mt-2 text-sm leading-6 text-muted">
            Copie os valores dos holerites da 1ª e da 2ª parcela. Pode deixar em branco o que não
            tiver. A comparação usa os dados da calculadora acima e, para a 2ª parcela, a 1ª que
            você digitar aqui.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {linhas.map((l) => (
              <Campo
                key={l.chave}
                id={`${id}-${l.chave}`}
                rotulo={`${l.nome} no holerite (R$)`}
                exemplo="Opcional"
                valor={valores[l.chave] ?? ""}
                aoMudar={(valor) => setValores((atuais) => ({ ...atuais, [l.chave]: valor }))}
                erro={l.leitura.tipo === "invalido" ? l.leitura.mensagem : undefined}
                dica={l.dica}
              />
            ))}
          </div>
          <div className="mt-6">
            {comparadas.length ? (
              <div className="space-y-4">
                {/* Rola para o lado no celular em vez de cortar a diferença (auditoria de 05/12/2026) */}
                <div
                  className="overflow-x-auto rounded-xl border border-border bg-white"
                  tabIndex={0}
                  role="region"
                  aria-label="13º pago comparado com a estimativa"
                >
                  <table className="w-full min-w-[22rem] text-sm sm:text-base">
                    <caption className="sr-only">13º pago comparado com a estimativa</caption>
                    <thead>
                      <tr className="border-b border-border text-left">
                        <th scope="col" className="sticky left-0 bg-white px-3 py-3 font-medium text-muted sm:px-4">Indicador</th>
                        <th scope="col" className="px-2 py-3 text-right font-medium">Estimativa</th>
                        <th scope="col" className="px-2 py-3 text-right font-medium">Empresa</th>
                        <th scope="col" className="px-3 py-3 text-right font-medium sm:px-4">Diferença</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border tabular-nums">
                      {comparadas.map((l) => {
                        const diferenca = (l.empresa ?? 0) - l.estimado;
                        const confere = Math.abs(diferenca) <= TOLERANCIA;
                        return (
                          <tr key={l.chave}>
                            <th scope="row" className="sticky left-0 bg-white px-3 py-3 text-left font-normal text-muted sm:px-4">{l.nome}</th>
                            <td className="whitespace-nowrap px-2 py-3 text-right">{reais(l.estimado)}</td>
                            <td className="whitespace-nowrap px-2 py-3 text-right">{reais(l.empresa ?? 0)}</td>
                            <td className={`whitespace-nowrap px-3 py-3 text-right sm:px-4 ${confere ? "" : "font-semibold"}`}>
                              {confere ? "Confere" : `${diferenca > 0 ? "+" : "−"} ${reais(Math.abs(diferenca))}`}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {diferentes.length ? (
                  <div className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                    <p className="font-medium">
                      Há diferença em relação à estimativa. Isso não quer dizer que a empresa errou:
                      é uma conferência preliminar. As causas mais comuns são:
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                      <li>salário de dezembro diferente (reajuste, promoção ou dissídio no fim do ano);</li>
                      <li>média de horas extras, comissões e adicionais calculada com outros meses;</li>
                      <li>meses que a empresa contou de outro jeito (admissão, faltas, afastamentos);</li>
                      <li>1ª parcela paga em outro mês, nas férias ou com outro salário;</li>
                      <li>dependentes, pensão ou previdência complementar informados de outro jeito;</li>
                      <li>regras da convenção coletiva da categoria.</li>
                    </ul>
                    {comErro > 0 && (
                      <p className="mt-2 font-medium">
                        {comErro === 1
                          ? "Um campo com erro ficou de fora da comparação: corrija para conferir tudo."
                          : `${comErro} campos com erro ficaram de fora da comparação: corrija para conferir tudo.`}
                      </p>
                    )}
                    <p className="mt-2">
                      Peça ao RH a memória de cálculo do 13º. Se a dúvida continuar, o sindicato,
                      um contador ou um advogado podem conferir com você.
                    </p>
                  </div>
                ) : comErro ? (
                  <p className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                    Corrija {textoDoErro} para terminar a conferência.
                  </p>
                ) : (
                  <p className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                    Os valores que você copiou batem com a estimativa (diferença de até R$ 1 é
                    arredondamento).
                  </p>
                )}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
                {comErro ? `Corrija ${textoDoErro} para comparar.` : "Digite pelo menos um valor do holerite para comparar."}
              </p>
            )}
            <p aria-live="polite" className="sr-only">
              {comparadas.length
                ? diferentes.length
                  ? `Há diferença em relação à estimativa.${comErro ? " Há campos com erro." : ""}`
                  : comErro
                    ? "Há campos com erro na conferência."
                    : "Os valores conferem."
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
