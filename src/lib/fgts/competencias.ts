// Competências (mês e ano a que o depósito se refere) e prazos de recolhimento do FGTS
import { type Data, diasDoMes } from "../trabalhista/datas.ts";
import { FGTS_2026 as P } from "./parametros.ts";

export type Competencia = { ano: number; mes: number }; // mes de 1 a 12

export const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const ABREVIADOS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function indice(c: Competencia) {
  return c.ano * 12 + (c.mes - 1);
}

export function deIndice(n: number): Competencia {
  return { ano: Math.floor(n / 12), mes: (n % 12) + 1 };
}

export function somarMesesNaCompetencia(c: Competencia, meses: number) {
  return deIndice(indice(c) + meses);
}

// "2026-03" → { ano: 2026, mes: 3 }
export function lerCompetencia(texto: string): Competencia | null {
  const m = /^(\d{4})-(\d{2})$/.exec(texto.trim());
  if (!m) return null;
  const ano = Number(m[1]);
  const mes = Number(m[2]);
  if (mes < 1 || mes > 12 || ano < 1990 || ano > 2100) return null;
  return { ano, mes };
}

export function nomeDaCompetencia(c: Competencia, curto = false) {
  return curto ? `${ABREVIADOS[c.mes - 1]}/${c.ano}` : `${MESES[c.mes - 1]} de ${c.ano}`;
}

export function textoDaCompetencia(c: Competencia) {
  return `${c.ano}-${String(c.mes).padStart(2, "0")}`;
}

// 0 = domingo ... 6 = sábado
function diaDaSemana(d: Data) {
  return new Date(Date.UTC(d.ano, d.mes - 1, d.dia)).getUTCDay();
}

// Feriados nacionais de data fixa (Lei 662/1949; 20/11 desde 2024, Lei 14.759/2023).
// Carnaval, Sexta-feira Santa e feriados estaduais e municipais não entram.
// Domingo de Páscoa (algoritmo gregoriano de Meeus/Jones/Butcher)
function pascoa(ano: number): Data {
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  return { ano, mes, dia: ((h + l - 7 * m + 114) % 31) + 1 };
}

// Feriados nacionais de data fixa e a Sexta-feira da Paixão, feriado bancário que antecipa o
// prazo (FAQ do FGTS Digital, 03.14 e 06.02-PE: a parcela de 20/04/2025 venceu em 17/04/2025;
// auditoria de 25/12/2026). Carnaval e Corpus Christi ficam de fora: sem fonte oficial lida.
function feriadoNacional(d: Data) {
  const fixos = ["1-1", "4-21", "5-1", "9-7", "10-12", "11-2", "11-15", "12-25"];
  if (d.ano >= 2024) fixos.push("11-20");
  if (fixos.includes(`${d.mes}-${d.dia}`)) return true;
  const p = pascoa(d.ano);
  const sexta = new Date(Date.UTC(p.ano, p.mes - 1, p.dia - 2));
  return d.mes === sexta.getUTCMonth() + 1 && d.dia === sexta.getUTCDate();
}

export function diaUtil(d: Data) {
  return ![0, 6].includes(diaDaSemana(d)) && !feriadoNacional(d);
}

export type Vencimento = { data: Data; regra: "dia-20" | "dia-7"; antecipado: boolean };

// Vencimento do depósito mensal da competência. Desde março/2024: dia 20 do mês seguinte,
// antecipado para o dia útil anterior quando cai em fim de semana ou feriado nacional.
// Antes: dia 7 do mês seguinte, como estava na lei.
export function vencimentoDoDeposito(c: Competencia): Vencimento {
  const seguinte = somarMesesNaCompetencia(c, 1);
  if (indice(c) < indice(P.prazoNovoDesde)) {
    return { data: { ano: seguinte.ano, mes: seguinte.mes, dia: P.diaDoPrazoAntigo }, regra: "dia-7", antecipado: false };
  }
  const data = { ano: seguinte.ano, mes: seguinte.mes, dia: P.diaDoPrazoNovo };
  while (!diaUtil(data)) data.dia--;
  return { data, regra: "dia-20", antecipado: data.dia !== P.diaDoPrazoNovo };
}

// Último dia útil do mês (sem fins de semana, feriados nacionais de data fixa e Sexta-feira da Paixão)
export function ultimoDiaUtil(ano: number, mes: number): Data {
  const d = { ano, mes, dia: diasDoMes(ano, mes) };
  while (!diaUtil(d)) d.dia--;
  return d;
}

export function competenciasEntre(inicio: Competencia, fim: Competencia): Competencia[] {
  const lista: Competencia[] = [];
  for (let n = indice(inicio); n <= indice(fim); n++) lista.push(deIndice(n));
  return lista;
}
