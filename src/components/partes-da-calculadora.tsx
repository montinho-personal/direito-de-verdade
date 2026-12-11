// Peças de formulário e de resultado usadas pelas calculadoras de imposto de renda,
// salário e rescisão.
import Link from "next/link";
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { PARAMETROS_2026 } from "@/lib/tributos/parametros-2026.ts";

// Abre um <details> quando ele esconde um campo com erro, para a mensagem não ficar
// invisível (auditoria das ferramentas de 26/11/2026)
// Só abre quando o erro aparece: se a pessoa fechar a caixa com o erro dentro, ela fica
// fechada (antes, reabria a cada tecla em outro campo; auditoria de 11/12/2026)
export function useAbrirSeTiverErro(ref: RefObject<HTMLDetailsElement | null>) {
  const tinhaErro = useRef(false);
  useEffect(() => {
    const d = ref.current;
    const temErro = Boolean(d?.querySelector('[aria-invalid="true"]'));
    if (temErro && !tinhaErro.current && d && !d.open) d.open = true;
    tinhaErro.current = temErro;
  });
}

export const estiloDoCampo =
  "mt-1.5 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-base text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 aria-[invalid=true]:border-red-700";

export const estiloDoBotao =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60";

// Campo de texto com rótulo, dica e mensagem de erro ligados ao campo para leitores de tela
export function Campo({
  id,
  rotulo,
  dica,
  erro: erroRecebido,
  valor,
  aoMudar,
  modo = "decimal",
  tipo = "text",
  exemplo,
  aoInvalidarData,
}: {
  id: string;
  rotulo: string;
  dica?: ReactNode;
  erro?: string;
  valor: string;
  aoMudar: (valor: string) => void;
  modo?: "decimal" | "numeric" | "text";
  tipo?: "text" | "date";
  exemplo?: string;
  // Avisa o formulário que a data digitada é impossível (o valor chega vazio): sem isto, o
  // formulário calculava como se o campo estivesse em branco (auditoria de 08/12/2026)
  aoInvalidarData?: (invalida: boolean) => void;
}) {
  // Data digitada pela metade ou impossível: o navegador devolve valor vazio e marca
  // badInput; sem isto, a calculadora seguia como se não houvesse data
  const [dataInvalida, setDataInvalida] = useState(false);
  const verificarData = (evento: { currentTarget: HTMLInputElement }) => {
    if (tipo !== "date") return;
    const invalida = evento.currentTarget.validity.badInput;
    setDataInvalida(invalida);
    aoInvalidarData?.(invalida);
  };
  const erro =
    erroRecebido ?? (dataInvalida && !valor ? "Data incompleta ou impossível. Confira dia, mês e ano." : undefined);
  const descricao = [dica ? `${id}-dica` : null, erro ? `${id}-erro` : null]
    .filter(Boolean)
    .join(" ");
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {rotulo}
      </label>
      <input
        id={id}
        type={tipo}
        inputMode={tipo === "date" ? undefined : modo}
        autoComplete="off"
        placeholder={exemplo}
        value={valor}
        onChange={(evento) => {
          verificarData(evento);
          aoMudar(evento.target.value);
        }}
        onInput={verificarData}
        onBlur={verificarData}
        aria-invalid={erro ? true : undefined}
        aria-describedby={descricao || undefined}
        className={estiloDoCampo}
      />
      {dica && (
        <p id={`${id}-dica`} className="mt-1 text-xs leading-5 text-muted">
          {dica}
        </p>
      )}
      {erro && (
        <p id={`${id}-erro`} className="mt-1 text-sm text-red-700">
          {erro}
        </p>
      )}
    </div>
  );
}

// Lista de opções com rótulo e dica ligados ao campo
export function Escolha<T extends string>({
  id,
  rotulo,
  dica,
  valor,
  opcoes,
  aoMudar,
  invalido = false,
}: {
  id: string;
  rotulo: string;
  dica?: ReactNode;
  valor: T;
  opcoes: { valor: T; nome: string }[];
  aoMudar: (valor: T) => void;
  // Quando a dica é uma mensagem de erro
  invalido?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {rotulo}
      </label>
      <select
        id={id}
        value={valor}
        onChange={(evento) => aoMudar(evento.target.value as T)}
        aria-describedby={dica ? `${id}-dica` : undefined}
        aria-invalid={invalido || undefined}
        className={estiloDoCampo}
      >
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.nome}
          </option>
        ))}
      </select>
      {dica && (
        <p id={`${id}-dica`} className="mt-1 text-xs leading-5 text-muted">
          {dica}
        </p>
      )}
    </div>
  );
}

export function Linha({
  nome,
  valor,
  destaque = false,
}: {
  nome: ReactNode;
  valor: string;
  destaque?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-4 py-3">
      <dt className={`min-w-0 [overflow-wrap:anywhere] ${destaque ? "font-semibold" : "text-muted"}`}>{nome}</dt>
      <dd
        className={`shrink-0 whitespace-nowrap text-right tabular-nums ${destaque ? "font-semibold" : ""}`}
      >
        {valor}
      </dd>
    </div>
  );
}

const dataDaRevisao = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${PARAMETROS_2026.revisadoEm}T00:00:00Z`));

// Rodapé das calculadoras de IR: ano das regras, data da revisão e o aviso de estimativa
export function NotaDaEstimativa({ children }: { children?: ReactNode }) {
  return (
    <div className="mt-4 space-y-2 text-xs leading-5 text-muted">
      {children}
      <p>
        Esta ferramenta apresenta uma estimativa baseada nas informações fornecidas e nas
        regras tributárias aplicáveis. O resultado pode variar conforme outras verbas,
        deduções e situações específicas. A simulação não substitui a análise
        individualizada de um profissional habilitado.
      </p>
      <p>
        Regras de {PARAMETROS_2026.ano} (INSS e imposto de renda), revisadas em{" "}
        {dataDaRevisao}.{" "}
        <Link
          href="/calculadoras/imposto-de-renda#como-calculamos"
          className="text-accent underline underline-offset-2"
        >
          Como calculamos
        </Link>
      </p>
    </div>
  );
}

// Copiar, enviar pelo WhatsApp ou imprimir. Nada sai da página sem um clique.
export function Compartilhar({
  texto,
  aoCompartilhar,
}: {
  texto: string;
  // Avisa qual botão foi usado (para o Analytics), sem o texto
  aoCompartilhar?: (canal: "copiar" | "whatsapp" | "imprimir") => void;
}) {
  const [aviso, setAviso] = useState("");
  // "Resumo copiado" some quando o resumo muda (auditoria de 27/11/2026)
  const [textoCopiado, setTextoCopiado] = useState("");
  const avisoAtual = textoCopiado === texto ? aviso : "";

  async function copiar() {
    aoCompartilhar?.("copiar");
    try {
      await navigator.clipboard.writeText(texto);
      setAviso("Resumo copiado.");
      setTextoCopiado(texto);
    } catch {
      setAviso("Não deu para copiar automaticamente. Selecione o resumo e copie.");
      setTextoCopiado(texto);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2 print:hidden">
        <button type="button" onClick={copiar} className={estiloDoBotao}>
          Copiar resumo
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(texto)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => aoCompartilhar?.("whatsapp")}
          className={estiloDoBotao}
        >
          Enviar pelo WhatsApp
        </a>
        <button type="button" onClick={() => {
            aoCompartilhar?.("imprimir");
            window.print();
          }} className={estiloDoBotao}>
          Imprimir ou salvar em PDF
        </button>
      </div>
      <p aria-live="polite" className="mt-2 text-sm text-muted">
        {avisoAtual}
      </p>
    </div>
  );
}
