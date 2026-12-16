# Planos ativos

Somente o plano vigente e os anexos dele. Planos encerrados, substituidos ou
rascunhos vao para `docs/05_progresso/legados/`.

Padrao: C = chamado ITIL · R = projeto/requisicao · F = fase ·
S = sessao/sprint/semana · P = tarefa (~2h, ancorada em commit).
C e R so no cabecalho. Itens usam `F#.S#.P#`.
Fases fixas: F1 Planejamento · F2 Implementacao · F3 Testes Internos ·
F4 Homologacao · F5 Aprovacao · F6 Manutencao continuada.
F6 nao substitui F5. Sessoes da F6: S1 Triagem, S2 Corretiva, S3 Adaptativa,
S4 Perfectiva, S5 Preventiva, S6 Codificacao, S7 Fechamento.
O recurso unico de manutencao (rastreio, corretiva, preventiva, preditiva)
e planejado na F1, codificado na F2 e usado de forma continua na F6.

## Vigente

- [kit_manutencao_replicavel-10_12_26-09_06.md](./kit_manutencao_replicavel-10_12_26-09_06.md) — núcleo genérico copiado para qualquer projeto em `vendor/maintenance-kit`. A proposta de 09/12 foi para `legados/` sem ter sido executada.

**Nesta sessao (16/12/2026):** skill `gitness-secrets` e o script `scripts/gitness-secrets` enviam variáveis locais aos spaces do Gitness. Manual didático em `docs/04_operacao/manutencao/ops_001_uso_das_ferramentas.md`. Fora do checklist F/S/P.

**Nesta sessao (01/12/2026):** `inventar` + `varrer` com `comCodigo`/JSX; `scripts/manutencao/` e `templates/MaintenanceTag/` passam a ser kit-owned no upgrade/bootstrap.

**Chamado ITIL deste template (producao):** 16531 —
Template de integracao de projetos com o GLPI.

## Anexos

(vazio — os anexos do plano de 15/10 estao em `legados/anexos/`)

## Legados

- [espelhamento_chamado_itil_crfsp-15_10_26-13_45.md](../legados/espelhamento_chamado_itil_crfsp-15_10_26-13_45.md) — arquivado em 27/10; anexo `F1_S1_levantamento_e_decisoes-15_10_26.md`.
- [unificacao_template_kit_glpi_cursor_canonico-13_10_26-14_37.md](../legados/unificacao_template_kit_glpi_cursor_canonico-13_10_26-14_37.md) — aceito em 14/10 (`v1.0.0`); anexos em `legados/anexos/`.
- [unificacao_template_kit_glpi-12_10_26-10_40.md](../legados/unificacao_template_kit_glpi-12_10_26-10_40.md) — substituido em 13/10.

## Marcadores

| Marcador | Estado |
|----------|--------|
| `- [ ]` | a fazer |
| `- [~]` | em andamento |
| `- [t]` | em teste |
| `- [x]` | concluido |
| `- [A]` | fechado com aceite |
