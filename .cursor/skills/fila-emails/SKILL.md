---
name: fila-emails
description: >-
  Enfileira e-mail com INSERT em Geral.dbo.Fila_Emails no SQL Server vm007.
  Use ao enviar e-mail, aviso de manutencao, alerta ou notificacao transacional.
---

# Skill: fila-emails

O envio nao usa SMTP. Um INSERT na fila deixa a procedure interna entregar a mensagem.

## Variaveis

Lidas do ambiente do processo. No deploy elas chegam do secret do Gitness que ja carrega o `.env` / `.env.prod` (`BOT_PAN_ENV_FILE`, `TESTE_SAMU_OPERACIONAL_ENV_FILE`, `SIGS_SAMU_ENV_FILE`). Nao gravar senha no Git.

| Variavel | Exemplo |
|----------|---------|
| `FILA_EMAILS_SERVER` | `vm007.franca.intranet` |
| `FILA_EMAILS_DATABASE` | `Geral` |
| `FILA_EMAILS_TABLE` | `Fila_Emails` |
| `FILA_EMAILS_USER` | usuario SQL |
| `FILA_EMAILS_PASSWORD` | senha SQL |
| `FILA_EMAILS_PORT` | `1433` (opcional) |
| `FILA_EMAILS_SISTEMA` | nome do sistema emissor |
| `FILA_EMAILS_RESPONSAVEL_NOME` | quem recebe o aviso de engano |
| `FILA_EMAILS_RESPONSAVEL_EMAIL` | e-mail desse responsável |

`FILA_EMAILS_SERVER` recebe o nome `vm007.franca.intranet`. Nao colocar o IP nessa variavel. O nome `vn007` nao resolve. A instancia responde `@@SERVERNAME=VM007`.

## Comando

```bash
scripts/fila-emails --destino pessoa@franca.sp.gov.br --assunto "[codigo] descricao" --mensagem "Texto"
scripts/fila-emails --destino a@franca.sp.gov.br --assunto "Aviso" --mensagem - --copia b@franca.sp.gov.br --anexo "//servidor/pasta/arquivo.pdf" <<'EOF'
linha 1
linha 2
EOF
```

## Colunas

Obrigatorias: `Email_Destino`, `Assunto`, `Mensagem`, `Data_Hora_Inclusao`.

Opcionais, so se houver valor: `Com_Copia`, `Com_Copia_Oculta`, `Anexo`.

Nenhuma outra coluna entra no INSERT. A procedure le o registro e preenche o restante. `Mensagem` aceita HTML simples (`<b>`, `<i>`, `<br>`). Texto puro ganha `<br>` nas quebras. `Anexo` e o caminho completo que o usuario SQL de `vm007` consegue ler.

Toda mensagem automatica recebe, no fim, o bloco em negrito `(ATENÇÃO:)` e `(Aviso de Confidencialidade:)`. O nome entre colchetes vem de `FILA_EMAILS_SISTEMA`. O contato do engano vem de `FILA_EMAILS_RESPONSAVEL_NOME` e `FILA_EMAILS_RESPONSAVEL_EMAIL`. Cada sistema emissor preenche os seus.

## Manutencao

O e-mail de aviso e de ordem de verificacao vai para o manutentor de ordem 1. As ordens 2 e 3 entram em `Com_Copia`. A mesma ordem define o responsavel do chamado no GLPI (`maintenanceGlpiUserId`).
