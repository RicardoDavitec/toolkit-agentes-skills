# Nucleo do recurso unico de manutencao

Este pacote e a parte preditiva e de codigo do **mesmo** recurso que
`scripts/manutencao/` (rastreio) e `templates/MaintenanceTag/` (codigo visivel).
Nao e um kit a parte. O recurso cobre rastreio por codigo, corretiva,
preventiva, preditiva, adaptativa e perfectiva. O radar de prazo externo
so avisa. Nao ha Prisma nem atualizacao automatica de dependencia.

No ciclo do produto: a F1 planeja elementos, volumes e limiares; a F2
implementa este nucleo; a F6 Manutencao continuada usa a previsao de forma
continua. A F6 nao substitui a F5.

Funcoes sem Nest, Prisma, GLPI ou nome de produto. Qualquer projeto Node
importa o codigo. O kit copia esta pasta para `vendor/maintenance-kit/` e
sobrescreve essa copia. Configuracao e historico ficam em `.glpi/manutencao/`,
que o upgrade nao apaga.

## Uso no projeto

```bash
node vendor/maintenance-kit/src/probe-disk.mjs \
  --config .glpi/manutencao/capacidade.json
```

Copie `capacidade.example.json` para `.glpi/manutencao/capacidade.json` e liste os pontos de montagem do hospedeiro. A sonda pede `df -B1 -PT`, grava uma amostra por volume por dia e imprime o JSON. Exit 0 segue o curso. Exit 2: algum volume em `CRITICAL` ou `ALREADY_CRITICAL`. Exit 1: leitura ou configuracao falhou, sem detalhe do comando.

Nao chame a sonda no meio de um pedido HTTP.

## Teste

```bash
npm test --prefix packages/maintenance-kit
```

Node 22, JavaScript puro, sem dependencia instalada. O arquivo `src/index.d.ts` descreve os tipos para projetos TypeScript.
