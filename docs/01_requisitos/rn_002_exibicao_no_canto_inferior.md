---
id: RN-002
tipo: regra_negocio
titulo: Exibição sem cobrir o texto
codigo: F1.S1.P3
status: aprovado
versao: 1.1.0
data: 2026-12-02
autor: Ricardo
classificacao: publico
---

# Exibição sem cobrir o texto

## Enunciado
O código pode ser ocultado pelo checkbox. Quando aparece, um espaço do CSS vem antes dele e ele não cobre caption, hint, botão nem célula.

No bloco comum, o código fica na primeira linha do elemento. Em `fieldset`, logo depois do `legend`. Em `bool-check`, na linha acima do checkbox. Em `ajuda-icone`, ao lado do botão.

Em painel e em casca, o código fica no canto inferior esquerdo da área visível, com uma faixa reservada.

## Fonte
Solicitante, confirmação em 27/11/2026 (F1.S1.P3). A posição única no canto inferior foi substituída em 02/12/2026: o bloco comum passa para a primeira linha e o canto inferior permanece só em painel e casca.

## Exceções
Nenhuma além de painel (`elemento-painel`) e casca (`elemento-casca`).
