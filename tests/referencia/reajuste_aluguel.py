"""Referência da calculadora de reajuste de aluguel, escrita à parte do motor (TypeScript).

- IPCA e INPC: o acumulado em 12 meses é o que o IBGE divulga (Sidra, tabelas 1737,
  variável 2265, e 1736, variável 2292), baixado em 06/12/2026. Não é recalculado aqui.
- IGP-M: a FGV não está acessível daqui; o acumulado é o produto das variações mensais da
  série 189 do Banco Central (SGS), com Decimal, arredondado a 2 casas (meio para cima).
- Novo aluguel: aluguel × (1 + acumulado com 2 casas), arredondado ao centavo (meio para cima).

Gera tests/referencia/reajuste_aluguel.json a partir dos arquivos baixados das fontes:
    python3 tests/referencia/reajuste_aluguel.py <sgs189.json> <ipca-sidra.json> <inpc-sidra.json>
"""
import json
import sys
from decimal import Decimal as D, ROUND_HALF_UP
from pathlib import Path

sgs, ipca, inpc = (json.loads(Path(p).read_text()) for p in sys.argv[1:4])


def chave(ano, mes):
    return f"{ano}{mes:02d}"


igpm_mensal = [(int(r["data"][6:]), int(r["data"][3:5]), D(r["valor"])) for r in sgs]
acumulado = {"igpm": {}, "ipca": {}, "inpc": {}}
for i in range(11, len(igpm_mensal)):
    fator = D(1)
    for _, _, v in igpm_mensal[i - 11 : i + 1]:
        fator *= 1 + v / 100
    ano, mes, _ = igpm_mensal[i]
    acumulado["igpm"][chave(ano, mes)] = str(((fator - 1) * 100).quantize(D("0.01"), ROUND_HALF_UP))
for nome, dados in (("ipca", ipca), ("inpc", inpc)):
    for r in dados[1:]:
        if "acumulada em 12 meses" in r["D2N"]:
            acumulado[nome][r["D3C"]] = str(D(r["V"]))


def novo(valor_centavos, percentual):
    aumento = (D(valor_centavos) * D(percentual) / 100).quantize(D(1), ROUND_HALF_UP)
    return int(D(valor_centavos) + aumento)


casos = []
for indice, valor, ano, mes, defasagem in [
    ("igpm", 200_000, 2026, 12, 1),
    ("igpm", 200_000, 2026, 3, 1),
    ("igpm", 345_678, 2026, 11, 2),
    ("ipca", 185_000, 2026, 11, 1),
    ("ipca", 185_000, 2026, 12, 2),
    ("ipca", 99_999, 2021, 1, 1),
    ("inpc", 300_000, 2026, 11, 1),
    ("inpc", 1_250_050, 2022, 7, 2),
]:
    ordem = ano * 12 + mes - 1 - defasagem
    fim = (ordem // 12, ordem % 12 + 1)
    p = acumulado[indice][chave(*fim)]
    casos.append(
        {
            "indice": indice,
            "valor": valor,
            "mes": {"ano": ano, "mes": mes},
            "defasagem": defasagem,
            "fim": {"ano": fim[0], "mes": fim[1]},
            "percentual": p,
            "novo": novo(valor, p),
        }
    )

saida = Path(__file__).parent / "reajuste_aluguel.json"
saida.write_text(json.dumps({"acumulado": acumulado, "casos": casos}, ensure_ascii=False, indent=1) + "\n")
print(len(casos), "casos;", {k: len(v) for k, v in acumulado.items()}, "meses em", saida)
