# toolkit-agentes-skills

**Versao:** [`v1.0.0`](CHANGELOG.md) (14/10/2026). Fonte unica de inicializacao.
O `API-VScode-GLPI` permanece como historico.

Repositorio mestre: https://github.com/RicardoDavitec/toolkit-agentes-skills (`origin`).
Espelho municipal: https://gitness.franca.sp.gov.br/PMF-Integracao_GLPI/toolkit-agentes-skills (`gitness`). Branch: `main`.

Kit reutilizavel de **agentes e skills para Cursor**, com integracao **GLPI**
via API REST (qualquer instancia) e fluxo de documentacao **C/R/F/S/P**
(Chamado ITIL / Projeto / Fase / Sessao / Tarefa ancorada em commit).
Inclui um unico recurso de manutencao: rastreio por codigo, corretiva,
preventiva e preditiva. Unifica o antigo `pmf-dev-kit` (API-VScode-GLPI)
e o template hexagonal.

## Conteudo

- `.cursor/skills/`: **catalogo canonico** de skills — operacao git,
  sessao, backup, GLPI e fluxo hexagonal. Convenção de códigos:
  `convencao-codigos-glpi` (C e R só no cabeçalho; itens em `F#.S#.P#`).
- `.cursor/agents/`: **catalogo canonico** de agentes (14) — 4 GLPI
  (`glpi-orquestrador`, `glpi-auditor`, `glpi-migrador`, `glpi-escriba`),
  3 de documentacao, 4 hexagonais e 3 de manutencao
  (`manutencao-mapeador`, `manutencao-localizador`, `manutencao-auditor`).
- Recurso unico de manutencao (planejado na F1, codificado na F2, usado na F6):
  `scripts/manutencao/`, `templates/MaintenanceTag/` e
  `packages/maintenance-kit/` (copiado para `vendor/maintenance-kit/`).
- `.github/skills`: **symlink** para `../.cursor/skills` (compatibilidade;
  nunca editar por aqui).
- `tools/glpi/`: CLI GLPI (`bin/glpi-*`) vendorizado nos consumidores.
- `.glpi/`: configuracao por produto — **sem segredos** no template
  (`*.example`, `presets/`, `templates/`, `model.defaults.yaml`).
- `scripts/`: `bootstrap-into.sh`, `upgrade-into.sh`, `install-glpi.sh`,
  `install_glpi.py`, `atualizar-kit` (+`.py`).
- `docs/06_glpi/`: manual da integracao GLPI.
- `docs/11_ia/guia_agentes_skills_ptbr.md`: guia de uso em Portugues-BR.

## Precedencia (fonte unica)

1. **Canonico**: `.cursor/skills/<nome>/SKILL.md` e `.cursor/agents/<nome>.md`.
2. `.github/skills` e apenas um link — edicoes sempre em `.cursor/`.
3. Agentes `.agent.md` (Copilot) foram **descontinuados** neste kit.

## Setup rapido

### Projeto novo (bootstrap)

```bash
./scripts/bootstrap-into.sh --target=/caminho/do/projeto
```

### Projeto existente (upgrade)

```bash
./scripts/upgrade-into.sh --target=. --apply
```

Os scripts copiam `.cursor/skills` e `.cursor/agents`, criam o symlink
`.github/skills -> ../.cursor/skills` e preservam a camada do produto
(skills proprias, `.glpi/project.yaml`, `workspace.yaml`, estados).

## Arvore padrao de docs

- `docs/00_visao_geral` · `01_requisitos` · `02_arquitetura` ·
  `03_implementacao` · `04_operacao`
- `docs/05_progresso/{planos_ativos,geral,legados,pendencias,historico}`
- `docs/06_glpi`
- `docs/12_padrao_documentacao` (guias, modelos, exemplos) — via
  `full-skeleton` e/ou `scripts/docs/instalar_docs.sh` (tambem no fim do
  bootstrap/upgrade; `cp -n`)

## Hierarquia C / R / F / S / P

C e R aparecem uma vez, no cabecalho. Itens, titulos e comentarios `glpi: code=`
usam so o codigo relativo `F#`, `F#.S#` ou `F#.S#.P#`. Um chamado (C) pode ter
varios projetos (R). Cada R e um Project raiz no GLPI, ligado ao Ticket por
`Itil_Project`.

```text
C  Chamado ITIL (Ticket)           so no cabecalho
R  Projeto / Requisicao (Project)  so no cabecalho
F  Fase
S  Sessao (sprint / semana)
P  Tarefa (~2h, ancorada em commit)

F1 Planejamento
F2 Implementacao
F3 Testes Internos
F4 Homologacao
F5 Aprovacao
F6 Manutencao continuada    nao substitui F5

Estados (papeis, nao IDs): todo -> doing -> testing -> done -> closed
Marcadores: [ ] [~] [t] [x] [A]
```

A F6 ja esta aplicada nos produtos (Bot_Pan, samu-operacional e outros).
Sessoes fixas da fase:

| Codigo | Sessao |
|--------|--------|
| F6.S1 | Triagem |
| F6.S2 | Corretiva |
| F6.S3 | Adaptativa |
| F6.S4 | Perfectiva |
| F6.S5 | Preventiva |
| F6.S6 | Codificacao |
| F6.S7 | Fechamento |

F6.S1 le o codigo no titulo do chamado e define a natureza. Executa-se so a
sessao correspondente (F6.S2 a F6.S6). As demais ficam dispensadas, com a
justificativa registrada. F6.S7 grava o historico citando o chamado.

## Recurso unico de manutencao

Rastreio, corretiva, preventiva e preditiva sao o mesmo recurso. Nao ha kit
separado para cada natureza.

| Parte | Onde mora | Papel |
|-------|-----------|--------|
| Rastreio (codificacao) | `scripts/manutencao/`, `templates/MaintenanceTag/` | Codigo estavel no elemento (`data-maint-id`), registro em `.glpi/manutencao/` e titulo de chamado `[codigo] descricao` |
| Corretiva | mesmo recurso + chamado GLPI | Falha que ja ocorreu; o codigo do elemento entra no titulo |
| Preventiva | mesmo recurso | Acao por calendario ou limiar, antes da falha |
| Preditiva | `packages/maintenance-kit/` | Tendencia: amostra diaria de disco e previsao de capacidade |

No ciclo do produto:

- **F1** planeja o recurso: quais elementos recebem codigo, quais volumes entram na sonda, limiares e naturezas.
- **F2** cria, implementa e codifica: tag na tela, registro, scripts e nucleo em `vendor/maintenance-kit/`.
- **F6** usa o recurso de forma continua: triagem pelo codigo, corretiva, preventiva, preditiva e historico.

Configuracao e historico do produto ficam em `.glpi/manutencao/`. Bootstrap e
upgrade copiam o recurso e nao apagam essa pasta.

## Segredos

Nunca no template: tokens, `.env`, `instance.yaml`, `project.yaml`,
`maps/states.json`. O `.gitignore` ja cobre; o lint de catalogo bloqueia.

## Observacoes

- Funciona em qualquer projeto (hexagonal ou nao); as skills operacionais
  valem para todos, os agentes/skills hexagonais sao opcionais.
- Identificadores sem acento (compatibilidade de tooling); textos e gatilhos
  em Portugues-BR.
- Symlink `.github/skills`: no Windows nativo exige Modo de Desenvolvedor +
  `core.symlinks=true`; em WSL/Linux/macOS funciona nativamente.
