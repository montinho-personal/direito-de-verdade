"use client";

import { useId, useState } from "react";
import { Campo, estiloDoCampo } from "@/components/partes-da-calculadora";
import { lerQuantidade, lerReais } from "@/lib/dinheiro";
import { SALARIO_MINIMO_2026, calcularSeguro, type Pedido } from "@/lib/seguro-desemprego";

const real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const PEDIDOS: { valor: Pedido; nome: string; exigencia: string }[] = [
  { valor: 1, nome: "1º pedido", exigencia: "trabalhado pelo menos 12 meses nos últimos 18 meses" },
  { valor: 2, nome: "2º pedido", exigencia: "trabalhado pelo menos 9 meses nos últimos 12 meses" },
  { valor: 3, nome: "3º pedido ou mais", exigencia: "trabalhado em cada um dos 6 meses antes da dispensa" },
];

const MESES_DOS_SALARIOS = ["Último salário", "Penúltimo salário", "Antepenúltimo salário"];

// Seguro-desemprego de 2026: valor da parcela, número de parcelas e total
export function CalculadoraSeguroDesemprego({ nivelDoTitulo = 3 }: { nivelDoTitulo?: 2 | 3 }) {
  const id = useId();
  const Titulo = nivelDoTitulo === 2 ? "h2" : "h3";
  const [salarios, setSalarios] = useState(["", "", ""]);
  const [meses, setMeses] = useState("");
  const [pedido, setPedido] = useState<Pedido>(1);
  const [domestico, setDomestico] = useState(false);

  // Leitura com os mesmos limites das outras calculadoras (auditoria de 28/11/2026):
  // antes, "-2000" virava 2000, "1e5" virava 15 e letras sumiam sem aviso
  const leituras = salarios.map(lerReais);
  // Salário "0" não entra na média: o mês sem salário fica em branco (auditoria de 13/12/2026).
  // No doméstico a parcela é sempre o mínimo: os salários nem aparecem e não travam a conta
  const errosDosSalarios = leituras.map((l) =>
    domestico
      ? undefined
      : l.tipo === "invalido"
        ? l.mensagem
        : l.tipo === "valido" && l.centavos === 0
          ? "O salário precisa ser maior que zero. Deixe em branco o mês sem salário."
          : undefined,
  );
  const maximoDeMeses = domestico ? 24 : 36;
  const leituraDosMeses = meses.trim() === "" ? null : lerQuantidade(meses, maximoDeMeses);
  const erroDosMeses = leituraDosMeses?.tipo === "invalido" ? leituraDosMeses.mensagem : undefined;
  const valores = leituras.map((l) => (l.tipo === "valido" ? l.centavos / 100 : 0));
  const temSalario = valores.some((v) => v > 0);
  const temErro = errosDosSalarios.some(Boolean) || Boolean(erroDosMeses);

  const resultado =
    temErro || leituraDosMeses?.tipo !== "valido" || (!temSalario && !domestico)
      ? null
      : calcularSeguro({
          salarios: valores,
          meses: leituraDosMeses.quantidade,
          pedido,
          domestico,
        });
  const faltando = [
    !temSalario && !domestico ? "pelo menos um salário" : null,
    meses.trim() === "" ? "os meses trabalhados" : null,
  ].filter(Boolean);
  const regra = PEDIDOS.find((item) => item.valor === pedido)!;
  const camposComErro = [
    ...MESES_DOS_SALARIOS.filter((_, indice) => errosDosSalarios[indice]).map((nome) => nome.toLowerCase()),
    ...(erroDosMeses ? ["meses trabalhados"] : []),
  ];
  const listaDeCampos =
    camposComErro.length > 1
      ? `${camposComErro.slice(0, -1).join(", ")} e ${camposComErro.at(-1)}`
      : camposComErro[0];

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      data-track="artigo:ferramenta-inline"
      className="my-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
        Calculadora
      </p>
      <Titulo id={`${id}-titulo`} className="mt-2 font-serif text-2xl leading-snug">
        Calcule o seu seguro-desemprego de 2026
      </Titulo>

      {!domestico && (
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {MESES_DOS_SALARIOS.map((nome, indice) => (
          <Campo
            key={nome}
            id={`${id}-salario-${indice}`}
            rotulo={`${nome} bruto (R$)`}
            exemplo="Ex.: 2.500,00"
            valor={salarios[indice]}
            erro={errosDosSalarios[indice]}
            aoMudar={(texto) =>
              setSalarios((atuais) => atuais.map((valor, i) => (i === indice ? texto : valor)))
            }
          />
        ))}
      </div>
      )}

      <div className={`${domestico ? "mt-6" : "mt-4"} grid gap-4 sm:grid-cols-2`}>
        <label className="block text-sm font-medium">
          Tipo de emprego
          <select
            value={domestico ? "domestico" : "clt"}
            onChange={(evento) => setDomestico(evento.target.value === "domestico")}
            className={estiloDoCampo}
          >
            <option value="clt">Carteira assinada (empresa)</option>
            <option value="domestico">Empregado doméstico</option>
          </select>
        </label>
        {!domestico && (
          <label className="block text-sm font-medium">
            Quantas vezes já pediu o seguro
            <select
              value={pedido}
              onChange={(evento) => setPedido(Number(evento.target.value) as Pedido)}
              className={estiloDoCampo}
            >
              {PEDIDOS.map((item) => (
                <option key={item.valor} value={item.valor}>
                  {item.nome}
                </option>
              ))}
            </select>
          </label>
        )}
        <Campo
          id={`${id}-meses`}
          rotulo={
            domestico
              ? "Meses trabalhados nos últimos 24 meses"
              : "Meses trabalhados com carteira nos últimos 36 meses"
          }
          modo="numeric"
          dica="Só números inteiros. Fração de 15 dias ou mais conta como mês inteiro."
          exemplo="Ex.: 18"
          valor={meses}
          erro={erroDosMeses}
          aoMudar={setMeses}
        />
      </div>

      <div aria-live="polite" className="mt-6">
        {resultado ? (
          resultado.temDireito ? (
            <>
              <dl className="divide-y divide-border rounded-xl border border-border bg-white text-sm sm:text-base">
              {!domestico && (
                <Linha nome="Salário médio dos últimos meses" valor={real.format(resultado.salarioMedio)} />
              )}
              <Linha nome="Valor de cada parcela" valor={real.format(resultado.parcela)} destaque />
              <Linha nome="Número de parcelas" valor={String(resultado.parcelas)} destaque />
              <Linha nome="Total do seguro-desemprego" valor={real.format(resultado.total)} />
            </dl>
              {!domestico && resultado.salarioMedio < SALARIO_MINIMO_2026 && (
                <p className="mt-2 text-sm text-muted">
                  A média ficou abaixo do salário mínimo de 2026 (R$ 1.621): a parcela nunca
                  é menor que o mínimo. Confira se digitou os salários certos.
                </p>
              )}
              </>
          ) : (
            <p className="rounded-xl border border-border bg-white px-4 py-5 text-sm">
              {domestico
                ? "O empregado doméstico precisa de pelo menos 15 meses de trabalho nos últimos 24 meses para ter o seguro-desemprego."
                : `${pedido === 3 ? "A partir do 3º pedido" : `No ${regra.nome}`}, é preciso ter ${regra.exigencia}.`}
            </p>
          )
        ) : (
          <p className="rounded-xl border border-dashed border-border bg-white px-4 py-5 text-sm text-muted">
            {temErro
              ? `Corrija ${camposComErro.length > 1 ? "os campos" : "o campo"} ${listaDeCampos} para ver o resultado.`
              : faltando.length === 2
                ? "Digite os seus últimos salários e os meses trabalhados para ver o valor e as parcelas do seguro-desemprego."
                : `Falta digitar ${faltando[0]}.`}
          </p>
        )}
      </div>

      <p className="mt-4 text-xs leading-5 text-muted">
        Estimativa com a tabela de 2026 do Ministério do Trabalho, para quem foi demitido
        sem justa causa.{" "}
        {domestico
          ? "Para o doméstico, a parcela é sempre de um salário mínimo."
          : `Para ter direito ${pedido === 3 ? "a partir do 3º pedido" : `no ${regra.nome}`}, é preciso ter ${regra.exigencia}.`}{" "}
        O valor exato sai no pedido, pela Carteira de Trabalho Digital.
      </p>
    </section>
  );
}

function Linha({
  nome,
  valor,
  destaque = false,
}: {
  nome: string;
  valor: string;
  destaque?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-4 py-3">
      <dt className={`min-w-0 ${destaque ? "font-semibold" : "text-muted"}`}>{nome}</dt>
      <dd
        className={`min-w-0 text-right tabular-nums [overflow-wrap:anywhere] ${destaque ? "font-semibold" : ""}`}
      >
        {valor}
      </dd>
    </div>
  );
}
