---
id: GUI-016
tipo: guia
titulo: Padrão de identificação de elemento
codigo: F1.S2.P1
status: aprovado
versao: 1.2.0
data: 2026-12-10
autor: Ricardo
classificacao: publico
---

# Padrão de identificação de elemento

## Forma
O código casa com `^[pqjmecs][a-z]{2,4}[0-9]{1,2}$`.

1. Uma letra de tipo, minúscula, dentre `p`, `q`, `j`, `m`, `e`, `c` e `s`.
2. De duas a quatro letras minúsculas.
3. Um ou dois dígitos.

## Tipos
| Letra | Tipo |
|---|---|
| `p` | painel |
| `q` | quadro |
| `j` | janela |
| `m` | modal |
| `e` | formulário |
| `c` | componente |
| `s` | serviço |

## Exemplos
| Código | Leitura |
|---|---|
| `ppain1` | painel |
| `qkart1` | quadro |
| `jmain1` | janela |
| `mavis1` | modal |
| `eform1` | formulário |
| `ccomp1` | componente |
| `sapi1` | serviço |

Não casam com a forma: `pain1` (sem letra de tipo), `eformul1` (cinco letras no meio), `PPain1` (maiúsculas), `xapi1` (letra de tipo fora da lista).

## Exibição
O checkbox "Exibir código de identificação para manutenção nos elementos do sistema." controla a exibição. A classe `exibir-codigos-manutencao` no `body` tem o mesmo efeito. O CSS põe um espaço antes do código. Esse espaço não entra no HTML.

No bloco comum, o `span.maint-tag` é o primeiro filho e o código ocupa a primeira linha, acima do texto. Em `fieldset`, o span vem logo depois do `legend`. Em `bool-check`, a linha do código fica acima do checkbox. Em `ajuda-icone`, o código fica ao lado do botão.

Painel (`elemento-painel`) e casca (`elemento-casca`: menu, mapa, coluna, barra de abas) mantêm o código no canto inferior esquerdo da área visível. O span é o último filho e a faixa de baixo fica reservada para ele não cobrir a última linha.

## Aposentadoria
O código de um elemento aposentado permanece associado a esse elemento. Ele não é atribuído a outro. As mesmas letras e os mesmos dígitos não formam um código novo.

## Artefatos do kit
Skill, agente e script deste kit usam a letra `c`, a mesma do componente. A forma do código não muda. O trecho de duas a quatro letras distingue o artefato.

| Código | Leitura |
|---|---|
| `cskil1` | skill do kit |
| `cagte1` | agente do kit |
| `cscr1` | script do kit |
