# Pacote de Manutenção v0.1

> Substituído em 10/12/2026 pelo plano `kit_manutencao_replicavel-10_12_26-09_06.md`.
> Esta proposta não foi executada. O núcleo vigente é genérico e replicável por `upgrade-into.sh`.

**Data:** 09/12/2026
**Responsável:** Professor Ricardo
**Status geral:** PROPOSTA. Nada deste pacote foi executado nem testado.

## 0. Como ler este pacote

### 0.1 Identificadores

| Projeto | Chamado C (GLPI) | Projeto R (GLPI) | Repositório |
|---|---:|---:|---|
| Bot_Pan | 15817 | 12 | RicardoDavitec/Bot_Pan |
| Samu-operacional | 10554 | 72 | RicardoDavitec/samu-operacional |
| Toolkit (kit de manutenção) | **a definir** | **a definir** | RicardoDavitec/toolkit-agentes-skills |

GLPI (Gestão Livre de Parque de Informática) é o sistema de chamados. O Toolkit ainda não tem C nem R. Veja a pendência P-01.

### 0.2 Padrão dos códigos de tarefa

Formato: `F{fase}.S{sessão}.P{passo}`.
- **F** (fase): bloco grande de trabalho.
- **S** (sessão): conjunto de passos feitos juntos.
- **P** (passo): ação única e reversível.

A letra `s` (serviço) no código do elemento de manutenção foi **aprovada**. O padrão exato fica em `maint-codes.ts`, que será promovido ao toolkit. Não inventei o formato aqui.

### 0.3 Legenda de situação

| Marca | Significado |
|---|---|
| CONFIRMADO | Vi a evidência (saída de comando) |
| INFORMADO | O professor disse, mas não vi a saída |
| A CONFIRMAR | Hipótese ainda não verificada |

### 0.4 Regras de segurança do processo

1. Primeiro ler, depois alterar.
2. Nunca colar segredos. Usar `<oculto>`.
3. Backup antes de qualquer mudança de banco ou de arquivo de configuração.
4. Simulação (*dry-run*) antes de `--apply`.
5. Todo passo tem caminho de reversão escrito.
6. O fluxo de pânico do Bot_Pan **não pode ser bloqueado nem atrasado** pelo kit.

---

## 1. Situação comprovada (linha de base)

| Item | Situação | Evidência |
|---|---|---|
| Samu e Bot_Pan rodam na VM067 (IP 172.21.31.167) | CONFIRMADO | `docker ps` |
| Backends saudáveis (`healthy`) | CONFIRMADO | `docker ps` |
| Banco do Samu na VM sincronizado com 1 migração (`init`) | CONFIRMADO | `migrate status` |
| VM e desenvolvimento no mesmo commit `1d77784` | CONFIRMADO | `git log` nas duas |
| Postgres Samu (5533) e Bot_Pan (5532) publicados em `0.0.0.0` | CONFIRMADO | `docker ps` |
| Redis e OSRM só em `127.0.0.1` | CONFIRMADO | `docker ps` |
| Alteração local não versionada na VM (`.glpi/kit.yaml`, `*.code-workspace`) | CONFIRMADO | `git status` |
| Swagger ligado ou desligado na VM | **A CONFIRMAR** | Falta `curl` em `/docs` |
| Senha `admin` do seed ativa na VM | **A CONFIRMAR** | Falta o teste de igualdade |
| `NODE_ENV` e `ENABLE_SWAGGER` do `.env` da VM | **A CONFIRMAR** | Falta `grep` |
| `uploads/` acessível sem login | **A CONFIRMAR** | Código serve `/uploads/` publicamente; falta o `curl` |
| Valor correto de `trust proxy` no Samu (provável 2) | **A CONFIRMAR** | Falta ler `docker/frontend` |
| Como a migração foi aplicada na VM | INFORMADO | Resultado final é consistente |
| Estado do Bot_Pan (Swagger, `.env`, migrações) | **A CONFIRMAR** | O bloco C nunca rodou no repositório certo |

---

## 2. Plano K: toolkit (`maintenance-kit`)

**Objetivo:** criar um kit reutilizável de manutenção corretiva, preventiva e preditiva, adotado por cada produto por cópia sincronizada (`vendor`).

**Princípios**
- O código em `vendor` pertence ao kit e **não se edita no produto**.
- O produto adapta por **portas** (interfaces), configuração e adaptadores.
- O kit não conhece `AuditModule` nem `AppSettings` do Bot_Pan.
- Permissões por usuário, separadas por produto.

### Fase F0: preparação (sem código novo)

| Código | Tarefa | Reversão |
|---|---|---|
| F0.S1.P1 | Definir C e R do toolkit, ou registrar que ele é independente | Nenhuma (só registro) |
| F0.S1.P2 | Criar `docs/05_progresso/` no toolkit (pasta canônica) | Apagar a pasta |
| F0.S1.P3 | Criar a branch `feat/maintenance-kit` | Apagar a branch |
| F0.S1.P4 | Escrever o ADR (registro de decisão de arquitetura) da Opção 2 | Apagar o arquivo |

### Fase F1: contratos (portas)

| Código | Tarefa | Entrega |
|---|---|---|
| F1.S1.P1 | Porta `MntContextPort` (quem é o usuário, qual `requestId`) | Interface TypeScript |
| F1.S1.P2 | Porta `MntRolesPort` (o usuário tem a concessão X?) | Interface |
| F1.S1.P3 | Porta `MntAuditPort` (gravar auditoria) | Interface |
| F1.S1.P4 | Porta `MntSettingsPort` (ler configuração) | Interface |
| F1.S1.P5 | Porta `MntNotifierPort` (GLPI, e-mail) | Interface |

### Fase F2: núcleo `core`

| Código | Tarefa | Observação |
|---|---|---|
| F2.S1.P1 | Promover `MaintElement`, `maint-codes.ts` e `maint-code-toggle` ao toolkit | Decisão 2 aprovada |
| F2.S1.P2 | Captura de falhas com impressão digital (*fingerprint*) e deduplicação | Mensagem sanitizada, sem dados pessoais |
| F2.S1.P3 | Outbox (fila de saída) para GLPI e e-mail | Falha de envio nunca derruba a operação |
| F2.S1.P4 | Classificação de criticidade por `falhas.yaml` | Semente em `templates/manutencao/` |
| F2.S2.P1 | Testes unitários do núcleo | Jest |

### Fase F3: módulo `permissions`

| Código | Tarefa |
|---|---|
| F3.S1.P1 | Concessões por usuário (`MntGrant`) com revogação lógica |
| F3.S1.P2 | Auditoria de concessão e revogação (`MntAudit`) |
| F3.S1.P3 | Guard (barreira) NestJS que consulta `MntRolesPort` |

### Fase F4: preventiva e preditiva

| Código | Tarefa | Observação |
|---|---|---|
| F4.S1.P1 | Agenda preventiva por elemento (`MntSchedule`) | Intervalo em dias |
| F4.S1.P2 | Alertas de vencimento | Cobre também o caso "evento vencido sem alerta" |
| F4.S2.P1 | Preditiva simples: taxa de falhas por janela e tendência | Estatística básica, sem IA no início |

### Fase F5: distribuição

| Código | Tarefa | Observação |
|---|---|---|
| F5.S1.P1 | Alterar `upgrade-into.sh`: `KIT_VENDOR_MAP`, manifesto SHA-256 e semente | Proposta já entregue; **testar em clone** |
| F5.S1.P2 | Tratar diferença de `sha256sum` (Linux) e `shasum -a 256` (macOS) | Detectar a ferramenta disponível |
| F5.S1.P3 | Corrigir `DEPRECATED_TEMPLATES` | Conforme a proposta |
| F5.S1.P4 | Rodar em modo simulação, depois com `--apply` em clone | Só então nos produtos |
| F5.S1.P5 | Versionar o kit (SemVer: 0.1.0) e gerar changelog | |

### Critérios de aceite do Plano K
- O kit compila sem importar nada dos produtos.
- Testes do núcleo passam.
- `upgrade-into.sh` em simulação lista só o que mudaria, sem gravar.
- Nenhum segredo no repositório.

---

## 3. Plano A: Bot_Pan (C 15817, R 12)

**Contexto:** ele roda em produção, com operação em teste. O fluxo de pânico é crítico e não pode ser afetado.

### Sessão 0: leitura e segurança (nada de código)

| Código | Tarefa | Situação |
|---|---|---|
| F0.S1.P1 | Rodar o bloco de leitura do Bot_Pan **na pasta correta** (o bloco C anterior falhou por `<pasta-do-Bot_Pan>` literal) | Pendente |
| F0.S1.P2 | Verificar `NODE_ENV`, `ENABLE_SWAGGER` e `curl /docs` na porta 3690 | Pendente |
| F0.S1.P3 | Restringir Postgres 5532 a `127.0.0.1` | Pendente; depende do P1 |
| F0.S1.P4 | Remover o IP interno `172.21.31.167` do README público | Pendente |
| F0.S1.P5 | Backup do banco antes de qualquer mudança | Pendente |

### Correções independentes do kit (não esperam)

| Código | Tarefa | Observação |
|---|---|---|
| F1.S1.P1 | Corrigir duplicidade de SMS (L10) | Teste de regressão obrigatório |
| F1.S1.P2 | Alertar evento vencido sem alerta (L11) | Teste obrigatório |

### Adoção do kit

| Código | Tarefa | Observação |
|---|---|---|
| F2.S1.P1 | Criar os adaptadores: contexto, papéis, auditoria (usando `AuditModule`) e configurações (usando `AppSettings`) | Ficam **fora** do `vendor` |
| F2.S1.P2 | Sincronizar o kit para `vendor/maintenance-kit` em **simulação** | Depois do F5.S1.P4 do Plano K |
| F2.S1.P3 | Mesclar o fragmento Prisma e gerar a migração | **Ver seção 5.3** |
| F2.S1.P4 | Instrumentar fora do caminho do pânico (assíncrono, com limite de tempo) | Falha do kit não pode propagar |
| F2.S1.P5 | Teste de carga curto do pânico antes e depois | Comparar latência |

### Critérios de aceite
- O tempo de resposta do fluxo de pânico não piora de forma mensurável.
- Se o kit falhar, a operação continua.
- Nenhuma edição dentro de `vendor`.

---

## 4. Plano A: Samu-operacional (C 10554, R 72)

### Sessão 0: segurança (VM067)

| Código | Tarefa | Situação |
|---|---|---|
| F0.S1.P1 | Rodar o bloco G na VM e os `curl` em `/docs` e `/uploads/` | Pendente |
| F0.S1.P2 | Postgres 5533 só em `127.0.0.1` | Pendente; evidência de `0.0.0.0` CONFIRMADA |
| F0.S1.P3 | `ENABLE_SWAGGER=false` e `NODE_ENV=production` na VM | Pendente; **A CONFIRMAR** o valor atual |
| F0.S1.P4 | Backup do banco da VM | Pendente |
| F0.S1.P5 | Se o seed usa `admin`, trocar a senha dos usuários `@samu.local` | Pendente; **A CONFIRMAR** |
| F0.S1.P6 | Remover a credencial `admin@samu.local / admin` do README público | Pendente |
| F0.S1.P7 | `trust proxy`: ler `docker/frontend`; provável valor 2 | Pendente |
| F0.S1.P8 | Capturar `unhandledRejection` e `uncaughtException` no `main.ts` | Pendente |
| F0.S1.P9 | Decidir o destino de `/uploads/` público (autenticar ou separar o que é público) | Pendente |
| F0.S1.P10 | Decidir sobre `.glpi/kit.yaml` modificado e o `.code-workspace` na VM | Pendente |

### Migrações

| Código | Tarefa | Situação |
|---|---|---|
| F0.S2.P1 | Baseline `20261209180000_init` | **Feita** (INFORMADO e CONFIRMADO pelo `migrate status` da VM) |
| F0.S2.P2 | Trocar `setup:dev` de `db:push` para `migrate dev`; produção usa `migrate deploy` | Pendente |
| F0.S2.P3 | Documentar o fluxo em `docs/` | Pendente |

### Adoção do kit

| Código | Tarefa |
|---|---|
| F1.S1.P1 | Adaptadores do Samu: contexto, papéis (`UserRole`), auditoria, configurações |
| F1.S1.P2 | Sincronizar o `vendor` em simulação |
| F1.S1.P3 | Mesclar o fragmento Prisma e gerar uma **nova** migração (não alterar a `init`) |
| F1.S1.P4 | Propagar o `requestId` nas chamadas ao Bot_Pan (`bot-pan-api.client.ts`) |
| F1.S1.P5 | Validar de ponta a ponta o vínculo Samu → Bot_Pan (token `client_credentials`) |

### Critérios de aceite
- Swagger fechado, banco fora de `0.0.0.0`, senha de seed não padrão.
- `migrate status` limpo em desenvolvimento **e** na VM.
- `requestId` aparece nos dois sistemas para a mesma chamada.

---

## 5. Fragmento Prisma revisado (NÃO TESTADO)

### 5.1 Princípios
- Tabelas com prefixo `mnt_`, enums com prefixo `Mnt`.
- **Sem chave estrangeira** para o usuário. Usa-se `userRef` (texto), porque cada produto tem seu modelo `User`.
- Dois arquivos lógicos: `core` e `permissions`.

### 5.2 `maintenance.core.prisma`

```prisma
enum MntSeverity {
  LOW
  MEDIUM
  HIGH
  CRITICAL
}

enum MntFailureStatus {
  OPEN
  ACKNOWLEDGED
  RESOLVED
  IGNORED
}

enum MntOutboxStatus {
  PENDING
  SENT
  FAILED
}

model MntFailure {
  id           String           @id @default(uuid())
  elementCode  String
  fingerprint  String
  severity     MntSeverity      @default(MEDIUM)
  status       MntFailureStatus @default(OPEN)
  message      String
  occurrences  Int              @default(1)
  firstSeenAt  DateTime         @default(now())
  lastSeenAt   DateTime         @default(now())
  requestId    String?
  metadata     Json?
  createdAt    DateTime         @default(now())
  updatedAt    DateTime         @updatedAt
  items        MntOccurrence[]

  @@unique([elementCode, fingerprint])
  @@index([status, severity])
  @@index([lastSeenAt])
  @@map("mnt_failure")
}

model MntOccurrence {
  id         String     @id @default(uuid())
  failureId  String
  failure    MntFailure @relation(fields: [failureId], references: [id], onDelete: Cascade)
  occurredAt DateTime   @default(now())
  requestId  String?
  context    Json?

  @@index([failureId, occurredAt])
  @@map("mnt_occurrence")
}

model MntOutbox {
  id            String          @id @default(uuid())
  kind          String
  payload       Json
  status        MntOutboxStatus @default(PENDING)
  attempts      Int             @default(0)
  nextAttemptAt DateTime        @default(now())
  lastError     String?
  createdAt     DateTime        @default(now())

  @@index([status, nextAttemptAt])
  @@map("mnt_outbox")
}

model MntSchedule {
  id           String    @id @default(uuid())
  elementCode  String    @unique
  intervalDays Int
  lastDoneAt   DateTime?
  nextDueAt    DateTime
  active       Boolean   @default(true)

  @@index([nextDueAt, active])
  @@map("mnt_schedule")
}

model MntConfig {
  key       String   @id
  value     Json
  updatedAt DateTime @updatedAt
  updatedBy String?

  @@map("mnt_config")
}
```

### 5.3 `maintenance.permissions.prisma`

```prisma
model MntGrant {
  id         String    @id @default(uuid())
  userRef    String
  permission String
  grantedBy  String
  grantedAt  DateTime  @default(now())
  revokedAt  DateTime?

  @@index([userRef, permission])
  @@map("mnt_grant")
}

model MntAudit {
  id       String   @id @default(uuid())
  actorRef String
  action   String
  target   String?
  at       DateTime @default(now())
  details  Json?

  @@index([actorRef, at])
  @@map("mnt_audit")
}
```

**Onde:**
- `elementCode`: código do elemento mantido (padrão de `maint-codes.ts`).
- `fingerprint`: impressão digital; resumo do tipo de falha que agrupa falhas iguais.
- `requestId`: identificador de correlação da requisição entre sistemas.
- `userRef`: referência textual ao usuário, sem chave estrangeira.
- `outbox` (caixa de saída): fila que guarda envios para tentar de novo.
- `@@map`: nome real da tabela no banco.

### 5.4 Cuidados na mescla (A CONFIRMAR)
1. Conferir se algum nome (`MntFailure` etc.) já existe nos schemas.
2. Rodar `npx prisma validate` e `npx prisma format` **em cópia**.
3. Gerar a migração com `migrate dev --create-only` e **ler o SQL** antes de aplicar.
4. Conferir se o SQL só cria tabelas `mnt_*`.
5. Aplicar primeiro em desenvolvimento e depois na VM, com backup.

---

## 6. Prompt para o Cursor (assistente de código)

```text
Você trabalhará no repositório indicado. Siga estas regras sem exceção.

CONTEXTO
- Kit: packages/maintenance-kit/ no toolkit-agentes-skills.
- Produtos: Bot_Pan e samu-operacional (NestJS 10.4.15, Prisma 6.19.1).
- O diretório vendor/maintenance-kit pertence ao kit. NÃO o edite no produto.
- Adaptações ficam em portas, configuração e adaptadores fora do vendor.

REGRAS
1. Comece SOMENTE LENDO. Liste os arquivos que pretende alterar e espere confirmação.
2. Nunca imprima, copie ou grave segredos (.env, tokens, senhas). Use <oculto>.
3. Não execute migrate deploy, migrate reset, db push, docker compose down ou
   comandos que apaguem dados.
4. Para o schema, use apenas "prisma validate", "prisma format" e
   "migrate dev --create-only". Mostre o SQL gerado antes de qualquer aplicação.
5. O fluxo de pânico do Bot_Pan NÃO pode ser bloqueado ou atrasado. Toda chamada
   do kit nesse fluxo deve ser assíncrona, com limite de tempo e sem propagar erro.
6. Falha do kit nunca derruba a operação do produto.
7. Faça mudanças pequenas, uma tarefa por commit, com teste correspondente.
8. Registre o progresso em docs/05_progresso/.
9. Ao terminar cada tarefa, informe: o que mudou, como testar e como reverter.
10. Se algo for ambíguo, pergunte. Não presuma.

TAREFA ATUAL: <código da tarefa, por exemplo F0.S1.P8>
```

---

## 7. Checklist de segurança da VM067

Todos os comandos abaixo **apenas leem**.

```bash
cd ~/deploys/samu-operacional
grep -E '^(NODE_ENV|ENABLE_SWAGGER)=' .env .env.prod 2>/dev/null
grep -q -E '^SEED_DEFAULT_ADMIN_PASSWORD=admin$' .env .env.prod 2>/dev/null && echo "ATENCAO: senha do seed e admin" || echo "senha do seed nao e admin"
curl -s -o /dev/null -w "samu docs: %{http_code}\n" http://172.21.31.167:3700/docs
curl -s -o /dev/null -w "samu uploads: %{http_code}\n" http://172.21.31.167:3700/uploads/
curl -s -o /dev/null -w "botpan docs: %{http_code}\n" http://172.21.31.167:3690/docs
ls docker/frontend
grep -n -E 'location|proxy_pass|X-Forwarded|X-Real' docker/frontend/* | head -n 30
```

| Item | Esperado | Resultado |
|---|---|---|
| Samu `/docs` | 404 | ☐ |
| Bot_Pan `/docs` | 404 | ☐ |
| `NODE_ENV` | production | ☐ |
| `ENABLE_SWAGGER` | false | ☐ |
| Senha do seed | não é `admin` | ☐ |
| Postgres 5532 e 5533 | `127.0.0.1` | ☐ |
| Backup do banco feito e com tamanho maior que zero | sim | ☐ |
| `.glpi/kit.yaml` e `.code-workspace` com decisão | sim | ☐ |

---

## 8. Pendências abertas

| ID | Pendência |
|---|---|
| P-01 | O toolkit precisa de chamado C e projeto R próprios? |
| P-02 | Bloco de leitura do Bot_Pan na pasta correta |
| P-03 | Resultado do checklist da seção 7 |
| P-04 | Valor final de `trust proxy` (leitura de `docker/frontend`) |
| P-05 | Fluxo de `migrate` do Bot_Pan (não verificado) |
| P-06 | Validar o vínculo Samu → Bot_Pan de ponta a ponta |
| P-07 | Testar o `upgrade-into.sh` em clone, primeiro em simulação |

## 9. Ordem sugerida
1. Seção 7 (só leitura) e P-02.
2. Sessão 0 de cada produto: fechar a segurança, porque custa pouco e reduz risco.
3. Correções L10 e L11 do Bot_Pan, em paralelo.
4. Plano K, fases F0 a F3.
5. Adoção do kit pelos produtos, com simulação, depois cópia e depois produção.