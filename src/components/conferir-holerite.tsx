"use client";

import { useId, useState } from "react";
import { Campo, NotaDaEstimativa } from "@/components/partes-da-calculadora";
import { lerQuantidade, lerReais, reais } from "@/lib/dinheiro";
import { calcularSalario } from "@/lib/tributos/calculo.ts";

// Diferença de até 1 centavo é arredondamento do sistema da folha
const TOLERANCIA = 1;

// Conferência preliminar do INSS e do IR do holerite com a estimativa de 2026.
// Nunca conclui que a empresa errou: só mostra onde os números diferem e por quê
// isso costuma acontecer.
export function ConferirHolerite({ nivelDoTitulo = 3 }: { nivelDoTitulo?: 2 | 3 }) {
  const id = useId();
  const Titulo = nivelDoTitulo === 2 ? "h2" : "h3";
  const [bruto, setBruto] = useState("");
  const [dependentes, setDependentes] = useState("");
  const [pensao, setPensao] = useState("");
  const [inss, setInss] = useState("");
  const [ir, setIr] = useState("");

  const leituras = {
    bruto: lerReais(bruto),
    pensao: lerReais(pensao),
    inss: lerReais(inss),
    ir: lerReais(ir),
  };
  const leituraDosDependentes = lerQuantidade(dependentes, 20);
  const centavosDe = (campo: keyof typeof leituras) => {
    const leitura = leituras[campo];
    return leitura.tipo === "valido" ? leitura.centavos : 0;
  };
  const erros: Record<keyof typeof leituras, string | undefined> = {
    bruto:
      leituras.bruto.tipo === "invalido"
        ? leituras.bruto.mensagem
        : leituras.bruto.tipo === "valido" && leituras.bruto.centavos === 0
          ? "O total de vencimentos precisa ser maior que zero."
          : undefined,
    // Desconto maior que o salário não é de um holerite comum (auditoria de 18/12/2026)
    inss:
      leituras.inss.tipo === "invalido"
        ? leituras.inss.mensagem
        : centavosDe("bruto") > 0 && centavosDe("inss") > centavosDe("bruto")
          ? "O INSS não pode ser maior que o total de vencimentos. Confira o valor."
          : undefined,
    ir:
      leituras.ir.tipo === "invalido"
        ? leituras.ir.mensagem
        : centavosDe("bruto") > 0 && centavosDe("ir") > centavosDe("bruto")
          ? "O imposto de renda não pode ser maior que o total de vencimentos. Confira o valor."
          : undefined,
    pensao:
      leituras.pensao.tipo === "invalido"
        ? leituras.pensao.mensagem
        : centavosDe("bruto") > 0 && centavosDe("pensao") > centavosDe("bruto")
          ? "A pensão não pode ser maior que o total de vencimentos. Confira o valor."
          : undefined,
  };
  // A soma dos descontos também não passa dos vencimentos: cada um sozinho cabia, e a ferramenta
  // dizia que "batem" com pensão de 6.000 num holerite de 6.000 (auditoria de 30/12/2026)
  const somaDosDescontos = centavosDe("inss") + centavosDe("ir") + centavosDe("pensao");
  if (
    centavosDe("bruto") > 0 &&
    somaDosDescontos > centavosDe("bruto") &&
    !erros.inss && !erros.ir && !erros.pensao
  ) {
    const campo = centavosDe("pensao") > 0 ? "pensao" : "ir";
    erros[campo] = "INSS, imposto de renda e pensão somados passam do total de vencimentos. Confira os valores.";
  }
  const erro = (campo: keyof typeof leituras) => erros[campo];
  const erroDosDependentes =
    leituraDosDependentes.tipo === "invalido" ? leituraDosDependentes.mensagem : undefined;
  const comErro = Object.values(erros).filter(Boolean).length + (erroDosDependentes ? 1 : 0);

  const pronto =
    comErro === 0 &&
    leituras.bruto.tipo === "valido" &&
    leituras.inss.tipo === "valido" &&
    leituraDosDependentes.tipo === "valido";

  const estimativa =
    pronto && leituras.bruto.tipo === "valido" && leituraDosDependentes.tipo === "valido"
      ? calcularSalario({
          salario: leituras.bruto.centavos,
          dependentes: leituraDosDependentes.quantidade,
          pensaoAlimenticia: leituras.pensao.tipo === "valido" ? leituras.pensao.centavos : 0,
        })
      : null;

  const linhas = estimativa
    ? [
        {
          nome: "INSS",
          informado: leituras.inss.tipo === "valido" ? leituras.inss.centavos : 0,
          estimado: estimativa.inss.total,
        },
        {
          nome: "Imposto de renda",
          informado: leituras.ir.tipo === "valido" ? leituras.ir.centavos : 0,
          estimado: estimativa.irrfRetido,
        },
      ]
    : [];
  const temDiferenca = linhas.some((linha) => Math.abs(linha.informado - linha.estimado) > TOLERANCIA);
  const descreverLinha = (linha: { nome: string; informado: number; estimado: number }) => {
    const diferenca = linha.informado - linha.estimado;
    return Math.abs(diferenca) <= TOLERANCIA
      ? `${linha.nome}: confere`
      : `${linha.nome}: ${diferenca > 0 ? "holerite maior" : "holerite menor"} em ${reais(Math.abs(diferenca))}`;
  };
  const textoSemResultado =
    comErro > 0
      ? comErro === 1
        ? "Corrija o campo marcado com erro para comparar."
        : `Corrija os ${comErro} campos marcados com erro para comparar.`
      : leituras.bruto.tipo === "valido"
        ? "Digite o INSS do holerite para comparar."
        : leituras.inss.tipo === "valido"
          ? "Digite o total de vencimentos do holerite para comparar."
          : "Digite o total de vencimentos e o INSS do holerite para comparar.";

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      data-track="artigo:ferramenta-inline"
      className="my-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Conferência</p>
      <Titulo id={`${id}-titulo`} className="mt-2 font-serif text-2xl leading-snug">
        Compare com o seu holerite
      </Titulo>
      <p className="mt-2 text-sm leading-6 text-muted">
        Copie os valores do holerite de um mês comum, sem férias nem 13º.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Campo
          id={`${id}-bruto`}
          rotulo="Total de vencimentos do mês (R$)"
          exemplo="Ex.: 6.000,00"
          valor={bruto}
          aoMudar={setBruto}
          erro={erro("bruto")}
          dica="Salário com horas extras, adicionais e comissões, antes dos descontos. Deixe de fora reembolsos e outras verbas sem desconto de INSS."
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
        <Campo
          id={`${id}-inss`}
          rotulo="INSS descontado no holerite (R$)"
          exemplo="Ex.: 641,51"
          valor={inss}
          aoMudar={setInss}
          erro={erro("inss")}
        />
        <Campo
          id={`${id}-ir`}
          rotulo="IR descontado no holerite (R$)"
          exemplo="0,00 se não houve"
          valor={ir}
          aoMudar={setIr}
          erro={erro("ir")}
          dica="Pode aparecer como IRRF ou IR fonte. Deixe vazio se não houve desconto."
        />
        <Campo
          id={`${id}-pensao`}
          rotulo="Pensão alimentícia descontada (decisão judicial, acordo homologado ou escritura pública) (R$)"
          exemplo="Opcional"
          valor={pensao}
          aoMudar={setPensao}
          erro={erro("pensao")}
        />
      </div>

      <div className="mt-6">
        {estimativa ? (
          <div className="space-y-4">
            <div
              tabIndex={0}
              role="region"
              aria-label="Tabela de descontos; role para o lado no celular"
              className="overflow-x-auto rounded-xl border border-border bg-white focus-visible:outline-2 focus-visible:outline-gold"
            >
              <table className="w-full min-w-[22rem] text-sm sm:text-base">
                <caption className="sr-only">Descontos do holerite comparados com a estimativa</caption>
                <thead>
                  <tr className="border-b border-border text-left">
                    <th scope="col" className="sticky left-0 bg-white px-4 py-3 font-medium text-muted">
                      Desconto
                    </th>
                    <th scope="col" className="px-2 py-3 text-right font-medium">
                      Holerite
                    </th>
                    <th scope="col" className="px-2 py-3 text-right font-medium">
                      Estimativa
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-medium">
                      Diferença
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border tabular-nums">
                  {linhas.map((linha) => {
                    const diferenca = linha.informado - linha.estimado;
                    const confere = Math.abs(diferenca) <= TOLERANCIA;
                    return (
                      <tr key={linha.nome}>
                        <th scope="row" className="sticky left-0 bg-white px-4 py-3 text-left font-normal text-muted">
                          {linha.nome}
                        </th>
                        <td className="whitespace-nowrap px-2 py-3 text-right">{reais(linha.informado)}</td>
                        <td className="whitespace-nowrap px-2 py-3 text-right">{reais(linha.estimado)}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          {confere ? "Confere" : `${diferenca > 0 ? "+" : "−"} ${reais(Math.abs(diferenca))}`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted sm:hidden" aria-hidden="true">
              Arraste a tabela para o lado para ver a coluna Diferença.
            </p>
            <p className="text-xs leading-5 text-muted">
              Diferença = holerite − estimativa: &quot;+&quot; quer dizer que o holerite desconta mais que a conta.
            </p>
            {temDiferenca ? (
              <div className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                <p className="font-medium">
                  Os valores são diferentes. Isso não quer dizer que a empresa errou: é uma
                  conferência preliminar. As causas mais comuns são:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                  <li>
                    verbas que não entram no INSS ou no IR, ou que entram e não foram somadas
                    aqui (horas extras, adicionais, comissões);
                  </li>
                  <li>faltas e atrasos descontados, que diminuem a base do INSS e do IR;</li>
                  <li>
                    dependentes, pensão ou previdência complementar diferentes dos informados
                    à empresa;
                  </li>
                  <li>férias ou 13º no mesmo mês, que têm cálculo próprio;</li>
                  <li>holerite de outro ano, com tabelas diferentes das de 2026;</li>
                  <li>trabalho em mais de uma empresa, que divide o INSS até o teto;</li>
                  <li>acertos de meses anteriores lançados neste holerite;</li>
                  <li>
                    imposto de até R$ 10,00 no mês, que a lei dispensa de reter (Lei 9.430/1996,
                    art. 67): o holerite mostra zero;
                  </li>
                  <li>diferença de poucos centavos, que costuma ser arredondamento do sistema da folha.</li>
                </ul>
                <p className="mt-2">
                  Se a dúvida continuar, peça ao RH a memória de cálculo do desconto. O
                  sindicato da categoria, um contador ou um advogado podem ajudar a conferir.
                </p>
              </div>
            ) : (
              <p className="rounded-xl border border-border bg-white px-4 py-4 text-sm leading-6">
                Os descontos de INSS e imposto de renda batem com a estimativa de 2026 para
                esse salário.
              </p>
            )}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
            {textoSemResultado}
          </p>
        )}
        <p aria-live="polite" className="sr-only">
          {estimativa
            ? `${temDiferenca ? "Há diferença entre o holerite e a estimativa." : "Os descontos conferem com a estimativa."} ${linhas.map(descreverLinha).join("; ")}.`
            : comErro > 0
              ? textoSemResultado
              : ""}
        </p>
      </div>

      <NotaDaEstimativa />
    </section>
  );
}
