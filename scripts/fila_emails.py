#!/usr/bin/env python3
"""Enfileira um e-mail em Geral.dbo.Fila_Emails (SQL Server).

Somente as colunas do protocolo entram no INSERT. As demais permanecem nulas
para a procedure interna. Nao imprime senha nem o corpo da mensagem.
"""

from __future__ import annotations

import argparse
import os
import re
import sys
from datetime import datetime

IDENT = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")
TAG = re.compile(r"</?[A-Za-z]")
REQUIRED = ("Email_Destino", "Assunto", "Mensagem", "Data_Hora_Inclusao")
OPTIONAL = ("Com_Copia", "Com_Copia_Oculta", "Anexo")


def die(msg: str, code: int = 1) -> None:
    print(msg, file=sys.stderr)
    raise SystemExit(code)


def quote_ident(name: str) -> str:
    if not IDENT.match(name or ""):
        die(f"identificador invalido: {name!r}")
    return f"[{name}]"


def escapar(texto: str) -> str:
    return texto.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def mensagem_html(texto: str) -> str:
    bruto = texto.replace("\r\n", "\n").strip()
    if TAG.search(bruto):
        return bruto
    return escapar(bruto).replace("\n", "<br>\n")


def aviso_automatico(sistema: str, nome: str, email: str) -> str:
    titulo = escapar(sistema.strip()) or "sistema"
    pessoa = escapar(nome.strip())
    correio = escapar(email.strip())
    if pessoa and correio:
        contato = f"{pessoa} e-mail: {correio}"
    else:
        contato = "o responsável pelo sistema"
    return (
        "<br><br><b>(ATENÇÃO:)</b> Essa mensagem foi gerada automaticamente pelo sistema "
        f"[{titulo}] seu conteúdo é meramente informacional, sendo a responsabilidade de "
        "acatamento ou não de seu conteúdo de inteira responsabilidade do destinatário da mensagem."
        "<br><br><b>(Aviso de Confidencialidade:)</b> Esta mensagem e seus anexos podem conter "
        "informações confidenciais e/ou privilegiadas, destinadas exclusivamente ao uso dos "
        "destinatários indicados. A divulgação não autorizada, cópia, distribuição ou qualquer "
        "outro uso deste e-mail é estritamente proibida. Caso tenha recebido esta mensagem por "
        f"engano, apague-a imediatamente e notifique o responsável pelo sistema: {contato}."
    )


def com_aviso(html: str, sistema: str, nome: str, email: str) -> str:
    if "(ATENÇÃO:)" in html and "(Aviso de Confidencialidade:)" in html:
        return html
    return html + aviso_automatico(sistema, nome, email)


def emissor() -> tuple[str, str, str]:
    return (
        os.environ.get("FILA_EMAILS_SISTEMA", "").strip(),
        os.environ.get("FILA_EMAILS_RESPONSAVEL_NOME", "").strip(),
        os.environ.get("FILA_EMAILS_RESPONSAVEL_EMAIL", "").strip(),
    )


def _linha(valor: str, nome: str, limite: int) -> str:
    texto = valor.strip()
    if not texto or "\n" in texto or "\r" in texto:
        die(f"{nome} vazio ou com quebra de linha")
    if len(texto) > limite:
        die(f"{nome} passa de {limite} caracteres")
    return texto


def montar(payload: dict, database: str, table: str, style: str = "qmark") -> tuple[str, list]:
    destino = _linha(str(payload.get("Email_Destino") or ""), "Email_Destino", 320)
    if "@" not in destino:
        die("Email_Destino sem @")
    assunto = _linha(str(payload.get("Assunto") or ""), "Assunto", 400)
    mensagem = str(payload.get("Mensagem") or "").strip()
    if not mensagem:
        die("Mensagem vazia")
    if len(mensagem) > 100_000:
        die("Mensagem passa de 100000 caracteres")
    quando = payload.get("Data_Hora_Inclusao") or datetime.now()
    sistema, nome, correio = emissor()
    colunas = {
        "Email_Destino": destino,
        "Assunto": assunto,
        "Mensagem": com_aviso(mensagem_html(mensagem), sistema, nome, correio),
        "Data_Hora_Inclusao": quando,
    }
    for nome in OPTIONAL:
        bruto = payload.get(nome)
        if bruto is None or str(bruto).strip() == "":
            continue
        colunas[nome] = _linha(str(bruto), nome, 1024)
    ordem = [nome for nome in (*REQUIRED, *OPTIONAL) if nome in colunas]
    ph = "?" if style == "qmark" else "%s"
    marcas = ", ".join(ph for _ in ordem)
    nomes = ", ".join(quote_ident(nome) for nome in ordem)
    sql = (
        f"INSERT INTO {quote_ident(database)}.[dbo].{quote_ident(table)} ({nomes}) "
        f"VALUES ({marcas})"
    )
    return sql, [colunas[nome] for nome in ordem]


def configuracao() -> dict:
    server = os.environ.get("FILA_EMAILS_SERVER", "").strip()
    database = os.environ.get("FILA_EMAILS_DATABASE", "").strip()
    table = os.environ.get("FILA_EMAILS_TABLE", "").strip()
    user = os.environ.get("FILA_EMAILS_USER", "").strip()
    password = os.environ.get("FILA_EMAILS_PASSWORD", "")
    if not server or not database or not table or not user or password == "":
        die(
            "defina FILA_EMAILS_SERVER, FILA_EMAILS_DATABASE, FILA_EMAILS_TABLE, "
            "FILA_EMAILS_USER e FILA_EMAILS_PASSWORD",
            2,
        )
    return {
        "server": server,
        "port": int(os.environ.get("FILA_EMAILS_PORT", "1433") or "1433"),
        "database": database,
        "table": table,
        "user": user,
        "password": password,
    }


def enviar(cfg: dict, sql: str, params: list) -> None:
    try:
        import pymssql  # type: ignore
    except ImportError:
        pymssql = None
    if pymssql is not None:
        sql_pct, params = montar_de_qmark(sql, params)
        conn = pymssql.connect(
            server=cfg["server"],
            port=cfg["port"],
            user=cfg["user"],
            password=cfg["password"],
            database=cfg["database"],
        )
        try:
            cur = conn.cursor()
            cur.execute(sql_pct, tuple(params))
            conn.commit()
        finally:
            conn.close()
        return
    try:
        import pyodbc  # type: ignore
    except ImportError:
        pyodbc = None
    if pyodbc is None:
        die("instale pymssql ou pyodbc para gravar na fila", 2)
    conn = pyodbc.connect(
        "DRIVER={ODBC Driver 18 for SQL Server};"
        f"SERVER={cfg['server']},{cfg['port']};DATABASE={cfg['database']};"
        f"UID={cfg['user']};PWD={cfg['password']};TrustServerCertificate=yes;"
    )
    try:
        cur = conn.cursor()
        cur.execute(sql, params)
        conn.commit()
    finally:
        conn.close()


def montar_de_qmark(sql: str, params: list) -> tuple[str, list]:
    return sql.replace("?", "%s"), params


def main() -> None:
    parser = argparse.ArgumentParser(description="Insere um e-mail na fila do SQL Server")
    parser.add_argument("--destino", required=True)
    parser.add_argument("--assunto", required=True)
    parser.add_argument("--mensagem", required=True, help="Texto ou HTML. Use - para ler stdin.")
    parser.add_argument("--copia")
    parser.add_argument("--oculta")
    parser.add_argument("--anexo", help="Caminho completo visivel pelo usuario SQL do servidor")
    args = parser.parse_args()
    mensagem = sys.stdin.read() if args.mensagem == "-" else args.mensagem
    cfg = configuracao()
    sql, params = montar(
        {
            "Email_Destino": args.destino,
            "Assunto": args.assunto,
            "Mensagem": mensagem,
            "Com_Copia": args.copia,
            "Com_Copia_Oculta": args.oculta,
            "Anexo": args.anexo,
        },
        cfg["database"],
        cfg["table"],
    )
    enviar(cfg, sql, params)
    print(f"ok fila {cfg['database']}.dbo.{cfg['table']} destino_bytes={len(args.destino)}")


if __name__ == "__main__":
    main()
