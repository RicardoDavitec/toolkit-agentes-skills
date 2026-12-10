# Anexo - Procedimentos detalhados das tarefas do Pacote de Manutencao v0.1

> Anexo do Pacote de Manutencao v0.1 (Plano K, Plano A Bot_Pan, Plano A Samu).
> Destinatario principal: **agente generativo de IA** (Cursor ou similar) + revisao humana do Prof. Ricardo.
> Evidencia: **somente este checklist** (Passou / Falhou / Contornado), com data/hora de inicio e fim.
> Ambiente: VM067 (172.21.31.167) em producao, operacao em teste; desenvolvimento em nwadmti035 (WSL, acesso restrito).
> Status geral: **PROPOSTA. Nada foi executado nem testado.**

## 1. Identificacao

| Produto | Prefixo | Chamado C | Projeto R | Repositorio |
|---------|---------|----------:|----------:|-------------|
| Toolkit (kit de manutencao) | K- | a definir (P-01) | a definir (P-01) | RicardoDavitec/toolkit-agentes-skills |
| Bot_Pan | BP- | 15817 | 12 | RicardoDavitec/Bot_Pan |
| Samu-operacional | SM- | 10554 | 72 | RicardoDavitec/samu-operacional |

Pasta canonica de progresso: `docs/05_progresso/` (em cada repositorio).

## 2. Protocolo do agente (LER ANTES DE QUALQUER TAREFA)

### 2.1 Regras inegociaveis

1. **Ler antes de alterar.** Liste os arquivos que pretende mudar e espere confirmacao humana.
2. **Nunca imprimir, copiar ou gravar segredos** (`.env`, tokens, senhas, chaves). Use `<oculto>`.
3. **Proibido** sem ordem escrita do professor: `migrate deploy`, `migrate reset`, `db push`, `docker compose down`, `rm -rf`, `git push --force`, qualquer comando que apague dados.
4. **Backup antes** de mudar banco ou arquivo de configuracao. Confirmar que o arquivo tem tamanho maior que zero.
5. **Simulacao antes** de aplicar (`--dry-run`, `--create-only`, `diff`).
6. **Uma tarefa por commit**, com teste correspondente quando houver codigo.
7. **Nao editar `vendor/maintenance-kit`** nos produtos. Adaptacoes ficam em portas, configuracao e adaptadores fora do vendor.
8. **Fluxo de panico do Bot_Pan nunca pode ser bloqueado ou atrasado.** Toda chamada do kit nesse fluxo e assincrona, com limite de tempo e sem propagar erro.
9. **Falha do kit nunca derruba a operacao do produto.**
10. **Se algo for ambiguo, perguntar.** Nao presumir.
11. **Nao marcar CONFIRMADO sem evidencia** (saida de comando colada no campo Observacao).

### 2.2 Ciclo de cada tarefa

1. Rodar `date '+%Y-%m-%d %H:%M'` e gravar em **Inicio**.
2. Verificar as **Pre-condicoes**. Se alguma falhar, parar e registrar **Falhou** com o motivo.
3. Executar os **Passos** na ordem, marcando cada caixa `[x]`.
4. Conferir o **Aceite**.
5. Rodar `date '+%Y-%m-%d %H:%M'` e gravar em **Fim**.
6. Marcar **uma** coluna de resultado e anotar a **Observacao**.
7. Registrar um resumo em `docs/05_progresso/` (o que mudou, como testar, como reverter).

### 2.3 Legenda

| Marca | Significado |
|-------|-------------|
| CONFIRMADO | Evidencia vista (saida de comando) |
| INFORMADO | O professor disse; saida nao vista |
| A CONFIRMAR | Hipotese ainda nao verificada |
| Risco Baixo/Medio/Alto | Efeito possivel se der errado |

### 2.4 Formato de data/hora

`AAAA-MM-DD HH:MM` (fuso America/Sao_Paulo).

### 2.5 Modelo de bloco de tarefa (cada tarefa segue este formato)

| Campo | Conteudo |
|-------|----------|
| Cabecalho | ID e titulo |
| Ficha | Produto, depende de, risco, situacao previa |
| Objetivo | Uma frase |
| Pre-condicoes | O que deve ser verdade antes |
| Passos | Lista com caixas |
| Aceite | Como saber que terminou |
| Reversao | Como desfazer |
| Nao fazer | Limites |
| Controle | Inicio, Fim, Resultado, Observacao |

---

## 3. Painel de acompanhamento

Marque ao concluir cada tarefa. A marcacao oficial fica no bloco da tarefa.

### 3.1 Plano K (toolkit)

| ID | Titulo | Feito |
|----|--------|:-----:|
| K-F0.S1.P1 | Definir C e R do toolkit | [ ] |
| K-F0.S1.P2 | Criar docs/05_progresso/ | [ ] |
| K-F0.S1.P3 | Criar branch feat/maintenance-kit | [ ] |
| K-F0.S1.P4 | Escrever ADR da Opcao 2 | [ ] |
| K-F1.S1.P1 | Porta MntContextPort | [ ] |
| K-F1.S1.P2 | Porta MntRolesPort | [ ] |
| K-F1.S1.P3 | Porta MntAuditPort | [ ] |
| K-F1.S1.P4 | Porta MntSettingsPort | [ ] |
| K-F1.S1.P5 | Porta MntNotifierPort | [ ] |
| K-F2.S1.P1 | Promover MaintElement, maint-codes, toggle | [ ] |
| K-F2.S1.P2 | Captura de falhas com fingerprint | [ ] |
| K-F2.S1.P3 | Outbox para GLPI e e-mail | [ ] |
| K-F2.S1.P4 | Classificacao por falhas.yaml | [ ] |
| K-F2.S2.P1 | Testes unitarios do nucleo | [ ] |
| K-F3.S1.P1 | Concessoes MntGrant | [ ] |
| K-F3.S1.P2 | Auditoria MntAudit | [ ] |
| K-F3.S1.P3 | Guard NestJS | [ ] |
| K-F4.S1.P1 | Agenda preventiva MntSchedule | [ ] |
| K-F4.S1.P2 | Alertas de vencimento | [ ] |
| K-F4.S2.P1 | Preditiva simples | [ ] |
| K-F5.S1.P1 | Alterar upgrade-into.sh | [ ] |
| K-F5.S1.P2 | Compatibilidade sha256sum / shasum | [ ] |
| K-F5.S1.P3 | Corrigir DEPRECATED_TEMPLATES | [ ] |
| K-F5.S1.P4 | Simulacao e --apply em clone | [ ] |
| K-F5.S1.P5 | Versionar 0.1.0 e changelog | [ ] |

### 3.2 Plano A Bot_Pan

| ID | Titulo | Feito |
|----|--------|:-----:|
| BP-F0.S1.P1 | Leitura do Bot_Pan na pasta correta | [ ] |
| BP-F0.S1.P2 | NODE_ENV, ENABLE_SWAGGER, /docs | [ ] |
| BP-F0.S1.P3 | Postgres 5532 so em 127.0.0.1 | [ ] |
| BP-F0.S1.P4 | Remover IP interno do README | [ ] |
| BP-F0.S1.P5 | Backup do banco | [ ] |
| BP-F1.S1.P1 | Corrigir duplicidade de SMS (L10) | [ ] |
| BP-F1.S1.P2 | Alertar evento vencido sem alerta (L11) | [ ] |
| BP-F2.S1.P1 | Adaptadores do kit | [ ] |
| BP-F2.S1.P2 | Sincronizar vendor em simulacao | [ ] |
| BP-F2.S1.P3 | Mesclar Prisma e migracao | [ ] |
| BP-F2.S1.P4 | Instrumentar fora do caminho do panico | [ ] |
| BP-F2.S1.P5 | Teste de carga do panico | [ ] |

### 3.3 Plano A Samu

| ID | Titulo | Feito |
|----|--------|:-----:|
| SM-F0.S1.P1 | Bloco G e curl em /docs e /uploads/ | [ ] |
| SM-F0.S1.P2 | Postgres 5533 so em 127.0.0.1 | [ ] |
| SM-F0.S1.P3 | ENABLE_SWAGGER=false e NODE_ENV=production | [ ] |
| SM-F0.S1.P4 | Backup do banco da VM | [ ] |
| SM-F0.S1.P5 | Trocar senha padrao do seed | [ ] |
| SM-F0.S1.P6 | Remover credencial do README | [ ] |
| SM-F0.S1.P7 | trust proxy | [ ] |
| SM-F0.S1.P8 | unhandledRejection e uncaughtException | [ ] |
| SM-F0.S1.P9 | Destino de /uploads/ publico | [ ] |
| SM-F0.S1.P10 | Decidir kit.yaml e code-workspace | [ ] |
| SM-F0.S2.P1 | Baseline init (ja feita) | [ ] |
| SM-F0.S2.P2 | Trocar db:push por migrate | [ ] |
| SM-F0.S2.P3 | Documentar fluxo de migracao | [ ] |
| SM-F1.S1.P1 | Adaptadores do Samu | [ ] |
| SM-F1.S1.P2 | Sincronizar vendor em simulacao | [ ] |
| SM-F1.S1.P3 | Mesclar Prisma, nova migracao | [ ] |
| SM-F1.S1.P4 | Propagar requestId ao Bot_Pan | [ ] |
| SM-F1.S1.P5 | Validar vinculo Samu -> Bot_Pan | [ ] |

---

# PARTE I - PLANO K (toolkit)

Pasta de trabalho: clone local de `toolkit-agentes-skills`. Nenhuma tarefa do Plano K mexe na VM067.

## K-F0.S1.P1 - Definir C e R do toolkit

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR (P-01) |

**Objetivo:** registrar se o toolkit tem chamado C e projeto R proprios ou se e independente.

**Passos**
- [ ] 1. Perguntar ao professor: "O toolkit tem C e R no GLPI?"
- [ ] 2. Gravar a resposta em `docs/05_progresso/` (arquivo de decisoes).
- [ ] 3. Atualizar a tabela da secao 1 deste arquivo.

**Aceite**
- [ ] Existe registro escrito da decisao (C e R informados, ou "independente").

**Reversao:** apagar o registro.
**Nao fazer:** inventar numeros de chamado.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F0.S1.P2 - Criar docs/05_progresso/

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR (pasta pode ja existir) |

**Objetivo:** ter a pasta canonica de progresso no toolkit.

**Passos**
- [ ] 1. Verificar: `ls docs/05_progresso 2>/dev/null`
- [ ] 2. Se nao existir: `mkdir -p docs/05_progresso`
- [ ] 3. Criar `docs/05_progresso/README.md` com o objetivo da pasta (3 linhas).
- [ ] 4. Commit: "docs: cria pasta de progresso".

**Aceite**
- [ ] Pasta existe e esta versionada.

**Reversao:** `git revert` do commit.
**Nao fazer:** mover documentos existentes.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F0.S1.P3 - Criar branch feat/maintenance-kit

| Campo | Valor |
|-------|-------|
| Depende de | K-F0.S1.P2 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** isolar o trabalho do kit em uma branch propria.

**Passos**
- [ ] 1. `git status -sb` (a arvore deve estar limpa).
- [ ] 2. `git switch -c feat/maintenance-kit`
- [ ] 3. `git branch --show-current` deve mostrar `feat/maintenance-kit`.

**Aceite**
- [ ] Branch criada e ativa.

**Reversao:** `git switch -` e `git branch -d feat/maintenance-kit`.
**Nao fazer:** criar a branch com alteracoes nao commitadas misturadas.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F0.S1.P4 - Escrever ADR da Opcao 2

| Campo | Valor |
|-------|-------|
| Depende de | K-F0.S1.P2 |
| Risco | Baixo |
| Situacao previa | Decisao aprovada pelo professor |

**Objetivo:** registrar por que o kit e empacotado em `packages/maintenance-kit/` e sincronizado para `vendor/`.

**Passos**
- [ ] 1. Criar `docs/adr/ADR-001-maintenance-kit-vendor.md`.
- [ ] 2. Preencher: Contexto, Decisao, Alternativas descartadas, Consequencias.
- [ ] 3. Incluir: vendor nao se edita no produto; adaptacao por portas; kit independente de modulos do Bot_Pan.

**Aceite**
- [ ] ADR com as quatro secoes preenchidas.

**Reversao:** apagar o arquivo.
**Nao fazer:** incluir segredos ou IPs internos.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F1.S1.P1 - Porta MntContextPort

| Campo | Valor |
|-------|-------|
| Depende de | K-F0.S1.P3 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** interface que informa quem e o usuario atual e qual o `requestId`.

**Passos**
- [ ] 1. Criar `packages/maintenance-kit/src/ports/mnt-context.port.ts`.
- [ ] 2. Definir interface com `getUserRef(): string | null` e `getRequestId(): string | null`.
- [ ] 3. Criar token de injecao (`MNT_CONTEXT_PORT`).
- [ ] 4. Exportar no `index.ts`.
- [ ] 5. Compilar: `npx tsc --noEmit` na pasta do pacote.

**Aceite**
- [ ] Compila sem importar nada dos produtos.

**Reversao:** `git revert`.
**Nao fazer:** importar `User`, `AuditModule` ou `AppSettings`. Nao exigir dados pessoais.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F1.S1.P2 - Porta MntRolesPort

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P1 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** interface que responde "o usuario tem a concessao X?".

**Passos**
- [ ] 1. Criar `ports/mnt-roles.port.ts`.
- [ ] 2. Definir `hasPermission(userRef: string, permission: string): Promise<boolean>`.
- [ ] 3. Criar token `MNT_ROLES_PORT` e exportar.
- [ ] 4. `npx tsc --noEmit`.

**Aceite**
- [ ] Compila; nenhuma dependencia de produto.

**Reversao:** `git revert`.
**Nao fazer:** supor que o papel `MANUTENCAO` do Samu (ligado a frota) concede acesso as falhas.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F1.S1.P3 - Porta MntAuditPort

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P1 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** interface para gravar auditoria sem conhecer o modulo de auditoria do produto.

**Passos**
- [ ] 1. Criar `ports/mnt-audit.port.ts`.
- [ ] 2. Definir `record(action: string, target?: string, details?: Record<string, unknown>): Promise<void>`.
- [ ] 3. Token `MNT_AUDIT_PORT`; exportar; `npx tsc --noEmit`.

**Aceite**
- [ ] Compila.

**Reversao:** `git revert`.
**Nao fazer:** importar `AuditModule` do Bot_Pan.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F1.S1.P4 - Porta MntSettingsPort

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P1 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** interface para ler configuracoes (por exemplo intervalos e limites).

**Passos**
- [ ] 1. Criar `ports/mnt-settings.port.ts`.
- [ ] 2. Definir `get<T>(key: string, fallback: T): Promise<T>`.
- [ ] 3. Token `MNT_SETTINGS_PORT`; exportar; `npx tsc --noEmit`.

**Aceite**
- [ ] Compila.

**Reversao:** `git revert`.
**Nao fazer:** importar `AppSettings` do Bot_Pan.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F1.S1.P5 - Porta MntNotifierPort

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P1 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** interface para avisos (GLPI, e-mail, `AlertChannel`).

**Passos**
- [ ] 1. Criar `ports/mnt-notifier.port.ts`.
- [ ] 2. Definir `notify(channel: string, payload: Record<string, unknown>): Promise<void>`.
- [ ] 3. Token `MNT_NOTIFIER_PORT`; exportar; `npx tsc --noEmit`.
- [ ] 4. Documentar que o Samu pode adaptar o `snap/plantao-alert.service.ts`.

**Aceite**
- [ ] Compila; payload documentado sem dados pessoais.

**Reversao:** `git revert`.
**Nao fazer:** incluir telefone, nome ou CPF no payload.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F2.S1.P1 - Promover MaintElement, maint-codes.ts e maint-code-toggle

| Campo | Valor |
|-------|-------|
| Depende de | K-F0.S1.P3 |
| Risco | Medio |
| Situacao previa | Aprovado pelo professor; origem no Samu |

**Objetivo:** levar ao toolkit os tres artefatos do MaintenanceTag adaptados no Samu, com a letra `s` aprovada.

**Passos**
- [ ] 1. LER no Samu os tres arquivos (localizar com `grep -rln "data-maint-id" apps/frontend/src`). Listar caminhos e esperar confirmacao.
- [ ] 2. Copiar para `packages/maintenance-kit/src/tag/`.
- [ ] 3. Alterar a expressao regular para `^[pqjmecs][a-z]{2,4}[0-9]{1,2}$`.
- [ ] 4. Remover qualquer import especifico do Samu.
- [ ] 5. Manter `localStorage` como controle de visibilidade.
- [ ] 6. Escrever teste: aceita `sapi1`, rejeita `xapi1`.
- [ ] 7. Atualizar `templates/MaintenanceTag/README.md` indicando a origem.

**Aceite**
- [ ] Teste passa.
- [ ] Nenhum import de modulo do Samu.
- [ ] Codigos legados continuam reconhecidos.

**Reversao:** `git revert`.
**Nao fazer:** alterar o componente no Samu nesta tarefa.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F2.S1.P2 - Captura de falhas com fingerprint e deduplicacao

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P1 a P4, secao 5 do pacote (Prisma) |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** registrar falhas agrupadas por `elementCode` + `fingerprint` (impressao digital: resumo do tipo de falha).

**Passos**
- [ ] 1. Criar `core/failure-capture.service.ts`.
- [ ] 2. Gerar o fingerprint a partir de: tipo do erro + primeira linha da pilha normalizada (sem numeros de linha, sem IDs).
- [ ] 3. Sanitizar a mensagem: remover e-mails, telefones, CPF, tokens.
- [ ] 4. Gravar via repositorio abstrato (nao importar `PrismaClient` do produto).
- [ ] 5. Se ja existir o par (`elementCode`, `fingerprint`): incrementar `occurrences` e atualizar `lastSeenAt`.
- [ ] 6. Toda a captura em `try/catch`; erro interno e engolido e logado.

**Aceite**
- [ ] Dois erros iguais geram uma falha com `occurrences = 2`.
- [ ] Mensagem com e-mail sai sem o e-mail.
- [ ] Falha na gravacao nao propaga excecao.

**Reversao:** `git revert`.
**Nao fazer:** guardar corpo de requisicao, cabecalhos ou dados pessoais.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F2.S1.P3 - Outbox para GLPI e e-mail

| Campo | Valor |
|-------|-------|
| Depende de | K-F2.S1.P2, K-F1.S1.P5 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** fila de saida (outbox) que guarda envios e tenta de novo, sem nunca derrubar a operacao.

**Passos**
- [ ] 1. Criar `core/outbox.service.ts` (enfileirar) e `core/outbox.worker.ts` (processar).
- [ ] 2. Enfileirar com `status = PENDING`.
- [ ] 3. Worker pega os pendentes com `nextAttemptAt <= agora`.
- [ ] 4. Em falha: `attempts + 1`, recuo exponencial no `nextAttemptAt`, gravar `lastError` sem segredos.
- [ ] 5. Limite maximo de tentativas; apos isso `FAILED`.
- [ ] 6. Limite de tempo (timeout) em cada envio.

**Aceite**
- [ ] Notificador fora do ar: o item fica `PENDING`, depois `FAILED`, sem excecao para quem chamou.
- [ ] Notificador volta: item vai a `SENT`.

**Reversao:** `git revert`.
**Nao fazer:** bloquear a thread principal esperando o envio.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F2.S1.P4 - Classificacao de criticidade por falhas.yaml

| Campo | Valor |
|-------|-------|
| Depende de | K-F2.S1.P2 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** definir `LOW/MEDIUM/HIGH/CRITICAL` por regras em arquivo.

**Passos**
- [ ] 1. Criar semente `templates/manutencao/falhas.yaml` com regras de exemplo (padrao por `elementCode` e por tipo de erro).
- [ ] 2. Criar `core/severity.classifier.ts` que le as regras.
- [ ] 3. Sem regra correspondente: `MEDIUM`.
- [ ] 4. Arquivo ausente ou invalido: usar `MEDIUM` e registrar aviso.

**Aceite**
- [ ] Teste: regra casa, regra nao casa, arquivo invalido.

**Reversao:** `git revert`.
**Nao fazer:** sobrescrever o `falhas.yaml` local do produto no upgrade.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F2.S2.P1 - Testes unitarios do nucleo

| Campo | Valor |
|-------|-------|
| Depende de | K-F2.S1.P1 a P4 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** cobrir o nucleo com testes (Jest).

**Passos**
- [ ] 1. Garantir configuracao do Jest no pacote.
- [ ] 2. Testes: fingerprint, sanitizacao, deduplicacao, outbox, classificador, regex de codigos.
- [ ] 3. `npx jest --coverage` e registrar a cobertura.

**Aceite**
- [ ] Todos os testes passam.
- [ ] Cobertura do nucleo registrada no resumo.

**Reversao:** `git revert`.
**Nao fazer:** mocks que escondam falhas reais de sanitizacao.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F3.S1.P1 - Concessoes MntGrant com revogacao logica

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P2 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** conceder e revogar permissoes por usuario (`userRef`), sem apagar historico.

**Passos**
- [ ] 1. Criar `permissions/grant.service.ts`.
- [ ] 2. `grant(userRef, permission, grantedBy)` cria linha com `revokedAt = null`.
- [ ] 3. `revoke(...)` preenche `revokedAt`; nunca `DELETE`.
- [ ] 4. `has(...)` considera so linhas com `revokedAt` nulo.
- [ ] 5. Evitar concessao duplicada ativa.

**Aceite**
- [ ] Teste: conceder, consultar, revogar, consultar de novo.

**Reversao:** `git revert`.
**Nao fazer:** criar chave estrangeira para o `User` do produto.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F3.S1.P2 - Auditoria MntAudit

| Campo | Valor |
|-------|-------|
| Depende de | K-F3.S1.P1, K-F1.S1.P3 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** registrar quem concedeu e quem revogou.

**Passos**
- [ ] 1. Em `grant` e `revoke`, chamar `MntAuditPort.record`.
- [ ] 2. Gravar tambem em `mnt_audit` (tabela propria).
- [ ] 3. Detalhes sem dados pessoais.

**Aceite**
- [ ] Cada concessao/revogacao gera registro.

**Reversao:** `git revert`.
**Nao fazer:** gravar senhas ou tokens em `details`.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F3.S1.P3 - Guard NestJS

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P1, K-F1.S1.P2 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** barreira (guard) que bloqueia rotas do modulo sem a concessao.

**Passos**
- [ ] 1. Criar `permissions/mnt-permission.guard.ts` e decorador `@RequirePermission('...')`.
- [ ] 2. O guard obtem `userRef` via `MntContextPort` e consulta `MntRolesPort`.
- [ ] 3. Sem usuario ou sem concessao: `403`.
- [ ] 4. Teste cobrindo ambos os casos.

**Aceite**
- [ ] Rota protegida responde `403` sem concessao e `200` com concessao.

**Reversao:** `git revert`.
**Nao fazer:** aplicar o guard a rotas do fluxo de panico.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F4.S1.P1 - Agenda preventiva MntSchedule

| Campo | Valor |
|-------|-------|
| Depende de | K-F2.S1.P1 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** agendar manutencao preventiva por elemento (`elementCode`), em dias.

**Passos**
- [ ] 1. Criar `preventive/schedule.service.ts`.
- [ ] 2. `schedule(elementCode, intervalDays)` calcula `nextDueAt`.
- [ ] 3. `markDone(elementCode)` atualiza `lastDoneAt` e recalcula `nextDueAt`.
- [ ] 4. Teste de calculo de datas, incluindo virada de mes.

**Aceite**
- [ ] Testes passam.

**Reversao:** `git revert`.
**Nao fazer:** usar fuso horario fixo no codigo (usar UTC e converter na exibicao).

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F4.S1.P2 - Alertas de vencimento

| Campo | Valor |
|-------|-------|
| Depende de | K-F4.S1.P1, K-F2.S1.P3 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** avisar quando `nextDueAt` vence, inclusive o caso "evento vencido sem alerta".

**Passos**
- [ ] 1. Criar tarefa periodica que busca `active = true` e `nextDueAt <= agora`.
- [ ] 2. Enfileirar alerta no outbox, uma vez por vencimento.
- [ ] 3. Registrar que o alerta foi emitido para nao repetir.
- [ ] 4. Teste: item vencido gera um unico alerta.

**Aceite**
- [ ] Vencido gera alerta; nao vencido nao gera; repeticao nao duplica.

**Reversao:** `git revert`.
**Nao fazer:** disparar alertas sem limite de frequencia.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F4.S2.P1 - Preditiva simples

| Campo | Valor |
|-------|-------|
| Depende de | K-F2.S1.P2 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** estimar tendencia de falhas por elemento, com estatistica basica (sem IA no inicio).

**Passos**
- [ ] 1. Criar `predictive/trend.service.ts`.
- [ ] 2. Calcular a contagem de falhas por janela de tempo (por exemplo 7 dias) para cada `elementCode`.
- [ ] 3. Comparar a janela atual com a anterior; marcar "subindo" se passar de um limite configuravel (via `MntSettingsPort`).
- [ ] 4. Teste com series sinteticas.

**Aceite**
- [ ] Serie crescente marcada como "subindo"; serie estavel nao.

**Reversao:** `git revert`.
**Nao fazer:** afirmar previsao de falha futura; apresentar como "tendencia observada".

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F5.S1.P1 - Alterar upgrade-into.sh

| Campo | Valor |
|-------|-------|
| Depende de | K-F2.S2.P1 |
| Risco | **Alto** (script que altera produtos) |
| Situacao previa | Proposta ja entregue; nao testada |

**Objetivo:** adicionar `KIT_VENDOR_MAP`, manifesto SHA-256 e semente de arquivos locais.

**Passos**
- [ ] 1. LER o `upgrade-into.sh` atual inteiro; listar o que sera alterado e esperar confirmacao.
- [ ] 2. Backup: `cp upgrade-into.sh upgrade-into.sh.bak`.
- [ ] 3. Aplicar a proposta entregue (mapa de vendor, manifesto, semente).
- [ ] 4. Garantir que arquivos locais do produto (`.glpi/manutencao/*.json`, `falhas.yaml`) **nunca** sejam sobrescritos.
- [ ] 5. `bash -n upgrade-into.sh` (verifica sintaxe).

**Aceite**
- [ ] Sintaxe valida.
- [ ] Modo simulacao implementado e padrao.

**Reversao:** restaurar o `.bak` ou `git revert`.
**Nao fazer:** rodar o script em Bot_Pan ou Samu nesta tarefa.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F5.S1.P2 - Compatibilidade sha256sum / shasum

| Campo | Valor |
|-------|-------|
| Depende de | K-F5.S1.P1 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** funcionar em Linux (`sha256sum`) e macOS (`shasum -a 256`).

**Passos**
- [ ] 1. Criar funcao que detecta: `command -v sha256sum` ou `command -v shasum`.
- [ ] 2. Se nenhum existir: abortar com mensagem clara.
- [ ] 3. Testar no WSL (Linux).

**Aceite**
- [ ] Hash identico ao obtido manualmente para o mesmo arquivo.

**Reversao:** `git revert`.
**Nao fazer:** presumir que o macOS foi testado se nao houver maquina disponivel (registrar "nao testado").

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F5.S1.P3 - Corrigir DEPRECATED_TEMPLATES

| Campo | Valor |
|-------|-------|
| Depende de | K-F5.S1.P1 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** ajustar a lista de templates obsoletos conforme a proposta, sem apagar arquivos uteis dos produtos.

**Passos**
- [ ] 1. Ler a lista atual e comparar com a proposta.
- [ ] 2. Ajustar a lista.
- [ ] 3. Na simulacao, confirmar que nada local sera removido.

**Aceite**
- [ ] Simulacao lista apenas o esperado.

**Reversao:** `git revert`.
**Nao fazer:** remover templates em uso por Bot_Pan ou Samu.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F5.S1.P4 - Simulacao e --apply em clone

| Campo | Valor |
|-------|-------|
| Depende de | K-F5.S1.P1 a P3 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** provar o script em copia descartavel antes de tocar nos produtos.

**Passos**
- [ ] 1. Clonar o produto para pasta temporaria (por exemplo `/tmp/teste-upgrade-samu`).
- [ ] 2. Rodar em simulacao e salvar a saida.
- [ ] 3. Conferir: so cria/atualiza `vendor/maintenance-kit` e manifesto.
- [ ] 4. Rodar com `--apply` **no clone**.
- [ ] 5. `git status` e `git diff --stat` no clone.
- [ ] 6. Rodar de novo (idempotencia): nenhuma mudanca nova.

**Aceite**
- [ ] Segunda execucao nao altera nada.
- [ ] Arquivos locais intactos.

**Reversao:** apagar o clone.
**Nao fazer:** rodar `--apply` no repositorio real.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F5.S1.P5 - Versionar 0.1.0 e changelog

| Campo | Valor |
|-------|-------|
| Depende de | K-F5.S1.P4 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** fixar a versao SemVer (versionamento semantico: MAIOR.MENOR.CORRECAO) e registrar mudancas.

**Passos**
- [ ] 1. Definir `version: 0.1.0` em `packages/maintenance-kit/package.json`.
- [ ] 2. Criar `CHANGELOG.md`.
- [ ] 3. Criar tag `maintenance-kit-v0.1.0` (apenas local ate o professor aprovar o push).

**Aceite**
- [ ] Versao e changelog presentes.

**Reversao:** `git tag -d maintenance-kit-v0.1.0` e `git revert`.
**Nao fazer:** `git push` da tag sem aprovacao.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

---

# PARTE II - PLANO A BOT_PAN (C 15817, R 12)

Pasta na VM067 (a confirmar com o professor): `~/deploys/Bot_Pan`. Desenvolvimento: `~/projetos/Bot_Pan`.
Atencao: o fluxo de panico e critico. Qualquer mudanca de codigo exige teste de regressao.

## BP-F0.S1.P1 - Leitura do Bot_Pan na pasta correta

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo (so leitura) |
| Situacao previa | A CONFIRMAR (o bloco anterior usou texto literal no lugar da pasta) |

**Objetivo:** levantar o estado real do Bot_Pan.

**Passos**
- [ ] 1. Perguntar ao professor o caminho real do Bot_Pan na VM067 (nao usar `<...>`).
- [ ] 2. `cd` para a pasta e rodar: `git status -sb`, `git log --oneline -n 3`, `ls -la`.
- [ ] 3. `ls apps/backend/prisma/migrations 2>/dev/null | head -n 10`.
- [ ] 4. Se Prisma estiver presente: `cd apps/backend && npx prisma migrate status`.
- [ ] 5. Colar saidas (sem segredos) no campo Observacao.

**Aceite**
- [ ] Branch, commit, estado das migracoes e arvore de arquivos registrados.

**Reversao:** nao se aplica (so leitura).
**Nao fazer:** rodar `migrate dev`, `migrate deploy` ou `db push`.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F0.S1.P2 - NODE_ENV, ENABLE_SWAGGER e /docs

| Campo | Valor |
|-------|-------|
| Depende de | BP-F0.S1.P1 |
| Risco | Baixo (so leitura) |
| Situacao previa | A CONFIRMAR (codigo usa Swagger ligado por padrao) |

**Objetivo:** saber se a documentacao da API esta aberta.

**Passos**
- [ ] 1. `grep -E '^(NODE_ENV|ENABLE_SWAGGER)=' .env 2>/dev/null` (nao mostrar outras linhas).
- [ ] 2. `curl -s -o /dev/null -w "botpan docs: %{http_code}\n" http://172.21.31.167:3690/docs`
- [ ] 3. Registrar: 200 = aberto; 404 = fechado.

**Aceite**
- [ ] Valores e codigo HTTP registrados.

**Reversao:** nao se aplica.
**Nao fazer:** imprimir o `.env` inteiro.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F0.S1.P3 - Postgres 5532 so em 127.0.0.1

| Campo | Valor |
|-------|-------|
| Depende de | BP-F0.S1.P5 (backup) |
| Risco | **Medio** (pode cortar acesso remoto ao banco) |
| Situacao previa | CONFIRMADO publicado em `0.0.0.0:5532` |

**Objetivo:** impedir que o banco responda a toda a rede.

**Passos**
- [ ] 1. Perguntar ao professor: alguem se conecta ao banco de fora da VM (ferramenta grafica, outro servidor)? Se sim, parar e avisar.
- [ ] 2. Localizar a porta no compose: `grep -n "5532" docker-compose*.yml`.
- [ ] 3. Backup do arquivo: `cp docker-compose.yml docker-compose.yml.bak`.
- [ ] 4. Alterar `"5532:5432"` para `"127.0.0.1:5532:5432"`.
- [ ] 5. `docker compose config` (valida a sintaxe sem subir nada).
- [ ] 6. Janela combinada com o professor; recriar so o banco: `docker compose up -d --force-recreate <nome-do-servico-do-banco>` (substituir pelo nome real, sem `<>`).
- [ ] 7. Conferir: `docker ps --format '{{.Names}} {{.Ports}}' | grep bot_pan_postgres` deve mostrar `127.0.0.1:5532`.
- [ ] 8. Conferir `docker ps` do backend: `healthy`.

**Aceite**
- [ ] Banco so em `127.0.0.1`; backend continua `healthy`.

**Reversao:** restaurar o `.bak` e repetir o passo 6.
**Nao fazer:** `docker compose down -v` (apaga volumes e dados).

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F0.S1.P4 - Remover IP interno do README publico

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo |
| Situacao previa | README ja citava o IP (repositorio publico) |

**Objetivo:** nao expor topologia interna em repositorio publico.

**Passos**
- [ ] 1. `grep -rn "172.21.31.167" --include="*.md" .`
- [ ] 2. Trocar por texto generico ("servidor interno da prefeitura") ou variavel.
- [ ] 3. Commit: "docs: remove IP interno".
- [ ] 4. Avisar ao professor que o IP continua no historico do git.

**Aceite**
- [ ] Nenhuma ocorrencia nos `.md` atuais.

**Reversao:** `git revert`.
**Nao fazer:** reescrever historico (`filter-repo`, `push --force`) sem decisao do professor.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F0.S1.P5 - Backup do banco do Bot_Pan

| Campo | Valor |
|-------|-------|
| Depende de | BP-F0.S1.P1 |
| Risco | Baixo |
| Situacao previa | Contêiner `bot_pan_postgres` CONFIRMADO |

**Objetivo:** copia de seguranca antes de qualquer mudanca.

**Passos**
- [ ] 1. `mkdir -p ~/backups`
- [ ] 2. `docker exec bot_pan_postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB"' > ~/backups/botpan_$(date +%Y%m%d_%H%M).sql`
- [ ] 3. `ls -la ~/backups` e conferir tamanho maior que zero.
- [ ] 4. `head -n 5` do arquivo: deve comecar com comentarios do `pg_dump`.

**Aceite**
- [ ] Arquivo com tamanho maior que zero e cabecalho valido.

**Reversao:** apagar o arquivo.
**Nao fazer:** deixar o backup em pasta do repositorio ou commitar o arquivo.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F1.S1.P1 - Corrigir duplicidade de SMS (L10)

| Campo | Valor |
|-------|-------|
| Depende de | BP-F0.S1.P1 |
| Risco | **Alto** (envio de SMS no fluxo de panico) |
| Situacao previa | A CONFIRMAR (causa nao investigada neste arquivo) |

**Objetivo:** impedir envio duplicado de SMS ao mesmo contato pelo mesmo evento.

**Passos**
- [ ] 1. LER o codigo de envio de SMS e o fluxo de abertura de evento. Listar os arquivos e a hipotese da causa. Esperar confirmacao.
- [ ] 2. Escrever **primeiro** um teste que reproduz a duplicidade (deve falhar).
- [ ] 3. Corrigir com a menor mudanca possivel (por exemplo chave de idempotencia por evento + contato).
- [ ] 4. Teste passa; rodar a suite inteira.
- [ ] 5. Testar em desenvolvimento com SMS simulado; **nunca** disparar SMS real sem aviso do professor.

**Aceite**
- [ ] Teste de regressao passa.
- [ ] Evento com 2 contatos gera exatamente 2 SMS.
- [ ] Latencia do disparo nao piora.

**Reversao:** `git revert`.
**Nao fazer:** atrasar ou condicionar o disparo do primeiro SMS a qualquer verificacao lenta.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F1.S1.P2 - Alertar evento vencido sem alerta (L11)

| Campo | Valor |
|-------|-------|
| Depende de | BP-F0.S1.P1 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** detectar evento aberto que passou do prazo sem alerta emitido.

**Passos**
- [ ] 1. LER onde o prazo do evento e definido e onde o alerta nasce.
- [ ] 2. Teste que cria evento vencido sem alerta (deve falhar).
- [ ] 3. Implementar tarefa periodica que emite o alerta uma unica vez.
- [ ] 4. Teste passa; evento ja alertado nao repete.

**Aceite**
- [ ] Evento vencido gera um alerta; nao duplica.

**Reversao:** `git revert`.
**Nao fazer:** encerrar ou alterar o evento automaticamente.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F2.S1.P1 - Adaptadores do kit no Bot_Pan

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P1 a P5 |
| Risco | Medio |
| Situacao previa | `AuditModule` e `AppSettings` existem no Bot_Pan (informado) |

**Objetivo:** ligar as portas do kit aos servicos do Bot_Pan, fora do `vendor`.

**Passos**
- [ ] 1. LER `AuditModule`, `AppSettings` e como o Bot_Pan obtem o usuario e o `requestId`.
- [ ] 2. Criar pasta `apps/backend/src/maintenance-adapters/`.
- [ ] 3. Implementar um adaptador por porta (contexto, papeis, auditoria, configuracoes, notificador).
- [ ] 4. Registrar os tokens do kit no modulo do Bot_Pan.
- [ ] 5. Testes unitarios dos adaptadores.

**Aceite**
- [ ] Compila e testes passam; nada alterado em `vendor/`.

**Reversao:** `git revert`.
**Nao fazer:** copiar logica do Bot_Pan para dentro do kit.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F2.S1.P2 - Sincronizar vendor em simulacao

| Campo | Valor |
|-------|-------|
| Depende de | K-F5.S1.P4 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** ver o que o `upgrade-into.sh` mudaria no Bot_Pan, sem gravar.

**Passos**
- [ ] 1. Rodar o script em modo simulacao apontando para o Bot_Pan de desenvolvimento.
- [ ] 2. Salvar a saida em `docs/05_progresso/`.
- [ ] 3. Conferir que so `vendor/maintenance-kit` e manifesto aparecem.
- [ ] 4. Pedir aprovacao do professor antes de `--apply`.

**Aceite**
- [ ] Saida revisada e aprovada.

**Reversao:** nao se aplica (simulacao).
**Nao fazer:** `--apply` sem aprovacao; nunca na VM067 antes do desenvolvimento.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F2.S1.P3 - Mesclar Prisma e migracao

| Campo | Valor |
|-------|-------|
| Depende de | BP-F2.S1.P2, BP-F0.S1.P5 |
| Risco | **Alto** (banco) |
| Situacao previa | Fluxo de migracao do Bot_Pan A CONFIRMAR (P-05) |

**Objetivo:** adicionar as tabelas `mnt_*` ao schema do Bot_Pan, sem tocar nas existentes.

**Passos**
- [ ] 1. Confirmar como o banco do Bot_Pan foi criado (migracoes ou `db push`). Se nao ha historico, **parar** e propor baseline (como foi feito no Samu).
- [ ] 2. Conferir se algum nome (`MntFailure`, etc.) ja existe no schema.
- [ ] 3. Em copia: colar os modelos `core` e `permissions`; `npx prisma validate` e `npx prisma format`.
- [ ] 4. `npx prisma migrate dev --create-only --name add_maintenance_kit` (apenas em desenvolvimento).
- [ ] 5. LER o SQL gerado: so pode haver `CREATE TABLE`/`CREATE INDEX`/`CREATE TYPE` de objetos `mnt_*` e `Mnt*`.
- [ ] 6. Mostrar o SQL ao professor e esperar aprovacao.
- [ ] 7. Aplicar em desenvolvimento; `npx prisma migrate status`.
- [ ] 8. Para a VM: backup (BP-F0.S1.P5), depois `migrate deploy` somente com ordem escrita.

**Aceite**
- [ ] SQL so cria objetos do kit.
- [ ] `migrate status` limpo em desenvolvimento.

**Reversao:** restaurar o backup; apagar a pasta da migracao ainda nao aplicada.
**Nao fazer:** `migrate reset`; editar migracao ja aplicada; aplicar na VM sem backup.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F2.S1.P4 - Instrumentar fora do caminho do panico

| Campo | Valor |
|-------|-------|
| Depende de | BP-F2.S1.P1, BP-F2.S1.P3 |
| Risco | **Alto** |
| Situacao previa | A CONFIRMAR |

**Objetivo:** capturar falhas sem interferir no disparo do panico.

**Passos**
- [ ] 1. LER o caminho do panico (da requisicao do app ate o primeiro SMS) e listar os pontos.
- [ ] 2. Capturar falhas em um filtro global de excecoes, **depois** da resposta ao usuario.
- [ ] 3. Chamadas do kit: assincronas, com timeout curto, dentro de `try/catch`, sem `await` no caminho critico.
- [ ] 4. Teste: kit lancando erro nao altera a resposta do panico.
- [ ] 5. Teste: kit lento (simulado) nao aumenta a latencia do panico.

**Aceite**
- [ ] Os dois testes passam.

**Reversao:** `git revert`; feature flag para desligar o kit (preferencial).
**Nao fazer:** colocar o guard de permissao em rotas de panico.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## BP-F2.S1.P5 - Teste de carga do panico (antes e depois)

| Campo | Valor |
|-------|-------|
| Depende de | BP-F2.S1.P4 |
| Risco | Medio (carga) |
| Situacao previa | A CONFIRMAR |

**Objetivo:** provar que o kit nao piora o tempo de resposta.

**Passos**
- [ ] 1. Rodar em **desenvolvimento**, nunca na VM com usuarios reais.
- [ ] 2. Medir a latencia (p50 e p95) do disparo **sem** o kit (commit anterior). SMS simulado.
- [ ] 3. Medir **com** o kit, mesma carga.
- [ ] 4. Registrar as duas tabelas no resumo.

**Aceite**
- [ ] Diferenca da latencia dentro do limite definido pelo professor (propor 5 %).

**Reversao:** desligar a feature flag.
**Nao fazer:** disparar SMS real; testar na VM em horario de operacao.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

---

# PARTE III - PLANO A SAMU (C 10554, R 72)

Pasta na VM067: `~/deploys/samu-operacional` (CONFIRMADO). Desenvolvimento: `~/projetos/samu-operacional`.
Backend em container: `samu_operacional_backend_prod`; banco: `samu_operacional_postgres_prod`.

## SM-F0.S1.P1 - Bloco G e curl em /docs e /uploads/

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo (so leitura) |
| Situacao previa | A CONFIRMAR |

**Objetivo:** verificar a exposicao real da VM.

**Passos**
- [ ] 1. `cd ~/deploys/samu-operacional`
- [ ] 2. `grep -E '^(NODE_ENV|ENABLE_SWAGGER)=' .env .env.prod 2>/dev/null`
- [ ] 3. `curl -s -o /dev/null -w "samu docs: %{http_code}\n" http://172.21.31.167:3700/docs`
- [ ] 4. `curl -s -o /dev/null -w "samu uploads: %{http_code}\n" http://172.21.31.167:3700/uploads/`
- [ ] 5. Registrar os resultados na tabela do checklist da secao 7 do pacote.

**Aceite**
- [ ] Valores e codigos HTTP registrados.

**Reversao:** nao se aplica.
**Nao fazer:** imprimir o `.env` inteiro.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P2 - Postgres 5533 so em 127.0.0.1

| Campo | Valor |
|-------|-------|
| Depende de | SM-F0.S1.P4 |
| Risco | **Medio** |
| Situacao previa | CONFIRMADO `0.0.0.0:5533` |

**Objetivo:** restringir o banco ao proprio host.

**Passos**
- [ ] 1. Perguntar ao professor se alguem acessa o banco de fora da VM. Se sim, parar.
- [ ] 2. Lembrar: o `migrate status` na VM usa `localhost:5533`; continua funcionando com `127.0.0.1`.
- [ ] 3. `grep -n "5533" docker-compose*.yml`; backup do arquivo (`.bak`).
- [ ] 4. Alterar para `"127.0.0.1:5533:5432"`.
- [ ] 5. `docker compose config`.
- [ ] 6. Janela combinada; recriar so o servico do banco (nome real, sem `<>`).
- [ ] 7. Conferir `docker ps` (porta em `127.0.0.1`; backend `healthy`).
- [ ] 8. `npx prisma migrate status` ainda deve dizer "up to date".

**Aceite**
- [ ] Banco so em `127.0.0.1`; backend `healthy`; `migrate status` limpo.

**Reversao:** restaurar o `.bak` e recriar o servico.
**Nao fazer:** `docker compose down -v`.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P3 - ENABLE_SWAGGER=false e NODE_ENV=production

| Campo | Valor |
|-------|-------|
| Depende de | SM-F0.S1.P1, SM-F0.S1.P4 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** fechar a documentacao da API e usar o modo de producao.

**Passos**
- [ ] 1. Backup do arquivo de ambiente usado pelo compose (`cp .env.prod .env.prod.bak`; nao colar o conteudo).
- [ ] 2. Definir `ENABLE_SWAGGER=false` e `NODE_ENV=production`.
- [ ] 3. Variavel de ambiente so vale apos **recriar** o contêiner: `docker compose up -d --force-recreate <servico-do-backend>` (nome real, sem `<>`).
- [ ] 4. Aguardar `healthy` no `docker ps`.
- [ ] 5. `curl ... /docs` deve dar `404`.
- [ ] 6. Testar login e uma chamada simples no sistema.

**Aceite**
- [ ] `/docs` responde `404`; sistema funcional.

**Reversao:** restaurar o `.bak` e recriar o contêiner.
**Nao fazer:** apenas `docker restart` (nao recarrega variaveis).

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P4 - Backup do banco da VM

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo |
| Situacao previa | Contêiner `samu_operacional_postgres_prod` CONFIRMADO |

**Objetivo:** copia de seguranca antes das mudancas.

**Passos**
- [ ] 1. `mkdir -p ~/backups`
- [ ] 2. `docker exec samu_operacional_postgres_prod sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB"' > ~/backups/samu_vm_$(date +%Y%m%d_%H%M).sql`
- [ ] 3. `ls -la ~/backups` (tamanho maior que zero) e `head -n 5` do arquivo.

**Aceite**
- [ ] Arquivo valido e maior que zero.

**Reversao:** apagar o arquivo.
**Nao fazer:** commitar o backup.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P5 - Trocar senha padrao do seed

| Campo | Valor |
|-------|-------|
| Depende de | SM-F0.S1.P1 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR (no desenvolvimento a senha era `admin`) |

**Objetivo:** garantir que nenhum usuario `@samu.local` use a senha padrao.

**Passos**
- [ ] 1. `grep -q -E '^SEED_DEFAULT_ADMIN_PASSWORD=admin$' .env .env.prod 2>/dev/null && echo "ATENCAO" || echo "ok"`
- [ ] 2. Se "ATENCAO" ou se o seed rodou na VM: trocar a senha pelo **proprio sistema** (funcao de alterar senha), nunca por SQL manual.
- [ ] 3. Gerar senha forte fora do chat; nao registrar o valor em nenhum arquivo.
- [ ] 4. Trocar tambem o valor de `SEED_DEFAULT_ADMIN_PASSWORD` no ambiente.
- [ ] 5. Conferir que o seed nao imprime a senha nos logs; se imprimir, abrir tarefa de correcao.

**Aceite**
- [ ] Login com a senha antiga falha; com a nova funciona.

**Reversao:** redefinir a senha pelo sistema.
**Nao fazer:** escrever a senha em README, commit, log ou nesta lista.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P6 - Remover credencial do README publico

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo |
| Situacao previa | README cita `admin@samu.local / admin` |

**Objetivo:** nao publicar credencial padrao.

**Passos**
- [ ] 1. `grep -rn "admin@samu.local" --include="*.md" .`
- [ ] 2. Trocar por "consulte o responsavel" ou instrucao para definir a senha pelo ambiente.
- [ ] 3. Commit: "docs: remove credencial padrao".
- [ ] 4. Informar ao professor que o valor continua no historico do git.

**Aceite**
- [ ] Nenhuma ocorrencia nos `.md` atuais.

**Reversao:** `git revert`.
**Nao fazer:** reescrever o historico sem decisao do professor.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P7 - trust proxy

| Campo | Valor |
|-------|-------|
| Depende de | leitura de `docker/frontend` |
| Risco | Medio (afeta o IP gravado e limite de requisicoes) |
| Situacao previa | A CONFIRMAR (provavel 2) |

**Objetivo:** fazer o backend enxergar o IP real do usuario.

**Passos**
- [ ] 1. `ls docker/frontend` e `grep -n -E 'location|proxy_pass|X-Forwarded|X-Real' docker/frontend/* | head -n 30`.
- [ ] 2. Contar os intermediarios: Nginx externo (CONFIRMADO em `docker/proxy/samu_operacional.conf`) + Nginx do frontend (a confirmar que envia `X-Forwarded-For`). O numero e o valor de `trust proxy`.
- [ ] 3. Apresentar a contagem ao professor e esperar aprovacao.
- [ ] 4. No `main.ts`, definir `trust proxy` com esse numero (via instancia Express do Nest).
- [ ] 5. Teste: com cabecalho `X-Forwarded-For` simulado, `req.ip` deve ser o IP do cliente, nao o do proxy.
- [ ] 6. Comparar com o `trust proxy 1` do Bot_Pan e anotar se a cadeia dele e diferente.

**Aceite**
- [ ] IP gravado na auditoria e o do cliente, em teste.

**Reversao:** `git revert`.
**Nao fazer:** `trust proxy true` (confia em qualquer cabecalho e permite falsificar o IP).

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P8 - unhandledRejection e uncaughtException

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Medio |
| Situacao previa | A CONFIRMAR (busca global nunca entregue) |

**Objetivo:** registrar falhas que escapam do tratamento normal.

**Passos**
- [ ] 1. `grep -rn -E "unhandledRejection|uncaughtException" apps/backend/src` e registrar o resultado.
- [ ] 2. Em `main.ts`, adicionar `process.on('unhandledRejection', ...)` e `process.on('uncaughtException', ...)`.
- [ ] 3. Log em JSON, sem dados pessoais, com tipo do erro e primeira linha da pilha.
- [ ] 4. Em `uncaughtException`: registrar e terminar com codigo 1 (estado indefinido), **se** o compose reinicia o contêiner. Confirmar a politica de reinicio (`restart:`) antes.
- [ ] 5. Teste manual em desenvolvimento: provocar uma rejeicao e ver o log.

**Aceite**
- [ ] Rejeicao provocada gera log; contêiner reinicia como esperado.

**Reversao:** `git revert`.
**Nao fazer:** engolir `uncaughtException` e continuar rodando.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P9 - Destino de /uploads/ publico

| Campo | Valor |
|-------|-------|
| Depende de | SM-F0.S1.P1 |
| Risco | Medio |
| Situacao previa | `main.ts` serve `uploads/public` sem autenticacao (CONFIRMADO no codigo de desenvolvimento) |

**Objetivo:** decidir o que pode ser publico.

**Passos**
- [ ] 1. Listar o que existe em `uploads/public` na VM (nomes e tipos, **nao abrir** conteudos): `docker exec samu_operacional_backend_prod ls -la uploads/public 2>/dev/null | head`.
- [ ] 2. Perguntar ao professor quais arquivos devem ser publicos.
- [ ] 3. Se nada precisa ser publico: remover o `useStaticAssets`; se parte precisa: separar em pasta propria e autenticar o resto.
- [ ] 4. Teste: `curl` em arquivo privado deve dar `401/403/404`.

**Aceite**
- [ ] Decisao registrada; teste conforme a decisao.

**Reversao:** `git revert`.
**Nao fazer:** apagar arquivos da VM.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S1.P10 - Decidir .glpi/kit.yaml e code-workspace

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo |
| Situacao previa | CONFIRMADO: `M .glpi/kit.yaml` e `?? src/sigs/deploys-integrados.code-workspace` na VM |

**Objetivo:** nao deixar a VM com alteracoes sem dono.

**Passos**
- [ ] 1. `git diff .glpi/kit.yaml` (so leitura) e mostrar ao professor.
- [ ] 2. Decisao: [ ] comitar  [ ] descartar  [ ] manter local (via `.git/info/exclude`).
- [ ] 3. Para o `.code-workspace`: provavel arquivo de editor; sugerir `.git/info/exclude` ou `.gitignore`.
- [ ] 4. Executar a decisao. Se for descartar: salvar copia antes (`cp`).

**Aceite**
- [ ] `git status -sb` limpo ou so com itens deliberados.

**Reversao:** restaurar a copia.
**Nao fazer:** `git checkout .` ou `git clean -fd` sem decisao.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S2.P1 - Baseline init (ja feita)

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo |
| Situacao previa | CONFIRMADO na VM: `Database schema is up to date!` (migracao `20261209180000_init`) |

**Objetivo:** registrar a baseline como concluida.

**Passos**
- [ ] 1. Anexar a saida do `migrate status` da VM ao resumo.
- [ ] 2. Opcional: `docker exec samu_operacional_postgres_prod sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "select migration_name, finished_at from _prisma_migrations order by 1 desc limit 5"'`.
- [ ] 3. Confirmar `finished_at` preenchido.

**Aceite**
- [ ] Evidencia anexada.

**Reversao:** nao se aplica.
**Nao fazer:** rodar qualquer comando de migracao.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S2.P2 - Trocar db:push por migrate

| Campo | Valor |
|-------|-------|
| Depende de | SM-F0.S2.P1 |
| Risco | Medio |
| Situacao previa | `setup:dev` usa `db:push` (CONFIRMADO no desenvolvimento) |

**Objetivo:** alinhar scripts ao fluxo de migracoes.

**Passos**
- [ ] 1. LER `package.json` do backend e os scripts `setup:dev`, `db:push`.
- [ ] 2. Em desenvolvimento: `setup:dev` passa a usar `prisma migrate dev`.
- [ ] 3. Em producao: `prisma migrate deploy`, executado **manualmente** apos backup.
- [ ] 4. Remover ou renomear `db:push` para evitar uso acidental (por exemplo `db:push:unsafe`).
- [ ] 5. Testar `setup:dev` em banco vazio descartavel, nunca no banco real.

**Aceite**
- [ ] Banco vazio sobe com todas as tabelas via migracoes.

**Reversao:** `git revert`.
**Nao fazer:** automatizar `migrate deploy` no boot do contêiner sem decisao do professor.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F0.S2.P3 - Documentar fluxo de migracao

| Campo | Valor |
|-------|-------|
| Depende de | SM-F0.S2.P2 |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR |

**Objetivo:** documento curto para quem faz mudancas no banco.

**Passos**
- [ ] 1. Criar `docs/migracoes.md` com: criar migracao, revisar SQL, backup, aplicar, verificar, reverter.
- [ ] 2. Incluir aviso: nunca `db push` ou `migrate reset` em ambiente com dados.
- [ ] 3. Incluir o historico: baseline `20261209180000_init`.

**Aceite**
- [ ] Documento revisado pelo professor.

**Reversao:** apagar o arquivo.
**Nao fazer:** incluir senhas ou IPs internos.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F1.S1.P1 - Adaptadores do Samu

| Campo | Valor |
|-------|-------|
| Depende de | K-F1.S1.P1 a P5 |
| Risco | Medio |
| Situacao previa | `HubAclUserGrant`, `UserRole`, `request-id.middleware.ts` e `snap/plantao-alert.service.ts` existem (informado) |

**Objetivo:** ligar as portas do kit aos servicos do Samu, fora do `vendor`.

**Passos**
- [ ] 1. LER ACL (`HubAclUserGrant`, `HubAclPanel`), `request-id.middleware.ts` e `plantao-alert.service.ts`.
- [ ] 2. Criar `apps/backend/src/maintenance-adapters/`.
- [ ] 3. **Papeis:** mapear a mesa `MNT` e as acoes (`ABRIR`, `LER`, `CRIAR`, `ATUALIZAR`, `EXCLUIR`) para as permissoes do kit. Mapeamento escrito e aprovado antes de codar.
- [ ] 4. **Contexto:** `requestId` vem do middleware existente. Se nao houver `AsyncLocalStorage`, propor criar (tarefa a parte).
- [ ] 5. **Notificador:** adaptar o `plantao-alert.service.ts` como `AlertChannel`.
- [ ] 6. Testes unitarios.

**Aceite**
- [ ] Compila; testes passam; nenhuma tabela de permissao duplicada.

**Reversao:** `git revert`.
**Nao fazer:** presumir que o papel `MANUTENCAO` da frota da acesso as falhas.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F1.S1.P2 - Sincronizar vendor em simulacao

| Campo | Valor |
|-------|-------|
| Depende de | K-F5.S1.P4 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** ver o que o `upgrade-into.sh` mudaria no Samu, sem gravar.

**Passos**
- [ ] 1. Rodar em simulacao no Samu de desenvolvimento.
- [ ] 2. Salvar a saida em `docs/05_progresso/`.
- [ ] 3. Conferir que `.glpi/manutencao/registro-codigos.json`, `escala.json` e `historico/` **nao** aparecem como alterados (dados locais do produto).
- [ ] 4. Aprovacao do professor antes de `--apply`.

**Aceite**
- [ ] Saida revisada e aprovada.

**Reversao:** nao se aplica.
**Nao fazer:** `--apply` sem aprovacao; nunca na VM antes do desenvolvimento.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F1.S1.P3 - Mesclar Prisma e gerar NOVA migracao

| Campo | Valor |
|-------|-------|
| Depende de | SM-F1.S1.P2, SM-F0.S1.P4 |
| Risco | **Alto** (banco) |
| Situacao previa | Baseline `init` CONFIRMADA |

**Objetivo:** adicionar as tabelas `mnt_*` por uma migracao nova, sem alterar a `init`.

**Passos**
- [ ] 1. Conferir se nomes `Mnt*` ja existem no `schema.prisma`.
- [ ] 2. Em copia: colar os modelos; `npx prisma validate`; `npx prisma format`.
- [ ] 3. `npx prisma migrate dev --create-only --name add_maintenance_kit` (so em desenvolvimento).
- [ ] 4. LER o SQL: so objetos `mnt_*` e `Mnt*`. Qualquer `ALTER` ou `DROP` em tabela existente: **parar**.
- [ ] 5. Mostrar o SQL ao professor e esperar aprovacao.
- [ ] 6. Aplicar em desenvolvimento; `npx prisma migrate status`.
- [ ] 7. Na VM: backup (SM-F0.S1.P4) e depois `npx prisma migrate deploy`, com ordem escrita; em seguida `migrate status`.

**Aceite**
- [ ] `migrate status` limpo em desenvolvimento **e** na VM.
- [ ] Migracao `init` intacta (hash igual).

**Reversao:** restaurar o backup; apagar a pasta da migracao nao aplicada.
**Nao fazer:** editar a `init`; `migrate reset`; `db push`.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F1.S1.P4 - Propagar requestId ao Bot_Pan

| Campo | Valor |
|-------|-------|
| Depende de | SM-F1.S1.P1 |
| Risco | Medio |
| Situacao previa | Cliente em `production/bot-pan-api.client.ts` (informado) |

**Objetivo:** o mesmo `requestId` aparecer nos dois sistemas.

**Passos**
- [ ] 1. LER `bot-pan-api.client.ts` e como o Bot_Pan le o cabecalho de correlacao.
- [ ] 2. Enviar o `requestId` do Samu em um cabecalho (por exemplo `X-Request-Id`), confirmando o nome que o Bot_Pan aceita.
- [ ] 3. Se o Bot_Pan nao aceitar, propor mudanca la como tarefa separada.
- [ ] 4. Cada produto mantem o proprio `requestId`; o recebido vira campo de correlacao (`parentRequestId`).
- [ ] 5. Teste com chamada simulada.

**Aceite**
- [ ] Logs dos dois lados mostram o identificador correlacionado.

**Reversao:** `git revert`.
**Nao fazer:** enviar dados pessoais no cabecalho.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## SM-F1.S1.P5 - Validar vinculo Samu -> Bot_Pan

| Campo | Valor |
|-------|-------|
| Depende de | SM-F1.S1.P4 |
| Risco | Medio |
| Situacao previa | M2M nos dois sentidos (informado); nao validado de ponta a ponta |

**Objetivo:** provar que a integracao funciona com autenticacao `client_credentials` (credenciais de cliente maquina a maquina).

**Passos**
- [ ] 1. Em desenvolvimento: executar uma chamada Samu -> Bot_Pan simulada, **sem** acionar SMS real.
- [ ] 2. Conferir cache e renovacao do token.
- [ ] 3. Provocar falha (Bot_Pan fora do ar) e conferir que o Samu nao cai.
- [ ] 4. Repetir na VM somente com autorizacao e horario combinado.

**Aceite**
- [ ] Chamada com sucesso; falha tratada sem derrubar o Samu.

**Reversao:** nao se aplica (teste).
**Nao fazer:** disparar panico real para testar.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

---

## 4. Portao de decisao entre fases

| Condicao | Resultado |
|----------|-----------|
| K-F2.S2.P1 e K-F5.S1.P4 = Passou | Portao **aberto** para adocao nos produtos (BP-F2 e SM-F1) |
| SM-F0.S1.P2, P3, P5 = Passou | Seguranca basica da VM concluida |
| BP-F0.S1.P3 e P5 = Passou | Seguranca basica do Bot_Pan concluida |
| BP-F2.S1.P5 = Passou | Liberado levar o kit ao Bot_Pan da VM |
| Qualquer tarefa de **risco Alto** = Falhou | Parar e pedir decisao do professor |

### Decisao do professor

- Data / hora: _______________
- Decisao: [ ] Sim  [ ] Sim com pendencias  [ ] Nao
- Pendencias aceitas: _______________
- Assinatura / registro: _______________

### Bloqueios (se portao fechado)

| Tarefa | O que falhou | Proximo passo |
|--------|--------------|---------------|
| | | |

## 5. Ordem sugerida de execucao

1. SM-F0.S1.P1, BP-F0.S1.P1, BP-F0.S1.P2 (so leitura).
2. Backups: SM-F0.S1.P4 e BP-F0.S1.P5.
3. Seguranca: SM-F0.S1.P3, P5, P6 e BP-F0.S1.P4; depois SM-F0.S1.P2 e BP-F0.S1.P3.
4. Codigo de seguranca: SM-F0.S1.P7, P8, P9 e P10.
5. Em paralelo: BP-F1.S1.P1 e P2.
6. Plano K: F0, F1, F2, F3, F4 e F5.
7. Adocao: SM-F1 e BP-F2 (simulacao, copia, depois VM).

## 6. Registro rapido da execucao

| Campo | Valor |
|-------|-------|
| Data de inicio do plano | |
| Agente utilizado (modelo/versao) | |
| Quem supervisionou | |
| Commit inicial Samu / Bot_Pan / Toolkit | 1d77784 (Samu, CONFIRMADO) / ? / ? |
| Tarefas concluidas / total | __ / 55 |
| Tarefas com Contornado (listar) | |
| Link/sessao docs (opcional) | |