---
name: gitness-secrets
description: >-
  Envia variaveis locais para os secrets de um space no Gitness (Bot_Pan ou
  SIGS/samu-operacional). Use ao atualizar secrets do Gitness, sincronizar
  .env com o space, ou gravar chave de mapa, GLPI e keystore no Gitness.
argument-hint: "bot-pan ou samu, e a raiz do repositorio."
---

# Skill: gitness-secrets

O Git nao envia secret. Quem grava e o script. Nao reimplementar o POST/PATCH no chat.

## Comando

Na raiz do toolkit, ou pelo wrapper do produto depois do `atualizar-kit`:

```bash
scripts/gitness-secrets --produto bot-pan --repo /caminho/Bot_Pan
scripts/gitness-secrets --produto samu --repo /caminho/samu-operacional
```

Conferencia sem gravar:

```bash
scripts/gitness-secrets --produto bot-pan --repo /caminho/Bot_Pan --dry-run
```

Se o wrapper ainda nao estiver no produto, o mesmo arquivo e:

`.cursor/skills/gitness-secrets/scripts/gitness_secrets.py`

no clone do toolkit (`~/projetos/toolkit-agentes-skills`).

## O que o manifesto cobre

| Produto | Space | Fonte |
|---------|-------|-------|
| `bot-pan` | `Bot_Pan` | `.env` do repo, mapas, GLPI, keystore, chave da Play e conta de recibos em `~/.secrets` |
| `samu` | `SIGS` | mapas e `.env.prod` em base64 (`TESTE_SAMU_OPERACIONAL_ENV_FILE` e `SIGS_SAMU_ENV_FILE`) |

A fila de e-mail (`FILA_EMAILS_SERVER`, `FILA_EMAILS_DATABASE`, `FILA_EMAILS_TABLE`, `FILA_EMAILS_USER`, `FILA_EMAILS_PASSWORD`, `FILA_EMAILS_SISTEMA`, `FILA_EMAILS_RESPONSAVEL_NOME`, `FILA_EMAILS_RESPONSAVEL_EMAIL`) fica no `.env` ou `.env.prod`. Esse arquivo ja sobe inteiro nos secrets `BOT_PAN_ENV_FILE`, `TESTE_SAMU_OPERACIONAL_ENV_FILE` e `SIGS_SAMU_ENV_FILE`. O processo le essas variaveis. Padrao municipal: servidor `vm007`, base `Geral`, tabela `Fila_Emails`.

Fora do manifesto, de proposito: `SSH_KEY` (nao ha chave privada nesta estacao), token do GHCR, `.env` de homologacao e a chave TLS curinga em `~/.secrets/PMF`. O script nao apaga secret que nao esteja no manifesto.

## Regras

- Token: `GITNESS_TOKEN` ou a credencial git de `gitness.franca.sp.gov.br`. Nao imprimir.
- Saida permitida: space, nome do secret, HTTP e tamanho em bytes.
- Valor vazio nao e enviado.
- Arquivo do manifesto ausente: parar, sem gravar o restante.
- Nao commitar `.env`, keystore, manifesto com valor ou saida do script.
