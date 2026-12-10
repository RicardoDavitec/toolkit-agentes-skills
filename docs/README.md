# Documentação

treze pastas, índice com underscore: `NN_nome`.

Hierarquia do trabalho: **C** chamado ITIL e **R** projeto só no cabeçalho; itens usam **F** fase, **S** sessão e **P** tarefa (`F#.S#.P#`). Fases F1 a F5 cobrem o ciclo até a aprovação. **F6 Manutenção continuada** não substitui a F5: o recurso único de manutenção (rastreio por código, corretiva, preventiva e preditiva) é planejado na F1, implementado na F2 e usado de forma contínua na F6.

| # | Pasta | Uso |
|---|-------|-----|
| 00 | `00_visao_geral` | Objetivo, escopo, contexto |
| 01 | `01_requisitos` | Requisitos e regras |
| 02 | `02_arquitetura` | Arquitetura e decisões |
| 03 | `03_implementacao` | Como construir; compilação em `compilacao/` |
| 04 | `04_operacao` | Como operar, inclusive o uso contínuo na F6; guias curtos em `guias_rapidos/` |
| 05 | `05_progresso` | Planos C/R/F/S/P, sessões, pendências, histórico |
| 06 | `06_glpi` | Chamado (C), projeto (R), fases (F), sessões e tarefas (ProjectTask) |
| 07 | `07_doc_academica` | Produção acadêmica |
| 08 | `08_imagens` | Figuras e diagramas |
| 09 | `09_dados_e_tabelas` | Dados de referência |
| 10 | `10_setup` | Ambiente local e primeiros passos |
| 11 | `11_ia` | Orientação para agentes (inclui guia_agentes_skills_ptbr.md) |
| 12 |`12_padrao_documentacao` |Padrão de documentação: guias, modelos e exemplos |


## 05_progresso

```text
05_progresso/
  geral/            README.md, sessões, plano central
  historico/
  legados/
  pendencias/
  planos_ativos/
    anexos/
    README.md
```

O checklist de commit está em `.cursor/skills/commit/FLUXO_COMMIT_CHECKLIST.md`.

## Nome de pasta

Índice, underscore, snake_case, sem acento: `00_visao_geral`. Não usar hífen (`00-visao_geral`) nem variação de maiúsculas.
