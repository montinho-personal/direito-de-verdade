"use client";

// O que a pessoa digitou na calculadora de rescisão, guardado num só lugar da página
// para o comparador de modalidades e a conferência do TRCT usarem os mesmos dados
// sem pedir tudo de novo. Fica só na memória do navegador: nada é enviado nem salvo.
import { useSyncExternalStore } from "react";
import { lerQuantidade, lerReais } from "@/lib/dinheiro";
import type { Aviso, EntradaDaRescisao, Motivo } from "@/lib/trabalhista/rescisao.ts";

export type Formulario = {
  motivo: Motivo;
  salario: string;
  admissao: string;
  saida: string;
  // Data digitada pela metade ou impossível: o navegador devolve vazio; sem isto, o aviso
  // dizia "Preencha as datas" com o campo marcado em vermelho (auditoria de 11/12/2026)
  admissaoInvalida: boolean;
  saidaInvalida: boolean;
  avisoEmpresa: "indenizado" | "trabalhado";
  avisoPedido: "trabalhado" | "parcial" | "nao-cumprido" | "dispensado";
  diasCumpridos: string;
  feriasVencidas: string; // "0", "1" ou "2"
  fgts: string;
  mediaVariaveis: string;
  adiantamento13: string;
  outrosDescontos: string;
  dependentes: string;
  saldoAtualDoFgts: string;
  saqueAniversario: boolean;
};

const INICIAL: Formulario = {
  motivo: "sem-justa-causa",
  salario: "",
  admissao: "",
  saida: "",
  admissaoInvalida: false,
  saidaInvalida: false,
  avisoEmpresa: "indenizado",
  avisoPedido: "trabalhado",
  diasCumpridos: "",
  feriasVencidas: "0",
  fgts: "",
  mediaVariaveis: "",
  adiantamento13: "",
  outrosDescontos: "",
  dependentes: "",
  saldoAtualDoFgts: "",
  saqueAniversario: false,
};

let atual = INICIAL;
const ouvintes = new Set<() => void>();

export function mudarFormulario(mudanca: Partial<Formulario>) {
  atual = { ...atual, ...mudanca };
  ouvintes.forEach((ouvinte) => ouvinte());
}

// Cada página começa a calculadora do zero, com o motivo dela: o artigo do acordo abre
// em "acordo", o do pedido em "pedido" e a página geral em "sem justa causa". O que a
// pessoa digita vale na página em que está (calculadora, comparador e conferência do
// TRCT usam os mesmos dados), mas não passa para outra página, nem ao navegar sem
// recarregar, nem ao voltar pelo histórico (auditoria de 03/12/2026).
let dono: string | null = null;

export function prepararFormulario(pagina: string, motivo: Motivo) {
  if (typeof window === "undefined" || dono === pagina) return;
  dono = pagina;
  atual = { ...INICIAL, motivo };
  // Avisa quem já leu o formulário antigo (comparador, TRCT) depois desta renderização
  queueMicrotask(() => ouvintes.forEach((ouvinte) => ouvinte()));
}

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  return () => ouvintes.delete(ouvinte);
}

// No servidor (e antes de o JavaScript carregar), o formulário já sai com o motivo da página
const doServidor = new Map<Motivo, Formulario>();
function formularioDoServidor(motivo: Motivo) {
  let f = doServidor.get(motivo);
  if (!f) {
    f = { ...INICIAL, motivo };
    doServidor.set(motivo, f);
  }
  return f;
}

export function useFormulario(motivoInicial: Motivo = "sem-justa-causa") {
  return useSyncExternalStore(
    assinar,
    () => atual,
    () => formularioDoServidor(motivoInicial),
  );
}

export type CampoComErro = keyof Formulario;

// Converte o formulário na entrada do motor. Erros de digitação ficam por campo; os
// erros de regra (datas trocadas, férias demais) vêm do próprio motor.
function hojeNoAparelho() {
  const agora = new Date();
  return `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, "0")}-${String(agora.getDate()).padStart(2, "0")}`;
}

export function lerFormulario(f: Formulario): {
  entrada: EntradaDaRescisao | null;
  erros: Partial<Record<CampoComErro, string>>;
} {
  const erros: Partial<Record<CampoComErro, string>> = {};
  const reaisOuNada = (campo: CampoComErro, texto: string) => {
    const leitura = lerReais(texto);
    if (leitura.tipo === "invalido") erros[campo] = leitura.mensagem;
    return leitura.tipo === "valido" ? leitura.centavos : undefined;
  };
  // Só valida o campo que está na tela; o escondido não pode bloquear o cálculo sem
  // mostrar a mensagem (auditoria de 26/11/2026). O FGTS informado vale mesmo com o
  // campo escondido, para o comparador usar o mesmo valor nos quatro motivos.
  const multa = f.motivo === "sem-justa-causa" || f.motivo === "acordo";
  const semErro = (texto: string) => {
    const leitura = lerReais(texto);
    return leitura.tipo === "valido" ? leitura.centavos : undefined;
  };
  const salario = reaisOuNada("salario", f.salario);
  const fgts = multa ? reaisOuNada("fgts", f.fgts) : semErro(f.fgts);
  const media = reaisOuNada("mediaVariaveis", f.mediaVariaveis);
  const adiantamento = reaisOuNada("adiantamento13", f.adiantamento13);
  const outros = reaisOuNada("outrosDescontos", f.outrosDescontos);
  const saldoAtual =
    f.motivo === "sem-justa-causa" ? reaisOuNada("saldoAtualDoFgts", f.saldoAtualDoFgts) : undefined;
  const dependentes = lerQuantidade(f.dependentes, 20);
  if (dependentes.tipo === "invalido") erros.dependentes = dependentes.mensagem;
  const parcial = f.motivo === "pedido" && f.avisoPedido === "parcial";
  const dias = parcial ? lerQuantidade(f.diasCumpridos, 29) : ({ tipo: "valido", quantidade: 0 } as const);
  // Campo recém-aberto e vazio: sem erro antes de a pessoa digitar; o resultado espera
  const diasVazio = parcial && !f.diasCumpridos.trim();
  if (dias.tipo === "invalido" && !diasVazio) {
    const digitado = f.diasCumpridos.trim();
    erros.diasCumpridos = /^-\d+$/.test(digitado) || /^0+$/.test(digitado)
      ? "Digite os dias que você cumpriu, de 1 a 29."
      : /^\d+$/.test(digitado)
        ? 'Se cumpriu os 30 dias, escolha "Cumpri os 30 dias".'
        : dias.mensagem;
  }
  const dataImpossivel = "Data incompleta ou impossível. Confira dia, mês e ano.";
  if (f.admissaoInvalida && !f.admissao) erros.admissao = dataImpossivel;
  if (f.saidaInvalida && !f.saida) erros.saida = dataImpossivel;
  // Hoje no horário do aparelho, e não em UTC: das 21h à meia-noite em Brasília, o UTC já
  // está no dia seguinte (auditoria de 11/12/2026)
  // (a data só é lida com a admissão preenchida: no pré-render, o campo está vazio)
  if (f.admissao && f.admissao > hojeNoAparelho()) {
    erros.admissao = "A admissão não pode ser numa data futura.";
  }

  const aviso: Aviso | undefined =
    f.motivo === "pedido" ? f.avisoPedido : f.motivo === "justa-causa" ? undefined : f.avisoEmpresa;
  if (!f.salario || !f.admissao || !f.saida || diasVazio || Object.keys(erros).length) {
    return { entrada: null, erros };
  }
  return {
    entrada: {
      motivo: f.motivo,
      salario: salario ?? 0,
      admissao: f.admissao,
      saida: f.saida,
      aviso,
      diasDeAvisoCumpridos: dias.tipo === "valido" ? dias.quantidade : 0,
      feriasVencidas: Number(f.feriasVencidas),
      fgtsParaFinsRescisorios: fgts,
      mediaVariaveis: media,
      adiantamento13: adiantamento,
      outrosDescontos: outros,
      dependentes: dependentes.tipo === "valido" ? dependentes.quantidade : 0,
      saldoAtualDoFgts: f.motivo === "sem-justa-causa" ? saldoAtual : undefined,
      // Vale também nas colunas do comparador quando o motivo de cima é outro (auditoria
      // de 04/12/2026); o motor só usa no acordo e na demissão sem justa causa
      saqueAniversario: f.saqueAniversario,
    },
    erros,
  };
}
