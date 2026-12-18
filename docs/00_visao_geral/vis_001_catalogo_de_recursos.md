---
id: VIS-001
tipo: visao
titulo: Catálogo de recursos do template
chamado: "16531"
codigo: F2.S2.P1
status: rascunho
versao: 0.1.0
data: 2026-12-10
autor: Ricardo
classificacao: publico
---

# Catálogo de recursos do template

Lista do que o **toolkit-agentes-skills** oferece. Cada item abaixo está no repositório. A fonte canônica de skills e agentes é `.cursor/`. O atalho `.github/skills` só aponta para lá.

## Objetivo

Reunir, num único lugar, os recursos do template: agentes, skills, integração GLPI, documentação no modelo C/R/F/S/P e o recurso único de manutenção (rastreio, corretiva, adaptativa, perfectiva, preventiva e preditiva).

## Escopo

**Dentro do escopo:** o que o bootstrap e o upgrade copiam ou o que o operador aciona neste repositório.

**Fora do escopo:** segredos, `instance.yaml` e `project.yaml` reais, e a adoção nos produtos (fica na F4 do plano vigente).

## Partes interessadas

| Papel | Nome ou área | Interesse |
|---|---|---|
| Autor e mantenedor | Dr. Ricardo David | Fonte única do kit |
| Patrocínio | PMF — DTI | Projetos municipais no GLPI |
| Consumidor | Qualquer repositório que rode bootstrap ou upgrade | Recebe skills, agentes, CLI e manutenção sem editar `vendor/` |

## Hierarquia C / R / F / S / P

C (chamado ITIL) e R (projeto) aparecem uma vez, no cabeçalho. Os itens usam `F#`, `F#.S#` ou `F#.S#.P#`. Um chamado pode ter vários projetos. Cada R é um Project no GLPI, ligado ao Ticket por `Itil_Project`.

| Nível | Significado |
|---|---|
| C | Chamado ITIL (Ticket). Só no cabeçalho, pelo id |
| R | Projeto / requisição (Project raiz). Só no cabeçalho |
| F | Fase |
| S | Sessão (sprint ou semana) |
| P | Tarefa de cerca de 2 h, ancorada em commit |

| Fase | Nome | Papel |
|---|---|---|
| F1 | Planejamento | Requisitos, regras, arquitetura e o desenho da manutenção |
| F2 | Implementação | Construir o software e codificar o recurso de manutenção |
| F3 | Testes internos | Teste da própria equipe |
| F4 | Homologação | Teste com o usuário |
| F5 | Aprovação | Aceite e entrada em produção |
| F6 | Manutenção continuada | Uso contínuo do recurso de manutenção. Não substitui a F5. Peso 0: não altera o percentual de entrega |

Sessões da F6, já usadas nos produtos: F6.S1 Triagem, F6.S2 Corretiva, F6.S3 Adaptativa, F6.S4 Perfectiva, F6.S5 Preventiva, F6.S6 Codificação, F6.S7 Fechamento. A triagem lê o código no título e executa só a sessão da natureza definida. O fechamento grava o histórico.

Marcadores do plano: `[ ]` a fazer, `[~]` em andamento, `[t]` em teste, `[x]` concluído, `[A]` aceito.

## Como o kit entra no projeto

| Recurso | Explicação |
|---|---|
| `scripts/bootstrap-into.sh` | Copia o kit para um projeto novo. Perfis: `glpi-only`, `pmf-core` (padrão) e `full-skeleton` |
| `scripts/upgrade-into.sh` | Atualiza um projeto que já usa o kit e preserva a camada do produto (skills próprias, projeto GLPI, registro de manutenção) |
| `scripts/atualizar-kit` e `scripts/atualizar_kit.py` | Conferem se o template mudou e sincronizam tools, skills e docs no repositório que chamou |
| `scripts/procedimento_atualizar_template.sh` | Roteiro de atualização do template com o rastro de documentação (guia G15) |
| `.github/skills` | Atalho para `.cursor/skills`. A edição fica em `.cursor/` |

## Agentes

Orquestram o trabalho. As skills são os procedimentos que eles seguem. São 14.

**GLPI**

| Agente | Explicação |
|---|---|
| `glpi-orquestrador` | Sincroniza repositório e GLPI (colheita, validação, fases, gravação, progresso e acompanhamento). Mostra o diff e só grava com confirmação |
| `glpi-auditor` | Compara repositório, planos e GLPI e aponta divergência. Só leitura; serve para CI |
| `glpi-migrador` | Uso único: migra o modelo antigo (sessão/tarefa) para F/S/P, com backup e confirmação dupla |
| `glpi-escriba` | Mantém planos, o gate de commit e o encerramento de sessão. Escreve só em `docs/` |

**Documentação**

| Agente | Explicação |
|---|---|
| `doc-arquiteto` | F1: requisitos, regras de negócio, glossário, arquitetura e ADRs. Só em `docs/` |
| `doc-dados-lgpd` | ER, dicionário, enums e inventário LGPD a partir do esquema do banco. Só em `docs/` |
| `doc-revisor` | F3 e F4: plano de testes, ata de homologação, rastreabilidade e critério de saída. Só em `docs/` |

**Arquitetura hexagonal (opcional)**

| Agente | Explicação |
|---|---|
| `orquestrador-hexagonal` | Quebra tarefa complexa (preflight, envio em lote, revisão de porta, release) e delega |
| `revisor-arquitetura-hexagonal` | Revisa domínio, portas e adaptadores. Só leitura |
| `analista-incidentes-integracao` | Investiga falha de integração (Twilio, Selenium, planilha, envio) até a causa raiz |
| `operador-entrega-controlada` | Implementa o menor ajuste possível, com teste e entrega verificável |

**Manutenção**

| Agente | Explicação |
|---|---|
| `manutencao-mapeador` | Varre `data-maint-id` e sugere entradas no registro. Não grava sem confirmação |
| `manutencao-localizador` | Vai do código ou da descrição até o arquivo do elemento. Só leitura |
| `manutencao-auditor` | Compara a varredura com o registro e relata divergência. Só leitura |

## Skills

**Git e remoto**

| Skill | Explicação |
|---|---|
| `commit` | Commit com gitmoji e data em PT-BR, e atualização do plano F/S/P no mesmo commit |
| `exporte` | Publica o branch local no remoto (status, commit e push) |
| `importe` | Traz o remoto para o local (pull) |
| `atualizar` | Decide entre commit+push, pull ou merge conforme o estado local e remoto |
| `sincronize` | Deixa local, `origin` e os espelhos `github` e `gitness` no mesmo commit |
| `gitness-secrets` | Envia variáveis locais para os secrets de um space no Gitness (Bot_Pan ou SIGS). O script não imprime o valor |
| `fila-emails` | Enfileira e-mail com INSERT em `Geral.dbo.Fila_Emails` no SQL Server `vm007.franca.intranet`. A senha fica no ambiente |

**Sessão e planos**

| Skill | Explicação |
|---|---|
| `documente-o-plano` | Cria ou atualiza o plano F/S/P com timestamps do GLPI em `docs/05_progresso/planos_ativos/` |
| `documentar` | Atualiza decisões, riscos, progresso e o resumo de handoff |
| `encerrar-sessao` | Fecha o dia: arquivo `SESSAO_AAAA-MM-DD`, commit/push e, se pedido, anexo no GLPI e backup |
| `oncoto-oncovo` | Diz onde o plano está, para onde vai e qual é o próximo passo, com as tarefas ativas do chamado |
| `planeje-a-semana` | Monta o quadro semanal a partir dos planos e do backlog do GLPI, respeitando `.glpi/agenda.yaml` |
| `inserir-pendencia` | Registra pendência fora do tempo do plano em `CHECKLIST_PENDENCIAS.md` |
| `implemente-continuo` | Executa as tarefas P do plano sem pausa entre elas; para no fim da sessão, da fase ou do plano |

**Documentação (padrão da pasta 12)**

| Skill | Explicação |
|---|---|
| `doc-novo` | Cria requisito, regra, glossário, arquitetura, teste, homologação ou runbook a partir do modelo |
| `doc-adr` | Registra uma decisão de arquitetura (contexto, decisão, alternativas, consequências) |
| `doc-dados-schema` | Regenera ER, dicionário e enums a partir do Prisma (ou equivalente) |
| `doc-lgpd-inventario` | Inventário de dados pessoais: finalidade, base legal, retenção e acesso |
| `doc-rastreabilidade` | Matriz requisito, tarefa, commit, teste e homologação, com cobertura |
| `doc-gate-fase` | Confere o critério de saída de F1 a F5 e emite o relatório da fase |
| `doc-lint` | Valida front matter, nomes, seções, catálogo e prefixos de código |
| `convencao-codigos-glpi` | C e R só no cabeçalho; cada item usa `F#.S#.P#`. Descreve a F6 e o título `[código] descrição` |

**GLPI.** Gravação só com confirmação. Sem `--apply`, o comando simula.

| Skill | Explicação |
|---|---|
| `glpi-commit-harvest` | Transforma commits em tarefas P agrupadas em sessões S, com fase e datas reais |
| `glpi-retro-scan` | Reconstrói a árvore F/S/P a partir de planos e do histórico git. Aceita F1 a F6 |
| `glpi-tree-validate` | Recusa código inválido, órfão, data incoerente ou segredo. Bloqueia o apply |
| `glpi-phase-ensure` | Garante as fases F1 a F6. A F6 pesa 0 |
| `glpi-node-upsert` | Cria ou atualiza sessão ou tarefa (estado, percentual, datas, horas, commit, anexo) |
| `glpi-progress-rollup` | Recalcula percentual e estado de baixo para cima: tarefa, sessão, fase, projeto |
| `glpi-document-attach` | Anexa arquivo a projeto, fase, sessão, tarefa ou chamado. Markdown vira PDF se houver conversor |
| `acompanhar-chamado` | Registra acompanhamento (ITILFollowup) com título sugerido e anexo opcional |
| `glpi-backlog-export` | Exporta chamados e tarefas do analista em JSON. Só leitura |
| `glpi-migrate-codes` | Migra códigos v1 para v2 nos planos e no GLPI, sem apagar nada |

Atalhos antigos, que só redirecionam: `glpi-followup`, `glpi-task-upsert`, `glpi-seed-phases`, `glpi-project-create`.

**Hexagonal (opcional)**

| Skill | Explicação |
|---|---|
| `fluxo-orquestrado-hexagonal` | Quebra o trabalho em etapas e delega com foco em entrega segura |
| `guardrails-hexagonal` | Impede acoplamento indevido entre domínio, portas e adaptadores |
| `checar-contratos-portas` | Confere se a assinatura da porta ainda combina com o adaptador |
| `revisar-casos-de-uso` | Revisa o fluxo de caso de uso na camada de aplicação |
| `operacao-planilha-segura` | Escrita em planilha com simulação e conferência depois da gravação |
| `gate-release-hexagonal` | Antes de publicar: testes, riscos, contratos, rollback e documentação mínima |

**Backup**

| Skill | Explicação |
|---|---|
| `backup` | Cópia completa do repositório (inclui `.git`, exclui segredos) em `.tar.gz` com hash SHA256 |
| `atualizar-kit` | Puxa a versão nova do template para o produto |

## CLI GLPI (`tools/glpi/glpi`)

Cliente da API REST. Segredos ficam em `~/.secrets/glpi.env`. Ambientes: produção e homologação (`--env`).

| Comando | Explicação |
|---|---|
| `auth` | Abre sessão e devolve o token, para testar a conexão |
| `ticket get` / `tasks` / `followup` | Lê o chamado, lista tarefas abertas ou envia acompanhamento |
| `project get` / `tasks` / `create` / `update` | Lê, lista, cria ou atualiza o projeto |
| `task get` / `create` / `patch` / `upsert` | Lê ou grava a tarefa do projeto (`ProjectTask`) |
| `seed-phases` | Semeia as fases a partir de um template |
| `retro-scan` / `retro-apply` | Levanta a árvore a partir do git e dos planos e, depois, aplica |
| `ticket-mirror` | Espelha tarefas em andamento no chamado pai |
| `states discover` | Lê os estados do GLPI e gera o mapa local |
| `document attach` | Sobe um arquivo e vincula ao chamado, projeto ou tarefa |

Wrappers em `tools/glpi/bin/`: `glpi-followup`, `glpi-seed-phases`, `glpi-task-upsert`, `glpi-retro-scan`, `glpi-retro-apply`, `glpi-project-create`, `glpi-document-attach`, `glpi-tree-validate`, `glpi-migrate-codes`, `glpi-weekly-sheet.py`, `glpi-temporal-fill`.

Instalação assistida: `scripts/install-glpi.sh` e `scripts/install_glpi.py`. Tokens legados viram dotenv com `scripts/migrate-glpi-secrets-to-env.sh`.

O motor da árvore está em `tools/glpi/lib/crfsp.py`. Ele garante F1 a F6. Código fora dessa forma não entra na árvore.

## Recurso único de manutenção

Rastreio, corretiva, preventiva e preditiva são o mesmo recurso. A F1 planeja elementos, volumes e limiares. A F2 codifica tag, registro, scripts e núcleo. A F6 usa o recurso de forma contínua.

| Parte | Onde mora | Explicação |
|---|---|---|
| Rastreio | `scripts/manutencao/` | Código estável no elemento (`data-maint-id`) e registro em `.glpi/manutencao/` |
| Código visível | `templates/MaintenanceTag/` | CSS e HTML. O código só aparece quando o operador liga a opção. Não é um quarto programa |
| Preditiva e naturezas | `packages/maintenance-kit/` | JavaScript puro, copiado para `vendor/maintenance-kit/`. O upgrade sobrescreve a cópia e não apaga `.glpi/manutencao/` |

Funções do núcleo (`packages/maintenance-kit/src/`):

| Função | Explicação |
|---|---|
| `isElementCode` | Confere a forma do código: letra de tipo, 2 a 4 letras e 1 ou 2 dígitos. A letra `s` é serviço |
| `fingerprintOf` | Identidade estável do elemento, com mensagem sem dado sensível |
| `registrarCorretiva` | Registra a falha ocorrida: exige código válido e o momento |
| `avaliarPreventiva` | Compara prazo ou limiar e diz se a ação preventiva venceu |
| `avaliarPreditiva` | Reusa a projeção de capacidade de disco (`forecastCapacity`) |
| `registrarPerfectiva` | Registra melhoria voluntária, sem falha e sem imposição externa |
| `classificarNatureza` | Desempate: imposição externa, falha, tendência, prazo do elemento, melhoria |
| `avaliarAdaptativa` | Prazo externo: `OK`, `AVISAR` ou `VENCIDO`. Não atualiza a dependência |
| `distribuir` | Conta e percentual por natureza. Tipo desconhecido é recusado |
| `probe-disk.mjs` | Lê `df`, guarda uma amostra por volume por dia e devolve o JSON. Não entra em pedido HTTP |

Comando único, no Linux (`manutencao.sh`) e no Windows (`manutencao.ps1`):

| Subcomando | Explicação |
|---|---|
| `varrer` | Lista `data-maint-id` e `comCodigo(...)` já presentes |
| `inventar` | Sugere códigos para telas, formulários e diálogos que ainda não têm tag |
| `validar` | Recusa código inválido, duplicado ou caminho que não existe |
| `tabela` | Gera a tabela de mapeamento em Markdown |
| `colocar` | Confere se a classe `elemento` e o `span.maint-tag` estão no lugar certo |
| `migrar` | Mescla um mapa antigo no registro. Sem `--apply`, só mostra o diff. Não grava escala nem histórico |
| `prever` | Chama a sonda de disco. Procura primeiro `vendor/maintenance-kit` e, no template, `packages/maintenance-kit` |
| `radar` | Lê o YAML de prazos externos e lista alertas adaptativos. Não grava em cima de `dependencias.yaml` do produto |

O título do chamado de manutenção é `[código] descrição curta`. Código aposentado não é reutilizado.

Agentes e skills dessa parte: `manutencao-identificar-elemento`, `manutencao-localizar-codigo`, `manutencao-auditar-codigos`, `manutencao-migrar-legado`, `manutencao-registrar-glpi`.

## Scripts de documentação

| Recurso | Explicação |
|---|---|
| `scripts/docs/instalar_docs.sh` | Copia regras, agentes de documentação e scripts sem sobrescrever o que já existe |
| `scripts/docs/novo_doc.py` | Cria o arquivo a partir do modelo (`visao`, `requisito`, `adr`, `teste` e os demais tipos) |
| `scripts/docs/lint_docs.py` | Valida os documentos de apoio |
| `scripts/lint_template.py` | Valida o catálogo do kit e bloqueia segredo no template |
| `scripts/docs/gerar_rastreabilidade.py` | Gera a matriz de cobertura |
| `scripts/docs/gerar_dados_prisma.sh` | Extrai o esquema Prisma para o dicionário |
| `scripts/docs/procedimento_documentar.sh` | Roteiro do ciclo de documentação |
| `tools/docs/mkdocs.yml` | Portal estático da documentação |

## Árvore de documentação

Treze pastas, de `docs/00_visao_geral` a `docs/12_padrao_documentacao`: visão, requisitos, arquitetura, implementação, operação, progresso (planos, sessões, pendências, histórico), GLPI, produção acadêmica, imagens, dados, setup e orientação para a IA.

O padrão (guias G01 a G15) define nome, front matter, as fases, commits, sincronização com o GLPI, dicionário, LGPD e diagramas como código. Os guias G04 a G08 detalham F1 a F5. A F6 está neste catálogo, no README da raiz e no contrato `.glpi/model.defaults.yaml`.

Modelos em `docs/12_padrao_documentacao/02_modelos/`: visão, requisito, regra de negócio, glossário, arquitetura, ADR, teste, homologação, operação, dicionário, inventário LGPD, relatório e sessão. Exemplos preenchidos de um projeto fictício estão em `03_exemplos/`.

## Configuração, regra e verificação

| Recurso | Explicação |
|---|---|
| `.glpi/model.defaults.yaml` | Contrato do modelo: seis fases, F6 com peso 0, códigos `F#.S#.P#`, árvore de até 3 níveis |
| `.glpi/templates/lifecycle-5-phases.yaml` | Template das fases. O id antigo permanece; o conteúdo inclui a F6 |
| `.glpi/templates/pmf-5-phases.yaml` | Mesmas fases, com os nomes do preset PMF |
| `.glpi/*.example` e `presets/` | Instância, projeto, agenda e mapas de estado, sem segredo |
| `.cursor/rules/documentacao.mdc` | Regra sempre ativa: hierarquia, qual agente escreve em cada fase, e proibição de inventar regra, data real ou número de commit |
| `.cursor/skills/config/endpoints_operacionais.json` | Destino de backup e pasta do histórico de sessão |
| `.harness/ci.yaml` e `docs.yaml` | Pipelines de lint do template, lint dos docs e build do MkDocs |
| `.github/workflows/ci.yml.example` | Exemplo de CI para o GitHub |
