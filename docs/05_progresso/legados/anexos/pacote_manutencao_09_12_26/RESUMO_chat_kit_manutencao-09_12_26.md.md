# Resumo do chat: Kit de Manutenção (Toolkit, Bot_Pan, Samu-operacional)

> Data: 09/12/2026 · Responsável: Professor Ricardo
> Fontes: este chat e o PDF "Chat kit de manutenção" (resumo comprimido).
> Foco: resultados corrigidos, questões resolvidas e decisões tomadas. Pendências ao final.

---

## 1. Resumo executivo

- O objetivo é criar um **kit de manutenção** (corretiva, preventiva e preditiva) no `toolkit-agentes-skills`, adotado por **Bot_Pan** e **Samu-operacional**.
- O kit é distribuído por cópia sincronizada (`vendor`) com o script `upgrade-into.sh`. Os produtos adaptam o kit por **portas e adaptadores**, sem editar o código do kit.
- O banco do Samu foi **alinhado ao histórico de migrações** na máquina de desenvolvimento e na VM067. Isso foi **comprovado** por saída de comando.
- Os dois produtos rodam na VM067 e estão **saudáveis**. Foram entregues o **Pacote v0.1** e o **arquivo de procedimentos com 55 tarefas**.
- Nenhum código do kit foi escrito ou testado ainda. Tudo o que está nos planos é proposta.

---

## 2. Questões resolvidas, com evidência

| # | Questão | Resultado | Evidência |
|---|---------|-----------|-----------|
| 1 | O banco do Samu estava sincronizado com o histórico de migrações? | **Sim**, nos dois ambientes | `migrate status`: "Database schema is up to date!" (VM, banco `samu_operacional`) |
| 2 | A migração recriada (`20261209180000_init`) estava aplicada? | Estava **pendente** no desenvolvimento e foi resolvida pelo professor | `migrate status` mostrou pendente; depois o professor informou sincronismo |
| 3 | Desenvolvimento e VM estão na mesma versão? | **Sim** | Commit `1d77784` nas duas saídas de `git log` |
| 4 | Samu e Bot_Pan rodam na VM067? | **Sim** | `docker ps`: backends e frontends `_prod` e `bot_pan_*`, backends `healthy` |
| 5 | Qual máquina é o ambiente público (IP 172.21.31.167)? | **VM067**, e não a máquina de desenvolvimento | `hostname -I` e prompt `ricardodavid@VM067` |
| 6 | Há proxy na frente do Samu? | **Sim**, um Nginx externo | `docker/proxy/samu_operacional.conf`: repassa para `127.0.0.1:3701` com `X-Forwarded-For` |
| 7 | Redis e OSRM estão expostos? | **Não**, só em `127.0.0.1` | `docker ps` |
| 8 | Os bancos estão expostos? | **Sim**, em `0.0.0.0` (portas 5532 e 5533) | `docker ps` na VM |
| 9 | Há alteração local não versionada na VM? | **Sim** | `git status`: `M .glpi/kit.yaml` e `?? ...code-workspace` |
| 10 | O `MaintenanceTag` compete com o kit? | **Não**, ele é integrado ao kit como localizador de falhas | Decisão do professor |

---

## 3. Correções de rumo feitas durante o chat

| # | O que estava errado | Correção |
|---|--------------------|----------|
| 1 | O IP 172.21.31.167 foi tratado como "ambiente público" sem dono definido. | Ele pertence à **VM067**. Os achados antes rebaixados como "só desenvolvimento" **voltaram a valer** na VM. |
| 2 | O `docker exec` usou o nome `samu_operacional`, que não existe. | O nome correto do banco é **`samu_operacional_postgres_prod`**. O `migrate status` já bastava para provar o sincronismo. |
| 3 | O bloco C do Bot_Pan falhou porque o caminho foi digitado como texto literal `<pasta-do-Bot_Pan>`. | Regra: nunca usar `<...>` nos comandos. O bloco continua pendente, na pasta real. |
| 4 | O Prisma pedia "aplicar" a migração. Em banco que já tem tabelas, `migrate dev` ou `deploy` poderia falhar ou propor recriar o banco. | Caminho seguro: backup, `migrate diff`, depois `migrate resolve --applied`. Nada de `db push` ou `reset` com dados. |
| 5 | O código `F0.S1.P1` se repetia nos três planos. | Prefixos novos: **`K-`** (toolkit), **`BP-`** (Bot_Pan), **`SM-`** (Samu). |
| 6 | A urgência de segurança estava como "imediata" para tudo. | O professor informou que a VM está em **produção, mas a operação é de teste**. A urgência caiu, mas não zerou: os repositórios são públicos e os bancos estão em `0.0.0.0`. |
| 7 | O pacote citava "ver seção 5.3" para os cuidados de mescla do Prisma. | A referência correta é a **seção 5.4** do pacote. |
| 8 | Informação "tudo está igual" sem prova. | Foi separado o que é **INFORMADO** do que é **CONFIRMADO**. Depois o Bloco H trouxe a prova. |

---

## 4. Decisões aprovadas

| # | Decisão | Situação |
|---|---------|----------|
| 1 | Empacotamento em `packages/maintenance-kit/`, sincronizado para `vendor/` | Aprovada |
| 2 | Código em `vendor` **não se edita** no produto | Aprovada |
| 3 | Letra **`s`** (serviço/backend) no padrão dos códigos | Aprovada |
| 4 | Promover `MaintElement`, `maint-codes.ts` e `maint-code-toggle` ao toolkit | Aprovada |
| 5 | Pasta canônica de progresso: `docs/05_progresso/` | Aprovada |
| 6 | Cada produto mantém o próprio `requestId`; ele é correlacionado nas chamadas entre sistemas | Aprovada |
| 7 | Permissões por usuário, separadas por produto, sem chave estrangeira para `User` | Aprovada |
| 8 | O fluxo de pânico do Bot_Pan **não pode ser bloqueado nem atrasado** pelo kit | Regra inegociável |
| 9 | O kit nunca derruba a operação do produto (falha é engolida e registrada) | Regra inegociável |

Padrão atual do código do elemento: `^[pqjmecs][a-z]{2,4}[0-9]{1,2}$`. Exemplo de uso da letra nova (citado no PDF): `sbotp1`.

---

## 5. Arquitetura consolidada

### 5.1 Peças do kit

| Peça | Função |
|------|--------|
| Portas (interfaces) | `MntContextPort`, `MntRolesPort`, `MntAuditPort`, `MntSettingsPort`, `MntNotifierPort` |
| Núcleo (`core`) | Captura de falhas, impressão digital, deduplicação, outbox, classificação por `falhas.yaml` |
| Permissões | `MntGrant` (revogação lógica), `MntAudit`, guard NestJS |
| Preventiva e preditiva | Agenda por elemento, alertas de vencimento, tendência por janela |
| Distribuição | `upgrade-into.sh` com mapa de vendor, manifesto SHA-256 e semente de arquivos locais |

### 5.2 Tabelas propostas (não testadas)

`mnt_failure`, `mnt_occurrence`, `mnt_outbox`, `mnt_schedule`, `mnt_config`, `mnt_grant` e `mnt_audit`. Todas têm prefixo `mnt_`, e os enums têm prefixo `Mnt`.

### 5.3 Padrões de resiliência

- **Outbox** (caixa de saída): o evento é gravado no banco antes do envio ao GLPI. Se o GLPI estiver fora do ar, o envio é repetido depois.
- **Anti-spam**: um e-mail por erro a cada 30 minutos, com resumo consolidado depois (conforme o PDF).
- **Deduplicação**: a impressão digital evita abrir vários chamados para o mesmo problema.

---

## 6. Fórmulas citadas no PDF

### 6.1 Impressão digital (fingerprint)

$$Fingerprint = SHA256(Modulo \parallel Tipo \parallel MensagemNormalizada \parallel LocalNoCodigo)$$

Onde:
- **SHA256** (*Secure Hash Algorithm 256 bits*): função que transforma um texto em um código de tamanho fixo.
- **$$\parallel$$**: concatenação (junção de textos).
- **Módulo**: parte do sistema onde o erro ocorreu.
- **Tipo**: classe do erro.
- **Mensagem normalizada**: mensagem sem IDs e datas que variam.
- **Local no código**: arquivo e função de origem.

### 6.2 Taxa de repetição

$$\lambda = \frac{N}{\Delta t}$$

Onde:
- **$$\lambda$$** (lambda): taxa de repetição, em ocorrências por hora.
- **$$N$$**: número de ocorrências observadas.
- **$$\Delta t$$** (delta t): intervalo de tempo observado, em horas.

### 6.3 Escore Z (anomalia)

$$z = \frac{x - \mu}{\sigma}$$

Onde:
- **$$z$$**: distância, em desvios-padrão, entre a medida atual e a média.
- **$$x$$**: contagem de falhas na última hora.
- **$$\mu$$** (mi): média histórica.
- **$$\sigma$$** (sigma): desvio-padrão histórico.
- Regra do PDF: se $$z > 3$$, gera alerta preditivo (anomalia estatística).

### 6.4 Número de Prioridade de Risco

$$NPR = S \times O \times D$$

Onde:
- **NPR**: Número de Prioridade de Risco, da metodologia **FMEA** (*Failure Mode and Effects Analysis*, análise dos modos de falha e seus efeitos).
- **$$S$$**: severidade.
- **$$O$$**: ocorrência.
- **$$D$$**: detecção.

---

## 7. Divergências entre o PDF e este chat (decidir)

| # | Tema | PDF | Chat | Sugestão |
|---|------|-----|------|----------|
| 1 | Fases do Plano K | F1 Fundação, F2 Núcleo, F3 Notificações, F4 Permissões, F5 Inteligência | F0 Preparação, F1 Portas, F2 Núcleo, F3 Permissões, F4 Preventiva/Preditiva, F5 Distribuição | Escolher **uma** numeração e atualizar o arquivo de procedimentos |
| 2 | Lacunas L1 a L5 | Persistência, processo, workers, e-mail, GLPI | O pacote usa **L10** (SMS duplicado) e **L11** (evento vencido sem alerta) | Unificar a numeração |
| 3 | `trust proxy` | Ação definida: valor 2 | Valor 2 é **provável**; falta ler `docker/frontend` | Manter "a confirmar" até a leitura |
| 4 | Swagger | "Ativo em produção" | **Não comprovado** na VM; falta o `curl` em `/docs` | Rodar o checklist antes de afirmar |
| 5 | Senha do seed | "Pode estar padrão" | Mesma incerteza; só havia `admin` no ambiente de desenvolvimento | Verificar na VM |
| 6 | Contexto assíncrono | Cita `AsyncLocalStorage` nos módulos | O Samu **não** tem (só `request-id.middleware.ts`) | Confirmar por produto |
| 7 | Rejeições não tratadas | Lacuna "sem captura" | Busca global **nunca entregue** | Rodar o `grep` em cada produto |

---

## 8. Pendências abertas

| ID | Pendência | Bloqueia |
|----|-----------|----------|
| P-01 | Chamado C e projeto R do toolkit | Registro no GLPI |
| P-02 | Leitura do Bot_Pan na pasta correta (inclui estado de migrações) | Plano A do Bot_Pan |
| P-03 | Checklist de segurança da VM (`/docs`, `/uploads/`, `.env`, senha do seed) | Sessão 0 |
| P-04 | Leitura de `docker/frontend` para fechar o `trust proxy` | `SM-F0.S1.P7` |
| P-05 | Fluxo de migração do Bot_Pan (histórico ou `db push`?) | `BP-F2.S1.P3` |
| P-06 | Validar o vínculo Samu para Bot_Pan de ponta a ponta | `SM-F1.S1.P5` |
| P-07 | Testar `upgrade-into.sh` em clone, primeiro em simulação | Adoção do kit |
| P-08 | Restringir Postgres 5532 e 5533 a `127.0.0.1` | Segurança da VM |
| P-09 | Decidir `.glpi/kit.yaml` modificado e `.code-workspace` na VM | VM limpa |
| P-10 | Backups da VM (Samu e Bot_Pan) | Qualquer mudança de banco |

---

## 9. Entregas já produzidas

| Entrega | Conteúdo |
|---------|----------|
| Pacote de Manutenção v0.1 | Plano K, dois Planos A, fragmento Prisma, prompt do Cursor, checklist da VM |
| `DP_procedimentos_tarefas_manutencao-09_12_26.md` | **55 tarefas** (25 K, 12 BP, 18 SM) com caixas, início/fim e resultado Passou/Falhou/Contornado |

## 10. Próximos passos sugeridos

1. Resolver as divergências da seção 7 (principalmente numeração de fases).
2. Rodar o checklist de segurança da VM (P-03) e a leitura do Bot_Pan (P-02).
3. Fazer backups (P-10) antes de qualquer mudança em banco.
4. Escrever as cinco portas em TypeScript, com testes (`K-F1.S1.P1` a `P5`).
5. Testar o `upgrade-into.sh` em clone (P-07).