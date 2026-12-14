// Valor do auxílio-doença (auxílio por incapacidade temporária) do INSS. Recebe e devolve
// centavos inteiros; as telas convertem reais ↔ centavos na borda.
//
// Regras (conferidas em 18/11/2026):
// - salário de benefício = média de 100% dos salários de contribuição desde julho de 1994,
//   corrigidos (EC 103/2019, artigo 26), entre o salário mínimo e o teto do INSS
//   (Lei 8.213/1991, artigo 29, § 2º);
// - renda = 91% do salário de benefício (artigo 61);
// - não pode passar da média dos 12 últimos salários de contribuição (artigo 29, § 10);
// - não pode ser menor que o salário mínimo (artigo 33);
// - a média dos 12 últimos é a dos salários existentes, se forem menos de 12 (artigo 29, § 10),
//   e não passa do teto, que limita o salário de contribuição.
// Salário mínimo e teto de 2026 vêm de src/lib/tributos/parametros-2026.ts.
import { PARAMETROS_2026, type ParametrosTributarios } from "../tributos/parametros-2026.ts";

export type AvisoDoAuxilio = "minimo" | "piso" | "piso-pelo-limite" | "limite-12" | "teto" | "teto-12";

export type ResultadoDoAuxilio = {
  salarioDeBeneficio: number;
  noventaEUmPorCento: number;
  // Média dos 12 últimos, quando informada
  limiteDos12: number | null;
  valor: number;
  avisos: AvisoDoAuxilio[];
};

export function tetoDoInss(parametros: ParametrosTributarios = PARAMETROS_2026) {
  return parametros.inss[parametros.inss.length - 1].ate;
}

// 91% arredondado ao centavo mais próximo (meio centavo para cima)
export function noventaEUm(centavos: number) {
  return Math.floor((centavos * 91 * 2 + 100) / 200);
}

export function calcularAuxilioDoenca(
  entrada: { mediaGeral: number; mediaDos12?: number | null },
  parametros: ParametrosTributarios = PARAMETROS_2026,
): ResultadoDoAuxilio {
  const minimo = parametros.salarioMinimo;
  const teto = tetoDoInss(parametros);
  const avisos: AvisoDoAuxilio[] = [];

  let salarioDeBeneficio = entrada.mediaGeral;
  if (salarioDeBeneficio > teto) {
    salarioDeBeneficio = teto;
    avisos.push("teto");
  }
  if (salarioDeBeneficio < minimo) {
    salarioDeBeneficio = minimo;
    avisos.push("minimo");
  }

  const noventaEUmPorCento = noventaEUm(salarioDeBeneficio);
  let valor = noventaEUmPorCento;

  // O salário de contribuição não passa do teto, então a média dos 12 também não
  const limiteDos12 =
    entrada.mediaDos12 === undefined || entrada.mediaDos12 === null
      ? null
      : Math.min(entrada.mediaDos12, teto);
  if (limiteDos12 !== null && entrada.mediaDos12! > teto) avisos.push("teto-12");
  let limitado = false;
  if (limiteDos12 !== null && limiteDos12 < valor) {
    valor = limiteDos12;
    limitado = true;
    avisos.push("limite-12");
  }
  if (valor < minimo) {
    valor = minimo;
    // Quando o piso substitui o limite, o aviso do limite contradiria o valor final
    if (limitado) avisos.splice(avisos.indexOf("limite-12"), 1);
    avisos.push(limitado ? "piso-pelo-limite" : "piso");
  }
  return { salarioDeBeneficio, noventaEUmPorCento, limiteDos12, valor, avisos };
}
