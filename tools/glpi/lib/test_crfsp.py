#!/usr/bin/env python3
"""F6 entra na arvore e nao pesa na entrega."""
from __future__ import annotations

import unittest
from pathlib import Path

from crfsp import PHASES, classify, ensure_fsp

ROOT = Path(__file__).resolve().parents[3]


class TesteF6(unittest.TestCase):
    def test_f6_e_fase_sessao_e_tarefa(self) -> None:
        self.assertEqual(classify("F6"), ("F", None))
        self.assertEqual(classify("F6.S5"), ("S", "F6"))
        self.assertEqual(classify("F6.S5.P1"), ("P", "F6.S5"))
        self.assertIn("F6", {code for code, _title in PHASES})

    def test_arvore_vazia_ganha_f6(self) -> None:
        kept, _legacy = ensure_fsp([], ROOT)
        f6 = next(item for item in kept if item.get("code") == "F6")
        self.assertEqual(f6["level"], "F")
        self.assertIn("Manuten", f6["title"])

    def test_peso_da_f6_e_zero(self) -> None:
        modelo = (ROOT / ".glpi" / "model.defaults.yaml").read_text(encoding="utf-8")
        ciclo = (ROOT / ".glpi" / "templates" / "lifecycle-5-phases.yaml").read_text(encoding="utf-8")
        exemplo = (ROOT / ".glpi" / "project.yaml.example").read_text(encoding="utf-8")
        self.assertIn(
            '- { code: F6, alias: MAN, name: "Manutencao continuada", weight: 0 }',
            modelo,
        )
        self.assertRegex(
            ciclo,
            r'code: F6\n    name: "Manutencao continuada"\n    alias: MAN\n    weight: 0\n',
        )
        self.assertIn("F6: { id: null }", exemplo)


if __name__ == "__main__":
    unittest.main()
