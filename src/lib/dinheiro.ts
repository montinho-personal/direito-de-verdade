// Leitura e exibição de valores em reais para as calculadoras. Os valores circulam
// em centavos inteiros; aqui ficam só a conversão do que a pessoa digita e a
// formatação para a tela.

// Maior valor aceito nos campos (R$ 10 milhões): acima disso é quase certo erro de digitação
export const MAXIMO_EM_CENTAVOS = 1_000_000_000;

export type LeituraDeValor =
  | { tipo: "vazio" }
  | { tipo: "valido"; centavos: number }
  | { tipo: "invalido"; mensagem: string };

// Aceita "2.500,50", "2500,50", "2500.50", "R$ 2.500" e "2500"
export function lerReais(texto: string): LeituraDeValor {
  // Espaço entre números só vale como separador de milhar ("2 500"): "3200 250", ou dois
  // valores colados em linhas, viravam um número só (auditoria de 26/12/2026)
  // "r$" minúsculo também (auditoria de 30/12/2026)
  const semReal = texto.replace(/R\$/gi, "").trim();
  if (/\d\s+\d/.test(semReal) && !/^\d{1,3}(\s\d{3})+([.,]\d*)?$/.test(semReal)) {
    return { tipo: "invalido", mensagem: "Digite um valor só, sem espaço entre os números." };
  }
  // Vírgula ou ponto no fim (a pessoa ainda vai digitar os centavos) e ",5" valem
  let limpo = semReal.replace(/\s/g, "").replace(/[.,]$/, "");
  if (/^[.,]\d/.test(limpo)) limpo = "0" + limpo;
  if (!limpo) return { tipo: "vazio" };
  if (!/^[\d.,]+$/.test(limpo)) {
    return { tipo: "invalido", mensagem: "Use só números, com vírgula para os centavos." };
  }
  // "0.001" não é milhar: virava R$ 1,00 (auditoria de 31/12/2026)
  if (!limpo.includes(",") && /^0+\.\d{3}(\.|$)/.test(limpo)) {
    return { tipo: "invalido", mensagem: "Confira o valor: use vírgula para os centavos (ex.: 0,50)." };
  }
  // "2.500.5": com mais de um ponto e sem vírgula, todos os pontos têm de ser de milhar
  // (virava R$ 2.500,50; auditoria de 01/01/2027)
  if (!limpo.includes(",") && (limpo.match(/\./g) ?? []).length > 1 && !/^\d{1,3}(\.\d{3})+$/.test(limpo)) {
    return { tipo: "invalido", mensagem: "Confira o valor: use ponto para milhar e vírgula para os centavos (ex.: 2.500,50)." };
  }
  const normalizado = limpo.includes(",")
    ? limpo.replace(/\./g, "").replace(",", ".")
    : limpo.replace(/\.(?=\d{3}(\.|$))/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(normalizado)) {
    return { tipo: "invalido", mensagem: "Confira o valor: use até 2 casas depois da vírgula." };
  }
  const [inteiros, decimais = ""] = normalizado.split(".");
  const centavos = Number(inteiros) * 100 + Number(decimais.padEnd(2, "0"));
  if (centavos > MAXIMO_EM_CENTAVOS) {
    return { tipo: "invalido", mensagem: "Valor alto demais. Confira se digitou certo." };
  }
  return { tipo: "valido", centavos };
}

export type LeituraDeQuantidade =
  | { tipo: "valido"; quantidade: number }
  | { tipo: "invalido"; mensagem: string };

// Quantidade inteira (dependentes, por exemplo); vazio vale zero
export function lerQuantidade(texto: string, maximo: number): LeituraDeQuantidade {
  const limpo = texto.trim();
  if (!limpo) return { tipo: "valido", quantidade: 0 };
  if (!/^\d+$/.test(limpo)) return { tipo: "invalido", mensagem: "Use um número inteiro." };
  const quantidade = Number(limpo);
  if (quantidade > maximo) return { tipo: "invalido", mensagem: `O máximo é ${maximo}.` };
  return { tipo: "valido", quantidade };
}

const formatoDeReais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function reais(centavos: number) {
  return formatoDeReais.format(centavos / 100);
}

// 75 → "7,5%"; 1000 → "100%"
export function percentualPorMil(porMil: number) {
  return `${(porMil / 10).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
}
