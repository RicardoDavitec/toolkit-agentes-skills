#!/usr/bin/env bash
set -euo pipefail

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 nao encontrado. Instale Python 3 e tente de novo." >&2
  exit 127
fi

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cmd="${1:-}"
if [[ $# -gt 0 ]]; then
  shift
fi

case "$cmd" in
  varrer)
    python3 "$DIR/varrer_codigos.py" "$@"
    ;;
  validar)
    python3 "$DIR/validar_registro.py" "$@"
    ;;
  tabela)
    python3 "$DIR/gerar_tabela.py" "$@"
    ;;
  inventar)
    python3 "$DIR/inventar_candidatos.py" "$@"
    ;;
  colocar)
    python3 "$DIR/conferir_colocacao.py" "$@"
    ;;
  migrar)
    python3 "$DIR/migrar_legado.py" "$@"
    ;;
  prever)
    root="$(cd "$DIR/../.." && pwd)"
    probe=""
    for candidato in \
      "$root/vendor/maintenance-kit/src/probe-disk.mjs" \
      "$root/packages/maintenance-kit/src/probe-disk.mjs"
    do
      if [[ -f "$candidato" ]]; then
        probe="$candidato"
        break
      fi
    done
    if [[ -z "$probe" ]]; then
      echo "Sonda preditiva nao encontrada." >&2
      exit 1
    fi
    if ! command -v node >/dev/null 2>&1; then
      echo "Node nao encontrado. Instale Node 22 e tente de novo." >&2
      exit 127
    fi
    node "$probe" "$@"
    ;;
  radar)
    root="$(cd "$DIR/../.." && pwd)"
    radar=""
    for candidato in \
      "$root/vendor/maintenance-kit/src/radar-dependencias.mjs" \
      "$root/packages/maintenance-kit/src/radar-dependencias.mjs"
    do
      if [[ -f "$candidato" ]]; then
        radar="$candidato"
        break
      fi
    done
    if [[ -z "$radar" ]]; then
      echo "Radar adaptativo nao encontrado." >&2
      exit 1
    fi
    if ! command -v node >/dev/null 2>&1; then
      echo "Node nao encontrado. Instale Node 22 e tente de novo." >&2
      exit 127
    fi
    node "$radar" "$@"
    ;;
  *)
    echo "Uso: manutencao.sh varrer|validar|tabela|inventar|colocar|migrar|prever|radar [argumentos]" >&2
    exit 2
    ;;
esac
