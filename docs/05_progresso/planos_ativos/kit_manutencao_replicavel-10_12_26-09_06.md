# Plano: kit de manutenção replicável

> Criado: 10/12/2026 09:06 · Fase principal: `F2` · Produto: `toolkit-agentes-skills`
> Arquivo: `kit_manutencao_replicavel-10_12_26-09_06.md`
> Substitui: `docs/05_progresso/legados/pacote_manutencao_v0.1-09_12_26.md` (proposta não executada)
> Chamado ITIL do template: 16531. Projeto GLPI do kit ainda não definido.

## Objetivo

Entregar, neste repositório, ferramentas de manutenção que qualquer clone recebe pelo mesmo mecanismo do kit (`bootstrap-into.sh` e `upgrade-into.sh`), sem citar Bot_Pan, Samu ou outro produto no núcleo.

## Replicação

O template já copia `scripts/manutencao/` e `templates/MaintenanceTag/` para todo projeto. O núcleo novo segue o mesmo contrato:

- Código genérico em `packages/maintenance-kit/` (JavaScript puro mais `index.d.ts`), sem Nest, sem Prisma e sem nome de produto.
- No projeto consumidor o código chega em `vendor/maintenance-kit/` e é sobrescrito pelo kit. Não se edita no produto.
- Limiares, volumes e histórico ficam em `.glpi/manutencao/`, pasta do produto. O upgrade cria o exemplo só se ele não existir e não apaga o histórico.
- A sonda lê o disco do hospedeiro (`df`), um ponto de montagem por série. Vários sistemas na mesma máquina aparecem como volumes, não como nomes de produto.
- Falha da ferramenta não entra no fluxo de negócio. A adoção nos produtos fica para depois, fora deste repositório.

Detalhe: [`anexos/F2_S1_nucleo_replicavel-10_12_26.md`](./anexos/F2_S1_nucleo_replicavel-10_12_26.md).

## Fora desta versão

Prisma (`mnt_*`), outbox, permissões, agenda preventiva e instrumentação do pânico. A proposta de 09/12 permanece em `legados/` como referência, sem execução.

## Organograma

| Code | Título | Status |
|------|--------|--------|
| F1.S1 | Plano replicável | [x] |
| F2.S1 | Núcleo genérico e distribuição | [x] |
| F2.S2 | Natureza, comando único e F6 | [x] |
| F4.S1 | Adoção nos produtos | [ ] |

## Fases e tarefas

### F1 — Planejamento

- [x] **F1** Planejamento do kit replicável
  - inicio: 2026-12-10 09:00
  - fim: 2026-12-10 11:00
  - inicio_real: 2026-12-10 09:06
  - fim_real: 2026-12-10 09:14
  - percent: 100

  - [x] **F1.S1** Plano replicável
    - inicio: 2026-12-10 09:00
    - fim: 2026-12-10 11:00
    - inicio_real: 2026-12-10 09:06
    - fim_real: 2026-12-10 09:14
    - percent: 100

    - [x] **F1.S1.P1** Substituir a proposta v0.1 pelo plano replicável
      - inicio: 2026-12-10 09:00
      - fim: 2026-12-10 11:00
      - inicio_real: 2026-12-10 09:06
      - fim_real: 2026-12-10 09:14
      - percent: 100

### F2 — Implementação

- [x] **F2** Núcleo genérico no template
  - inicio: 2026-12-10 11:00
  - fim: 2026-12-10 19:00
  - inicio_real: 2026-12-10 09:08
  - fim_real: 2026-12-10 12:18
  - percent: 100

  - [x] **F2.S1** Código puro, sonda e cópia para qualquer projeto
    - inicio: 2026-12-10 11:00
    - fim: 2026-12-10 19:00
    - inicio_real: 2026-12-10 09:08
    - fim_real: 2026-12-10 09:15
    - percent: 100

    - [x] **F2.S1.P1** Núcleo puro: código do elemento, impressão digital e previsão
      - inicio: 2026-12-10 11:00
      - fim: 2026-12-10 13:00
      - inicio_real: 2026-12-10 09:08
      - fim_real: 2026-12-10 09:14
      - percent: 100

    - [x] **F2.S1.P2** Sonda de volumes do hospedeiro, com histórico diário
      - inicio: 2026-12-10 13:00
      - fim: 2026-12-10 15:00
      - inicio_real: 2026-12-10 09:08
      - fim_real: 2026-12-10 09:14
      - percent: 100

    - [x] **F2.S1.P3** Letra `s` no validador que o kit já replica
      - inicio: 2026-12-10 15:00
      - fim: 2026-12-10 17:00
      - inicio_real: 2026-12-10 09:08
      - fim_real: 2026-12-10 09:14
      - percent: 100

    - [x] **F2.S1.P4** Copiar o pacote para `vendor/maintenance-kit` em qualquer clone
      - inicio: 2026-12-10 17:00
      - fim: 2026-12-10 19:00
      - inicio_real: 2026-12-10 09:08
      - fim_real: 2026-12-10 09:15
      - percent: 100

  - [x] **F2.S2** Natureza única, comando único e fase F6
    - inicio: 2026-12-10 11:28
    - fim: 2026-12-10 13:28
    - inicio_real: 2026-12-10 11:28
    - fim_real: 2026-12-10 12:18
    - percent: 100

    - [x] **F2.S2.P1** Corretiva, preventiva, preditiva, comando `migrar`/`prever` e F6 com peso 0
      - inicio: 2026-12-10 11:28
      - fim: 2026-12-10 13:28
      - inicio_real: 2026-12-10 11:28
      - fim_real: 2026-12-10 11:49
      - percent: 100

    - [x] **F2.S2.P2** Catálogo de recursos do template
      - inicio: 2026-12-10 11:53
      - fim: 2026-12-10 13:53
      - inicio_real: 2026-12-10 11:53
      - fim_real: 2026-12-10 12:09
      - percent: 100

    - [x] **F2.S2.P3** Adaptativa, perfectiva e radar de prazo externo
      - inicio: 2026-12-10 12:09
      - fim: 2026-12-10 14:09
      - inicio_real: 2026-12-10 12:09
      - fim_real: 2026-12-10 12:18
      - percent: 100

### F4 — Homologação

- [ ] **F4** Adoção fora deste repositório
  - inicio: 2026-12-15 09:00
  - fim: 2026-12-15 13:00
  - inicio_real:
  - fim_real:
  - percent: 0

  - [ ] **F4.S1** Bot_Pan e Samu, depois do núcleo estável
    - inicio: 2026-12-15 09:00
    - fim: 2026-12-15 13:00
    - inicio_real:
    - fim_real:
    - percent: 0

    - [ ] **F4.S1.P1** Adaptar o Bot_Pan sem editar `vendor` e sem atrasar o pânico
      - inicio: 2026-12-15 09:00
      - fim: 2026-12-15 11:00
      - inicio_real:
      - fim_real:
      - percent: 0

    - [ ] **F4.S1.P2** Adaptar o Samu sem editar `vendor`
      - inicio: 2026-12-15 11:00
      - fim: 2026-12-15 13:00
      - inicio_real:
      - fim_real:
      - percent: 0
