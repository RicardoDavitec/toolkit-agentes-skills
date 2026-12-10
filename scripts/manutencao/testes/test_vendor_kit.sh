#!/usr/bin/env bash
# Clone descartavel: o kit copia vendor/maintenance-kit e nao apaga config do produto.
set -euo pipefail

raiz="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
alvo="$(mktemp -d)"
trap 'rm -rf "$alvo"' EXIT

mkdir -p "$alvo/.glpi"
printf 'schema: 2\npreset: api-vscode-glpi\n' > "$alvo/.glpi/project.yaml"

bash "$raiz/scripts/upgrade-into.sh" --target="$alvo" --preset=generic --no-validate \
  | tee "$alvo/dry.txt" >/dev/null

grep -q 'packages/maintenance-kit -> vendor/maintenance-kit' "$alvo/dry.txt"
if [[ -d "$alvo/vendor/maintenance-kit" ]]; then
  echo "dry-run gravou vendor" >&2
  exit 1
fi

bash "$raiz/scripts/upgrade-into.sh" --target="$alvo" --preset=generic \
  --apply --yes --no-backup --no-validate >/dev/null

test -f "$alvo/vendor/maintenance-kit/package.json"
test -f "$alvo/vendor/maintenance-kit/src/probe-disk.mjs"
test -f "$alvo/.glpi/manutencao/capacidade.example.json"
grep -q '"historyFile"' "$alvo/.glpi/manutencao/capacidade.example.json"
test -f "$alvo/.glpi/manutencao/dependencias.example.yaml"

printf 'CONFIG-DO-PRODUTO\n' > "$alvo/.glpi/manutencao/capacidade.json"
printf 'AMOSTRA-DO-PRODUTO\n' > "$alvo/.glpi/manutencao/capacidade-amostras.json"
printf 'DEPENDENCIAS-DO-PRODUTO\n' > "$alvo/.glpi/manutencao/dependencias.yaml"

bash "$raiz/scripts/upgrade-into.sh" --target="$alvo" --preset=generic \
  --apply --yes --no-backup --no-validate >/dev/null

cmp -s <(printf 'CONFIG-DO-PRODUTO\n') "$alvo/.glpi/manutencao/capacidade.json"
cmp -s <(printf 'AMOSTRA-DO-PRODUTO\n') "$alvo/.glpi/manutencao/capacidade-amostras.json"
cmp -s <(printf 'DEPENDENCIAS-DO-PRODUTO\n') "$alvo/.glpi/manutencao/dependencias.yaml"
echo "vendor-ok"
