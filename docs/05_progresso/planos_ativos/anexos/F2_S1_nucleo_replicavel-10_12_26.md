# F2.S1 — Núcleo replicável

## O que qualquer projeto recebe

| Peça | Onde nasce | Onde o produto vê | Quem pode editar |
|---|---|---|---|
| Funções puras e sonda | `packages/maintenance-kit/` | `vendor/maintenance-kit/` | Só o kit |
| Validador de código e MaintenanceTag | `scripts/manutencao/`, `templates/MaintenanceTag/` | o mesmo caminho | Só o kit |
| Exemplo de capacidade | `packages/maintenance-kit/capacidade.example.json` | `.glpi/manutencao/capacidade.example.json` se ainda não existir | O produto, depois de copiado |
| Histórico de amostras | gravado pela sonda | `.glpi/manutencao/capacidade-amostras.json` | O produto |

`bootstrap-into.sh` e `upgrade-into.sh` fazem a cópia. Simulação (`upgrade-into.sh` sem `--apply`) só lista. `--apply` grava.

## Previsão

- Uma série por ponto de montagem. A capacidade vem da leitura (`df -B1 -PT`), em GB decimais (10^9).
- Modelo linear ou exponencial. `safetyK` soma `k` desvios-padrão da taxa diária à taxa usada na conta. O campo `rate` é essa taxa efetiva.
- `minR2` (padrão 0,5) abaixo do ajuste: não há data de esgotamento (`INSUFFICIENT_DATA`). Disco já no limite crítico continua `ALREADY_CRITICAL`.
- Menos de 5 amostras (padrão): sem data.
- A sonda não roda dentro de pedido HTTP. Cron no hospedeiro, uma vez ao dia. Exit 2 quando algum volume está `CRITICAL` ou `ALREADY_CRITICAL`. Exit 1 quando a leitura falha. A mensagem de falha não inclui saída de comando.

## Código de elemento

Forma: `^[pqjmecs][a-z]{2,4}[0-9]{1,2}$`. A letra `s` é serviço. Exemplo genérico: `sapi1`. `xapi1` não casa.

## Como provar neste repositório

```bash
npm test --prefix packages/maintenance-kit
python3 -m unittest discover -s scripts/manutencao/testes -v
bash scripts/manutencao/testes/test_vendor_kit.sh
bash scripts/manutencao/testes/test_preservar.sh
```

## Reversão

`git revert` do commit da tarefa. No produto, apagar `vendor/maintenance-kit` desfaz a cópia. O histórico em `.glpi/manutencao/` permanece, porque o kit não é dono dessa pasta.
