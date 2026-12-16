#!/usr/bin/env python3
"""Envia variaveis locais para os secrets de um space no Gitness.

Nao imprime valores, token nem corpo de resposta. Manifesto so tem caminhos.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

API = "https://gitness.franca.sp.gov.br/api/v1"
HOST = "gitness.franca.sp.gov.br"
HERE = Path(__file__).resolve().parent
MANIFESTS = HERE.parent / "manifests"
PRODUTOS = {
    "bot-pan": "bot-pan.json",
    "bot_pan": "bot-pan.json",
    "samu": "samu-operacional.json",
    "samu-operacional": "samu-operacional.json",
    "sigs": "samu-operacional.json",
}


def die(msg: str, code: int = 1) -> None:
    print(msg, file=sys.stderr)
    raise SystemExit(code)


def token_from_gitcredentials() -> str:
    candidates = []
    home = Path.home()
    candidates.append(home / ".git-credentials")
    win = Path("/mnt/c/Users")
    if win.is_dir():
        candidates.extend(win.glob("*/.git-credentials"))
    for path in candidates:
        if not path.is_file():
            continue
        for line in path.read_text(errors="replace").splitlines():
            if HOST not in line or "://" not in line or "@" not in line:
                continue
            cred = line.split("://", 1)[1].split("@", 1)[0]
            if ":" not in cred:
                continue
            return cred.split(":", 1)[1]
    die(f"sem token: defina GITNESS_TOKEN ou grave credencial de {HOST}")
    return ""


def load_token() -> str:
    env = os.environ.get("GITNESS_TOKEN", "").strip()
    return env or token_from_gitcredentials()


def expand(raw: str, repo: Path, home: Path) -> Path:
    return Path(raw.replace("{repo}", str(repo)).replace("{home}", str(home)))


def parse_env(path: Path) -> dict[str, str]:
    out: dict[str, str] = {}
    for line in path.read_text(errors="replace").splitlines():
        s = line.strip()
        if not s or s.startswith("#") or "=" not in s:
            continue
        key, value = s.split("=", 1)
        out[key.strip()] = value.strip().strip('"').strip("'")
    return out


def collect(manifest: dict, repo: Path, home: Path) -> list[tuple[str, str]]:
    items: list[tuple[str, str]] = []
    seen: set[str] = set()
    for entry in manifest["items"]:
        path = expand(entry["file"], repo, home)
        if not path.is_file():
            die(f"arquivo ausente: {path}")
        mode = entry["mode"]
        if mode == "env":
            pairs = list(parse_env(path).items())
        elif mode == "base64":
            pairs = [(entry["uid"], base64.b64encode(path.read_bytes()).decode())]
        elif mode == "text":
            pairs = [(entry["uid"], path.read_text())]
        else:
            die(f"mode desconhecido: {mode}")
        for uid, value in pairs:
            if not uid:
                die(f"uid vazio em {path}")
            if uid in seen:
                items = [(k, v) for k, v in items if k != uid]
                print(f"aviso: {uid} repetido; fica a ultima fonte")
            seen.add(uid)
            if value == "":
                print(f"skip {uid} vazio")
                continue
            items.append((uid, value))
    return items


def request(method: str, url: str, tok: str, payload: dict | None = None) -> tuple[int, bytes]:
    data = None if payload is None else json.dumps(payload).encode()
    req = urllib.request.Request(
        url,
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {tok}",
            "Accept": "application/json",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            return res.status, res.read()
    except urllib.error.HTTPError as exc:
        return exc.code, exc.read()


def list_uids(space: str, tok: str) -> set[str]:
    found: set[str] = set()
    page = 1
    while True:
        url = f"{API}/spaces/{urllib.parse.quote(space)}/secrets?limit=100&page={page}"
        status, body = request("GET", url, tok)
        if status != 200:
            die(f"listar {space} falhou: HTTP {status}")
        batch = json.loads(body)
        if not batch:
            break
        found.update(item["uid"] for item in batch)
        if len(batch) < 100:
            break
        page += 1
    return found


def upsert(space: str, uid: str, value: str, tok: str, existing: set[str]) -> int:
    desc = "Sincronizado por gitness-secrets a partir do arquivo local."
    if uid in existing:
        ref = urllib.parse.quote(f"{space}/{uid}", safe="")
        status, raw = request(
            "PATCH",
            f"{API}/secrets/{ref}",
            tok,
            {"data": value, "description": desc},
        )
        action = "patch"
    else:
        status, raw = request(
            "POST",
            f"{API}/secrets",
            tok,
            {"space_ref": space, "uid": uid, "data": value, "description": desc},
        )
        action = "create"
    if status not in (200, 201):
        text = raw.decode(errors="replace")
        if value[:16] and value[:16] in text:
            text = "resposta contem o valor; omitida"
        else:
            try:
                text = json.loads(text).get("message", text)[:160]
            except json.JSONDecodeError:
                text = text[:160]
        print(f"{status} {action} {uid} FAIL {text}")
        return 1
    print(f"{status} {action} {uid} bytes={len(value)}")
    return 0


def main() -> None:
    parser = argparse.ArgumentParser(description="Sincroniza secrets locais com um space do Gitness")
    parser.add_argument("--produto", choices=sorted(PRODUTOS))
    parser.add_argument("--manifest")
    parser.add_argument("--repo", required=True, help="Raiz do repositorio produto")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    if bool(args.produto) == bool(args.manifest):
        die("informe so um: --produto ou --manifest")
    if args.manifest:
        manifest_path = Path(args.manifest)
    else:
        manifest_path = MANIFESTS / PRODUTOS[args.produto]
    if not manifest_path.is_file():
        die(f"manifesto ausente: {manifest_path}")

    repo = Path(args.repo).resolve()
    if not repo.is_dir():
        die(f"repo ausente: {repo}")
    manifest = json.loads(manifest_path.read_text())
    space = manifest["space"]
    items = collect(manifest, repo, Path.home())
    print(f"space {space} itens={len(items)} manifesto={manifest_path.name}")
    if args.dry_run:
        for uid, value in items:
            print(f"dry-run {uid} bytes={len(value)}")
        return

    tok = load_token()
    existing = list_uids(space, tok)
    failed = 0
    for uid, value in items:
        failed += upsert(space, uid, value, tok, existing)
    if failed:
        die(f"falhas={failed}", 1)
    print(f"ok={len(items)}")


if __name__ == "__main__":
    main()
