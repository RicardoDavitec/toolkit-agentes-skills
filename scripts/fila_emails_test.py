#!/usr/bin/env python3
import importlib.util
import os
import unittest
from datetime import datetime
from pathlib import Path

SPEC = importlib.util.spec_from_file_location(
    "fila_emails",
    Path(__file__).with_name("fila_emails.py"),
)
assert SPEC and SPEC.loader
fila = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(fila)


class FilaEmailsTest(unittest.TestCase):
    def setUp(self):
        self._env = {
            key: os.environ.get(key)
            for key in (
                "FILA_EMAILS_SISTEMA",
                "FILA_EMAILS_RESPONSAVEL_NOME",
                "FILA_EMAILS_RESPONSAVEL_EMAIL",
            )
        }
        os.environ["FILA_EMAILS_SISTEMA"] = "Safe Vida - VitaGuard - Franca SP"
        os.environ["FILA_EMAILS_RESPONSAVEL_NOME"] = "Equipe Safe Vida"
        os.environ["FILA_EMAILS_RESPONSAVEL_EMAIL"] = "safevida@franca.sp.gov.br"

    def tearDown(self):
        for key, value in self._env.items():
            if value is None:
                os.environ.pop(key, None)
            else:
                os.environ[key] = value

    def test_insert_so_com_obrigatorios(self):
        sql, params = fila.montar(
            {
                "Email_Destino": "a@franca.sp.gov.br",
                "Assunto": "Aviso",
                "Mensagem": "linha\n2",
                "Data_Hora_Inclusao": datetime(2026, 12, 16, 9, 0, 0),
            },
            "Geral",
            "Fila_Emails",
        )
        self.assertIn("[Geral].[dbo].[Fila_Emails]", sql)
        self.assertIn("[Email_Destino]", sql)
        self.assertIn("[Data_Hora_Inclusao]", sql)
        self.assertNotIn("Com_Copia", sql)
        self.assertNotIn("Enviado", sql)
        self.assertNotIn("Status", sql)
        self.assertEqual(params[0], "a@franca.sp.gov.br")
        self.assertIn("<br>", params[2])
        self.assertIn("<b>(ATENÇÃO:)</b>", params[2])
        self.assertIn("<b>(Aviso de Confidencialidade:)</b>", params[2])

    def test_opcionais_e_html_intacto(self):
        sql, params = fila.montar(
            {
                "Email_Destino": "a@franca.sp.gov.br",
                "Assunto": "Aviso",
                "Mensagem": "<b>ok</b>",
                "Com_Copia": "b@franca.sp.gov.br",
                "Anexo": r"\\vm007\fila\aviso.pdf",
            },
            "Geral",
            "Fila_Emails",
        )
        self.assertIn("[Com_Copia]", sql)
        self.assertIn("[Anexo]", sql)
        self.assertNotIn("[Com_Copia_Oculta]", sql)
        self.assertTrue(params[2].startswith("<b>ok</b>"))
        self.assertIn("[Safe Vida - VitaGuard - Franca SP]", params[2])
        self.assertIn("Equipe Safe Vida e-mail: safevida@franca.sp.gov.br", params[2])
        self.assertEqual(params[5], r"\\vm007\fila\aviso.pdf")

    def test_recusa_identificador(self):
        with self.assertRaises(SystemExit):
            fila.quote_ident("Fila_Emails; DROP")


if __name__ == "__main__":
    unittest.main()
