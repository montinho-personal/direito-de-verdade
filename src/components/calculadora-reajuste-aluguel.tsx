"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Campo, Escolha, Linha } from "@/components/partes-da-calculadora";
import {
  calcularReajuste,
  lerPercentualInformado,
  NOMES_DOS_INDICES,
  percentualInformadoValido,
  ultimoMesDivulgado,
  type IndiceDoReajuste,
  type Mes,
} from "@/lib/aluguel/reajuste";
import { lerReais, reais } from "@/lib/dinheiro";

const INDICES: { valor: IndiceDoReajuste; nome: string }[] = [
  { valor: "igpm", nome: "IGP-M (FGV)" },
  { valor: "ipca", nome: "IPCA (IBGE)" },
  { valor: "inpc", nome: "INPC (IBGE)" },
  { valor: "outro", nome: "Outro índice (digitar o percentual)" },
];

const NOMES_DOS_MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];
const mesAno = ({ ano, mes }: Mes) => `${NOMES_DOS_MESES[mes - 1]} de ${ano}`;
const mesCurto = ({ ano, mes }: Mes) => `${NOMES_DOS_MESES[mes - 1].slice(0, 3)}/${ano}`;
const mesAbreviado = ({ ano, mes }: Mes) => `${NOMES_DOS_MESES[mes - 1].slice(0, 3)}/${String(ano).slice(2)}`;

const ULTIMO_IGPM = ultimoMesDivulgado("igpm");
const ULTIMO_IPCA = ultimoMesDivulgado("ipca");
const ULTIMO_INPC = ultimoMesDivulgado("inpc");
// Padrão: o primeiro mês de reajuste que já tem o IGP-M (o índice publicado por último)
const MES_PADRAO = ULTIMO_IGPM.mes === 12 ? { ano: ULTIMO_IGPM.ano + 1, mes: 1 } : { ...ULTIMO_IGPM, mes: ULTIMO_IGPM.mes + 1 };
const ANOS = Array.from({ length: MES_PADRAO.ano + 1 - 2016 + 1 }, (_, i) => String(2016 + i)).reverse();

function percentual(x100: number) {
  const absoluto = Math.abs(x100);
  const texto = `${Math.floor(absoluto / 100)},${String(absoluto % 100).padStart(2, "0")}%`;
  return x100 < 0 ? `−${texto}` : texto;
}

// Reajuste anual do aluguel pelo IGP-M, IPCA, INPC ou outro índice do contrato
const ordemDoMes = (m: { ano: number; mes: number }) => m.ano * 12 + m.mes - 1;

export function CalculadoraReajusteAluguel({ nivelDoTitulo = 2 }: { nivelDoTitulo?: 2 | 3 }) {
  const id = useId();
  const Titulo = nivelDoTitulo === 2 ? "h2" : "h3";
  const [valor, setValor] = useState("");
  const [indice, setIndice] = useState<IndiceDoReajuste>("igpm");
  const [mes, setMes] = useState(String(MES_PADRAO.mes));
  const [ano, setAno] = useState(String(MES_PADRAO.ano));
  const [defasagem, setDefasagem] = useState<"1" | "2">("1");
  const [informado, setInformado] = useState("");

  const leituraDoValor = lerReais(valor);
  const percentualInformado = lerPercentualInformado(informado);
  const erros = {
    valor:
      leituraDoValor.tipo === "invalido"
        ? leituraDoValor.mensagem
        : leituraDoValor.tipo === "valido" && leituraDoValor.centavos === 0
          ? "O aluguel precisa ser maior que zero."
          : undefined,
    informado:
      indice === "outro" &&
      percentualInformado !== null &&
      !percentualInformadoValido(percentualInformado)
        ? "Digite a variação em 12 meses, entre −50 e 100, com vírgula para as casas (ex.: 5,5 ou -1,2)."
        : undefined,
  };
  const comErro = Object.values(erros).filter(Boolean).length;

  const mesDoReajuste = { ano: Number(ano), mes: Number(mes) };
  const resultado =
    comErro === 0 && leituraDoValor.tipo === "valido" && (indice !== "outro" || percentualInformado !== null)
      ? calcularReajuste({
          valorEmCentavos: leituraDoValor.centavos,
          indice,
          mesDoReajuste,
          defasagem: defasagem === "2" ? 2 : 1,
          percentualInformadoX100: indice === "outro" ? (percentualInformado ?? undefined) : undefined,
        })
      : null;

  const nomeDoIndice = indice === "outro" ? "índice" : NOMES_DOS_INDICES[indice];
  const atual = leituraDoValor.tipo === "valido" ? leituraDoValor.centavos : 0;

  let mensagem = "";
  if (comErro > 0) {
    mensagem =
      comErro === 1 ? "Corrija o campo marcado com erro para calcular." : `Corrija os ${comErro} campos marcados com erro para calcular.`;
  } else if (!resultado) {
    mensagem =
      indice === "outro"
        ? "Digite o aluguel atual e a variação do índice em 12 meses para ver o novo valor."
        : "Digite o aluguel atual para ver o novo valor.";
  } else if (!resultado.ok && resultado.motivo === "ainda-nao-divulgado") {
    // Sugere "dois meses antes" só quando ele resolve (auditoria de 22/12/2026)
    const doisMesesResolve = defasagem !== "2" && ordemDoMes(resultado.precisa) - 1 <= ordemDoMes(resultado.ultimo);
    mensagem = `A conta precisa do ${nomeDoIndice} até ${mesAno(resultado.precisa)}, que ainda não foi divulgado ou ainda não entrou na calculadora (ela vai até ${mesAno(resultado.ultimo)}). ${doisMesesResolve ? 'Se o contrato usa o último índice divulgado, escolha "dois meses antes" em "Os 12 meses do índice vão até"; ou digite o acumulado em "Outro índice".' : 'Se você já tem o acumulado de outra fonte, digite-o em "Outro índice".'}`;
  } else if (!resultado.ok && resultado.motivo === "antes-da-tabela") {
    mensagem = `A calculadora tem o ${nomeDoIndice} para reajustes a partir de ${mesAno(resultado.primeiro)}. Para antes disso, use a Calculadora do Cidadão do Banco Central.`;
  } else if (!resultado.ok) {
    mensagem = "Confira os valores digitados.";
  }

  const ok = resultado && resultado.ok ? resultado : null;
  // Variação que, arredondada, não muda o aluguel: sem "R$ 0,00 a mais" (auditoria de 22/12/2026)
  const resumo = ok
    ? ok.aumentoEmCentavos === 0
      ? `Com o ${nomeDoIndice} de ${percentual(ok.percentualX100)} em 12 meses, o aluguel fica em ${reais(ok.novoEmCentavos)}.`
      : ok.percentualX100 < 0
      ? `Com o ${nomeDoIndice} de ${percentual(ok.percentualX100)} em 12 meses, o aluguel cairia para ${reais(ok.novoEmCentavos)}, se o contrato permitir a redução.`
      : `Com o ${nomeDoIndice} de ${percentual(ok.percentualX100)} em 12 meses, o novo aluguel é ${reais(ok.novoEmCentavos)}, ${reais(ok.aumentoEmCentavos)} a mais.`
    : mensagem;

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      data-track="artigo:ferramenta-inline"
      className="my-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Calculadora</p>
      <Titulo id={`${id}-titulo`} className="mt-2 font-serif text-2xl leading-snug">
        Calcule o reajuste do seu aluguel
      </Titulo>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Campo
          id={`${id}-valor`}
          rotulo="Aluguel atual (R$)"
          dica="Só o aluguel, sem condomínio e IPTU."
          exemplo="Ex.: 2.000,00"
          valor={valor}
          aoMudar={setValor}
          erro={erros.valor}
        />
        <Escolha
          id={`${id}-indice`}
          rotulo="Índice de reajuste do contrato"
          dica="Está na cláusula de reajuste. O aluguel não pode ser reajustado pela variação do câmbio nem pelo salário mínimo."
          valor={indice}
          opcoes={INDICES}
          aoMudar={setIndice}
        />
        {indice === "outro" ? (
          <Campo
            id={`${id}-informado`}
            rotulo="Variação do índice em 12 meses (%)"
            dica="Como o IVAR ou o IGP-DI. Pegue o acumulado em 12 meses na fonte que divulga o índice; se for negativo, use o sinal de menos."
            exemplo="Ex.: 5,5"
            valor={informado}
            aoMudar={setInformado}
            erro={erros.informado}
            modo="text"
          />
        ) : (
          <>
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-medium">Mês do reajuste (quando o novo valor começa)</legend>
              <div className="mt-1.5 grid gap-3 min-[360px]:grid-cols-2">
                <Escolha
                  id={`${id}-mes`}
                  rotulo="Mês"
                  valor={mes}
                  opcoes={NOMES_DOS_MESES.map((nome, i) => ({ valor: String(i + 1), nome }))}
                  aoMudar={setMes}
                />
                <Escolha
                  id={`${id}-ano`}
                  rotulo="Ano"
                  valor={ano}
                  opcoes={ANOS.map((a) => ({ valor: a, nome: a }))}
                  aoMudar={setAno}
                />
              </div>
            </fieldset>
            <Escolha
              id={`${id}-defasagem`}
              rotulo="Os 12 meses do índice vão até"
              dica="Confira no contrato. Alguns contratos usam o último índice já divulgado, que pode ser de dois meses antes."
              valor={defasagem}
              opcoes={[
                { valor: "1", nome: "o mês anterior" },
                { valor: "2", nome: "dois meses antes" },
              ]}
              aoMudar={setDefasagem}
            />
          </>
        )}
      </div>

      <div className="mt-6">
        {ok ? (
          <div className="space-y-4">
            <dl className="divide-y divide-border rounded-xl border border-border bg-white text-sm sm:text-base">
              {ok.inicio && ok.fim && (
                <Linha nome="Período" valor={`${mesAbreviado(ok.inicio)} a ${mesAbreviado(ok.fim)}`} />
              )}
              <Linha nome={`${indice === "outro" ? "Variação informada" : `${nomeDoIndice} acumulado`} em 12 meses`} valor={percentual(ok.percentualX100)} />
              <Linha nome="Aluguel atual" valor={reais(atual)} />
              <Linha
                nome={ok.aumentoEmCentavos < 0 ? "Redução" : ok.aumentoEmCentavos === 0 ? "Diferença" : "Aumento"}
                valor={reais(Math.abs(ok.aumentoEmCentavos))}
              />
              <Linha nome="Novo aluguel" valor={reais(ok.novoEmCentavos)} destaque />
            </dl>
            {ok.percentualX100 < 0 && (
              <p className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                O índice ficou <strong>negativo</strong>. A lei não trata do caso: vale o contrato. Se
                ele impede a redução, o aluguel continua em <strong>{reais(atual)}</strong>; se não
                diz nada, proprietário e inquilino podem combinar o novo valor, por escrito (Lei do
                Inquilinato, artigo 18).
              </p>
            )}
            {ok.meses.length > 0 && (
              <details className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
                <summary className="cursor-pointer font-medium">Ver a variação de cada mês</summary>
                <table className="mt-3 w-full tabular-nums">
                  <caption className="sr-only">Variação mensal do {nomeDoIndice} no período</caption>
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th scope="col" className="py-2 font-medium text-muted">
                        Mês
                      </th>
                      <th scope="col" className="py-2 text-right font-medium">
                        Variação
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {ok.meses.map((m) => (
                      <tr key={`${m.ano}-${m.mes}`}>
                        <th scope="row" className="py-1.5 text-left font-normal">
                          {mesCurto(m)}
                        </th>
                        <td className="py-1.5 text-right">{percentual(m.variacaoX100)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {indice !== "igpm" && (
                  <p className="mt-2 text-xs leading-5 text-muted">
                    O acumulado sai do número-índice do IBGE, por isso pode diferir em 0,01 ponto da
                    soma composta dos meses arredondados.
                  </p>
                )}
              </details>
            )}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">{mensagem}</p>
        )}
        <p aria-live="polite" className="sr-only">
          {resumo}
        </p>
      </div>

      <p className="mt-4 text-xs leading-5 text-muted">
        Índices oficiais: IGP-M até {mesAno(ULTIMO_IGPM)} (Banco Central), IPCA até{" "}
        {mesAno(ULTIMO_IPCA)} e INPC até {mesAno(ULTIMO_INPC)} (IBGE). O acumulado é aplicado com duas casas, como é
        divulgado, e o novo valor é arredondado ao centavo. O contrato pode prever outro período ou
        outra forma de cálculo. Entenda as regras em{" "}
        <Link href="/artigos/reajuste-do-aluguel" className="text-accent underline underline-offset-2">
          quando e como o aluguel pode ser reajustado
        </Link>
        .
      </p>
    </section>
  );
}
