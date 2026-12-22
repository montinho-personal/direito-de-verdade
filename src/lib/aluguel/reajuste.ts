// Reajuste anual do aluguel pelo índice do contrato.
//
// Regras (textos da Câmara conferidos em 29/10/2026, no artigo do reajuste):
// - reajuste só a cada 12 meses; cláusula com prazo menor é nula (Lei 10.192/2001, art. 2º, § 1º);
// - o índice é o do contrato; proibido câmbio e salário mínimo (Lei 8.245/1991, art. 17);
// - a lei não trata do índice negativo: vale o que o contrato disser.
//
// Convenções desta calculadora (explicadas na página):
// - período: os 12 meses que terminam no mês anterior ao reajuste (ou dois meses antes,
//   quando o contrato usa o último índice já divulgado);
// - IPCA e INPC: acumulado pelo número-índice do IBGE (bate com o que o IBGE divulga);
//   IGP-M: produto das variações mensais do Banco Central (SGS 189);
// - o acumulado é arredondado a 2 casas, como é divulgado, e aplicado ao aluguel;
//   o novo valor é arredondado ao centavo (meio centavo para longe do zero).
import { IGPM_VARIACAO_X100, PRIMEIRO_MES_DO_IGPM } from "./igpm.ts";
import { INPC_NUMERO_INDICE_X100, PRIMEIRO_MES_DO_INPC } from "./inpc.ts";
import { IPCA_NUMERO_INDICE_X100, PRIMEIRO_MES_DO_IPCA } from "../cobranca-indevida/ipca.ts";

export type IndiceDoReajuste = "igpm" | "ipca" | "inpc" | "outro";

export type Mes = { ano: number; mes: number };

export type PedidoDeReajuste = {
  valorEmCentavos: number;
  indice: IndiceDoReajuste;
  // Mês em que o aluguel reajustado começa a valer
  mesDoReajuste: Mes;
  // Último mês do índice: 1 = mês anterior ao reajuste; 2 = dois meses antes
  defasagem: 1 | 2;
  // Só no índice "outro": variação em 12 meses, em centésimos de ponto (5,5% = 550)
  percentualInformadoX100?: number;
};

export type MesDoIndice = Mes & { variacaoX100: number };

export type ResultadoDoReajuste =
  | {
      ok: true;
      // Período do índice (vazio no índice "outro")
      inicio: Mes | null;
      fim: Mes | null;
      // Acumulado em 12 meses, em centésimos de ponto: 6,26% = 626
      percentualX100: number;
      aumentoEmCentavos: number;
      novoEmCentavos: number;
      meses: MesDoIndice[];
    }
  // falta: o primeiro mês sem índice; precisa: o último mês que a conta usa
  | { ok: false; motivo: "ainda-nao-divulgado"; falta: Mes; precisa: Mes; ultimo: Mes }
  | { ok: false; motivo: "antes-da-tabela"; primeiro: Mes }
  | { ok: false; motivo: "valor-invalido" };

export const NOMES_DOS_INDICES: Record<Exclude<IndiceDoReajuste, "outro">, string> = {
  igpm: "IGP-M",
  ipca: "IPCA",
  inpc: "INPC",
};

const ordem = (m: Mes) => m.ano * 12 + m.mes - 1;
const deOrdem = (o: number): Mes => ({ ano: Math.floor(o / 12), mes: (o % 12) + 1 });

// Divisão inteira com arredondamento de meio para longe do zero
function dividir(numerador: bigint, denominador: bigint): bigint {
  const negativo = numerador < BigInt(0) !== denominador < BigInt(0);
  const n = numerador < BigInt(0) ? -numerador : numerador;
  const d = denominador < BigInt(0) ? -denominador : denominador;
  const q = (BigInt(2) * n + d) / (BigInt(2) * d);
  return negativo ? -q : q;
}

type Tabela = { primeiro: Mes; ultimo: Mes; primeiroComVariacao: Mes };

export function tabelaDoIndice(indice: Exclude<IndiceDoReajuste, "outro">): Tabela {
  if (indice === "igpm") {
    return {
      primeiro: PRIMEIRO_MES_DO_IGPM,
      ultimo: deOrdem(ordem(PRIMEIRO_MES_DO_IGPM) + IGPM_VARIACAO_X100.length - 1),
      primeiroComVariacao: PRIMEIRO_MES_DO_IGPM,
    };
  }
  const primeiro = indice === "ipca" ? PRIMEIRO_MES_DO_IPCA : PRIMEIRO_MES_DO_INPC;
  const tamanho = (indice === "ipca" ? IPCA_NUMERO_INDICE_X100 : INPC_NUMERO_INDICE_X100).length;
  return {
    primeiro,
    ultimo: deOrdem(ordem(primeiro) + tamanho - 1),
    // O número-índice do 1º mês só serve de base: a 1ª variação é a do mês seguinte
    primeiroComVariacao: deOrdem(ordem(primeiro) + 1),
  };
}

// Último mês de índice divulgado nesta versão do site
export function ultimoMesDivulgado(indice: Exclude<IndiceDoReajuste, "outro">): Mes {
  return tabelaDoIndice(indice).ultimo;
}

function numeroIndice(indice: "ipca" | "inpc", mes: Mes): bigint {
  const primeiro = indice === "ipca" ? PRIMEIRO_MES_DO_IPCA : PRIMEIRO_MES_DO_INPC;
  const tabela = indice === "ipca" ? IPCA_NUMERO_INDICE_X100 : INPC_NUMERO_INDICE_X100;
  return BigInt(tabela[ordem(mes) - ordem(primeiro)]);
}

function variacaoDoMesX100(indice: Exclude<IndiceDoReajuste, "outro">, mes: Mes): number {
  if (indice === "igpm") return IGPM_VARIACAO_X100[ordem(mes) - ordem(PRIMEIRO_MES_DO_IGPM)];
  const atual = numeroIndice(indice, mes);
  const anterior = numeroIndice(indice, deOrdem(ordem(mes) - 1));
  return Number(dividir((atual - anterior) * BigInt(10_000), anterior));
}

// "Outro índice": "6,26" → 626; "-1,5" → -150. Vazio, ou só o sinal de menos (no meio da
// digitação), = null sem erro; texto inválido = NaN
export function lerPercentualInformado(texto: string): number | null {
  const limpo = texto.replace("%", "").replace(/\s/g, "").replace("−", "-").replace(",", ".");
  if (!limpo || limpo === "-") return null;
  if (!/^-?\d{1,3}(\.\d{1,2})?$/.test(limpo)) return Number.NaN;
  return Math.round(Number(limpo) * 100);
}

// Variação em 12 meses aceita no "Outro índice": de −50% a 100%, inclusive
export function percentualInformadoValido(x100: number) {
  return !Number.isNaN(x100) && x100 >= -5000 && x100 <= 10_000;
}

export function aplicarPercentual(valorEmCentavos: number, percentualX100: number) {
  const aumentoEmCentavos = Number(dividir(BigInt(valorEmCentavos) * BigInt(percentualX100), BigInt(10_000)));
  return { aumentoEmCentavos, novoEmCentavos: valorEmCentavos + aumentoEmCentavos };
}

export function calcularReajuste(pedido: PedidoDeReajuste): ResultadoDoReajuste {
  if (!Number.isInteger(pedido.valorEmCentavos) || pedido.valorEmCentavos <= 0) {
    return { ok: false, motivo: "valor-invalido" };
  }

  if (pedido.indice === "outro") {
    const p = pedido.percentualInformadoX100;
    if (p === undefined || !Number.isInteger(p) || p <= -10_000) return { ok: false, motivo: "valor-invalido" };
    return { ok: true, inicio: null, fim: null, percentualX100: p, meses: [], ...aplicarPercentual(pedido.valorEmCentavos, p) };
  }

  const indice = pedido.indice;
  const tabela = tabelaDoIndice(indice);
  const fim = deOrdem(ordem(pedido.mesDoReajuste) - pedido.defasagem);
  const inicio = deOrdem(ordem(fim) - 11);
  if (ordem(inicio) < ordem(tabela.primeiroComVariacao)) {
    return { ok: false, motivo: "antes-da-tabela", primeiro: deOrdem(ordem(tabela.primeiroComVariacao) + 11 + pedido.defasagem) };
  }
  if (ordem(fim) > ordem(tabela.ultimo)) {
    return { ok: false, motivo: "ainda-nao-divulgado", falta: deOrdem(ordem(tabela.ultimo) + 1), precisa: fim, ultimo: tabela.ultimo };
  }

  const meses: MesDoIndice[] = [];
  for (let o = ordem(inicio); o <= ordem(fim); o++) {
    const mes = deOrdem(o);
    meses.push({ ...mes, variacaoX100: variacaoDoMesX100(indice, mes) });
  }

  let percentualX100: number;
  if (indice === "igpm") {
    // Produto exato das 12 variações (cada fator em décimos de milésimo: 1,24% = 10124)
    let produto = BigInt(1);
    let escala = BigInt(1);
    for (const m of meses) {
      produto *= BigInt(10_000) + BigInt(m.variacaoX100);
      escala *= BigInt(10_000);
    }
    percentualX100 = Number(dividir((produto - escala) * BigInt(10_000), escala));
  } else {
    const base = numeroIndice(indice, deOrdem(ordem(inicio) - 1));
    percentualX100 = Number(dividir((numeroIndice(indice, fim) - base) * BigInt(10_000), base));
  }

  return { ok: true, inicio, fim, percentualX100, meses, ...aplicarPercentual(pedido.valorEmCentavos, percentualX100) };
}
