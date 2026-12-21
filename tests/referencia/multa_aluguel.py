"""Conta de referência da multa proporcional do aluguel (Lei 8.245/1991, art. 4º), escrita
à parte do motor (TypeScript): multa × tempo que falta ÷ prazo total, com o tempo em meses
e fração de mês (dias que sobram ÷ dias daquele mês do contrato). Mês sem o mesmo dia:
o prazo vence no dia seguinte, 31/01 + 1 mês = 01/03 (Código Civil, art. 132, § 3º: "no dia
de igual número do de início, ou no imediato, se faltar exata correspondência"; desde a
auditoria de 21/12/2026; antes, 28/02).

Gera tests/referencia/multa_aluguel.json:
    python3 tests/referencia/multa_aluguel.py
"""
import calendar
import json
from datetime import date, timedelta
from decimal import Decimal as D, ROUND_HALF_UP
from fractions import Fraction
from pathlib import Path


def mais_meses(d, n):
    t = d.year * 12 + d.month - 1 + n
    a, m = divmod(t, 12)
    ultimo = calendar.monthrange(a, m + 1)[1]
    if d.day <= ultimo:
        return date(a, m + 1, d.day)
    return date(a, m + 1, ultimo) + timedelta(days=1)


def periodo(a, b):
    if b <= a:
        return 0, 0, 30, Fraction(0)
    k = 0
    while mais_meses(a, k + 1) <= b:
        k += 1
    base, prox = mais_meses(a, k), mais_meses(a, k + 1)
    dias, dm = (b - base).days, (prox - base).days
    return k, dias, dm, k + Fraction(dias, dm)


def restante(i, t, dv):
    """Tempo que falta nas datas mensais do contrato: prazo - cumprido (auditoria de 21/12/2026)."""
    if dv >= t:
        return 0, 0, 30, Fraction(0)
    pm, pd, pdm, pf = periodo(i, t)
    fm, fd, fdm, ff = periodo(i, dv)
    fr = pf - ff
    if fm == pm:
        return 0, pd - fd, pdm, fr
    if fd == 0:
        return pm - fm, pd, pdm, fr
    resto = (mais_meses(i, fm + 1) - dv).days
    return pm - fm - 1, resto + pd, fdm, fr


def rd(fr):
    return int(D(fr.numerator) / D(fr.denominator).quantize(D("1"), ROUND_HALF_UP) if False else (D(fr.numerator) / D(fr.denominator)).quantize(D("1"), ROUND_HALF_UP))


CASOS = [
    ("exemplo do prompt: 2.000, 3 aluguéis, 30 meses, 20 cumpridos", 200_000, 6_000_00, "2024-01-10", "2026-07-10", "2025-09-10"),
    ("artigo: 1.500, 3 aluguéis, 30 meses, saída com 12", 150_000, 4_500_00, "2025-03-01", "2027-09-01", "2026-03-01"),
    ("mês incompleto: 15 dias de um mês de 30", 300_000, 9_000_00, "2026-04-01", "2028-10-01", "2026-04-16"),
    ("início em 31/01: fim de mês curto", 250_000, 7_500_00, "2025-01-31", "2027-07-31", "2026-02-28"),
    ("saída no primeiro dia: multa integral", 180_000, 5_400_00, "2026-01-05", "2028-07-05", "2026-01-05"),
    ("saída no último dia: sem multa", 180_000, 5_400_00, "2026-01-05", "2028-07-05", "2028-07-05"),
    ("12 meses, multa fixa de R$ 5.000,01, arredondamento", 100_000, 500_001, "2026-02-14", "2027-02-14", "2026-08-31"),
    ("prazo de 1 mês", 100_000, 300_000, "2026-01-01", "2026-02-01", "2026-01-11"),
    ("início em 31/01, saída em 28/02: restante nas datas do contrato", 200_000, 6_000_00, "2026-01-31", "2027-01-31", "2026-02-28"),
    ("valores extremos: 10 anos, aluguel de R$ 1 milhão", 100_000_000, 300_000_000, "2020-06-15", "2030-06-15", "2026-10-27"),
]

saida = []
for nome, aluguel, multa, i, t, dv in CASOS:
    i, t, dv = date.fromisoformat(i), date.fromisoformat(t), date.fromisoformat(dv)
    pt, rs = periodo(i, t), restante(i, t, dv)
    valor = rd(Fraction(multa) * rs[3] / pt[3])
    saida.append({"nome": nome, "aluguel": aluguel, "multa": multa, "inicio": i.isoformat(), "termino": t.isoformat(),
                  "devolucao": dv.isoformat(), "prazo": list(pt[:3]), "restante": list(rs[:3]), "proporcional": valor})
(Path(__file__).parent / "multa_aluguel.json").write_text(json.dumps(saida, ensure_ascii=False, indent=1) + "\n")
for s in saida: print(s["nome"], s["prazo"], s["restante"], s["proporcional"])
