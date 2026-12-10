#!/usr/bin/env bash
# O comando unico expoe migrar e prever.
set -euo pipefail

raiz="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
cmd="$raiz/scripts/manutencao/manutencao.sh"

uso="$(bash "$cmd" 2>&1 || true)"
printf '%s\n' "$uso" | grep -q 'migrar'
printf '%s\n' "$uso" | grep -q 'prever'
printf '%s\n' "$uso" | grep -q 'radar'

set +e
bash "$cmd" prever >/tmp/manutencao-prever.out 2>/tmp/manutencao-prever.err
codigo=$?
set -e
test "$codigo" -eq 1
grep -q 'config' /tmp/manutencao-prever.out /tmp/manutencao-prever.err

bash "$cmd" migrar --help >/dev/null
echo "comando-ok"
