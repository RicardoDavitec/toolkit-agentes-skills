---

## id: OPS-001
tipo: operacao
titulo: Uso das ferramentas de manutenção continuada
chamado: "16531"
status: rascunho
versao: 0.1.0
data: 2026-12-16
autor: Ricardo
classificacao: interno

# Uso das ferramentas de manutenção continuada

Este texto é para quem usa o computador no dia a dia e vai cuidar dos sistemas com as ferramentas do template. Cada palavra técnica aparece primeiro em linguagem comum.

## 1. A ideia em uma frase

Cada pedaço importante da tela tem uma plaquinha com um código, como `ppain1`. Quando algo quebra, quando uma data se aproxima ou quando o disco enche, o registro cita essa plaquinha. Assim a pessoa seguinte acha o lugar certo sem adivinhar.

As cinco formas de cuidado usam a mesma plaquinha. Não são cinco programas.

| Forma | Em uma frase | Exemplo |
|---|---|---|
| Corretiva | Já quebrou. | A tela de alerta não abre. |
| Preventiva | A data ou o limite deste pedaço chegou, e nada quebrou ainda. | A revisão marcada deste formulário venceu. |
| Preditiva | A tendência mostra que vai faltar espaço. | O disco enche em poucos dias. |
| Adaptativa | Uma regra de fora mudou: lei, certificado, versão ou serviço de outro sistema. | O certificado do site vence no mês que vem. |
| Perfectiva | Melhoria escolhida, sem pane e sem data obrigatória. | Deixar um botão mais claro. |

Se duas formas parecem valer ao mesmo tempo, vale a primeira desta lista: regra de fora, pane, tendência, data do próprio pedaço, melhoria.

## 2. Dois computadores

| Computador | O que é | O que se faz nele |
|---|---|---|
| Estação | O computador em que você abre o projeto e edita | Marcar plaquinha, conferir tela, melhorar texto |
| Servidor | A máquina que fica ligada e guarda os sistemas. Nesta instalação é `172.21.31.167` | Medir o disco todo dia e ler as datas de fora |

O site que o usuário abre não mede o disco. A medição é um comando no servidor, fora da página.

## 3. Antes de começar

Você precisa de três coisas:

1. A pasta do projeto aberta (Bot_Pan ou SAMU Operacional, por exemplo).
2. Python 3, para os comandos da estação.
3. Node 22, só no servidor, para disco e datas de fora.

Se o Python não estiver instalado, a mensagem é: `Python 3 nao encontrado`. Se o Node não estiver, a mensagem é: `Node nao encontrado`.

Abra o terminal na pasta do projeto. Os comandos abaixo pressupõem isso. No Windows, o mesmo comando único existe em PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/manutencao/manutencao.ps1 varrer .
```

`-ExecutionPolicy Bypass` vale só para essa execução.

## 4. A plaquinha

O código tem uma letra, algumas letras e um ou dois números. Exemplo: `ppain1`. A primeira letra diz o tipo. A letra `s` é serviço.

Na tela, a plaquinha fica num elemento com a classe `elemento` e num texto curto com a classe `maint-tag`. Quem opera o sistema só vê esse código se ligar a opção na configuração. Quem não liga, usa a tela normal.

O cadastro das plaquinhas fica no arquivo `.glpi/manutencao/registro-codigos.json`. Atualizar o template não apaga essa pasta.

## 5. Na estação

### 5.1 Ver o que já tem plaquinha

```bash
scripts/manutencao/manutencao.sh varrer .
```

O ponto final significa “esta pasta”. A lista mostra códigos que já estão no projeto. Código 2 no fim do comando: a pasta não existe.

### 5.2 Achar telas que ainda não têm plaquinha

```bash
scripts/manutencao/manutencao.sh inventar .
```

O comando sugere. Não grava sozinho. Uma pessoa confirma antes de incluir no cadastro.

### 5.3 Conferir se a plaquinha está no lugar

```bash
scripts/manutencao/manutencao.sh colocar .
```

Se algo estiver fora do lugar, o comando termina com erro. Espaço dentro da plaquinha é erro. O espaço que se vê na tela vem do visual, não de um espaço digitado.

### 5.4 Conferir o cadastro

```bash
scripts/manutencao/manutencao.sh validar .glpi/manutencao/registro-codigos.json --raiz .
```

Recusa código com formato errado, código repetido e caminho de arquivo que não existe. Um código aposentado não volta a ser usado.

### 5.5 Publicar a tabela para leitura

```bash
scripts/manutencao/manutencao.sh tabela .glpi/manutencao/registro-codigos.json --saida docs/04_operacao/manutencao/tabela-mapeamento.md
```

Rode a conferência do cadastro antes. A tabela só organiza o que já está válido.

### 5.6 Trazer um mapa antigo

```bash
scripts/manutencao/manutencao.sh migrar --origem mapa.json --destino .glpi/manutencao/registro-codigos.json --raiz .
```

Sem a palavra `--apply`, o comando só mostra o que mudaria. Com `--apply`, grava o cadastro. Não mexe na escala nem no histórico.

## 6. No servidor

Faça isto na máquina que hospeda o sistema, na pasta do projeto, não dentro do recipiente do site. Lá dentro o disco que se vê não é o disco da máquina, e a anotação diária se perderia quando o recipiente fosse recriado.

### 6.1 Primeira vez: disco

Copie o exemplo e ajuste a lista de discos para os discos reais da máquina:

```bash
cp .glpi/manutencao/capacidade.example.json .glpi/manutencao/capacidade.json
```

O exemplo olha o disco principal `/`, ignora discos temporários e guarda uma anotação por dia em `.glpi/manutencao/capacidade-amostras.json`.

### 6.2 Todo dia: prever o disco

```bash
scripts/manutencao/manutencao.sh prever --config .glpi/manutencao/capacidade.json
```

Coloque esse comando na agenda da máquina, uma vez por dia. A previsão só firma depois de cinco dias de anotação.

| Número no fim | Significado | O que fazer |
|---|---|---|
| 0 | Segue o curso | Nada de urgente |
| 2 | Algum disco está crítico ou a conta mostra que ficará crítico | Abrir chamado e avisar quem administra a máquina |
| 1 | Não conseguiu ler o disco ou o arquivo de configuração | Não é falta de espaço. Confira o arquivo e se o Node está instalado |

Crítico, no exemplo: disco em 90%, ou a conta mostra esse ponto em 7 dias. O aviso começa 30 dias antes.

### 6.3 Datas de fora

Copie o exemplo e troque as datas de mentira pelas datas reais (certificado, versão, lei):

```bash
cp .glpi/manutencao/dependencias.example.yaml .glpi/manutencao/dependencias.yaml
scripts/manutencao/manutencao.sh radar --arquivo .glpi/manutencao/dependencias.yaml
```

Cada item responde `OK`, `AVISAR` ou `VENCIDO`. O comando não renova certificado, não instala programa e não altera o arquivo. O mesmo aviso de um estado aparece uma vez.

Isto é adaptativa: a data vem de fora do pedaço da tela. A preventiva é a data ou o limite do próprio pedaço, registrada no cuidado daquele código, não neste arquivo.

## 7. Quando algo quebra ou quando você melhora

Não há comando de “corretiva” nem de “perfectiva” para rodar no servidor.

Pane: abra o chamado com o título `[código] descrição curta`. Exemplo: `[ppain1] tela de alerta não abre`. A triagem lê esse código e fica na sessão de corretiva. As outras sessões ficam dispensadas, com a frase do porquê.

Melhoria voluntária: o mesmo título, e uma frase do que melhorou. Sem código válido ou sem essa frase, o registro da melhoria não entra.

Regra de fora que também causou pane continua adaptativa. A regra de fora vem primeiro.

## 8. O ciclo, sem pressa

1. Triagem: ler o código no título e escolher uma forma.
2. Fazer só essa forma.
3. Fechar: anotar o que foi feito e citar o chamado.

Nesta versão, nenhum comando abre o chamado sozinho. A pessoa abre.

## 9. O que fica em outros textos

O manual não copia esses documentos. Eles continuam no tipo de cada um.

| Se você procura | Onde está |
|---|---|
| Por que existem cinco formas | `docs/02_arquitetura/adr/adr_001_classificacao_manutencao.md` |
| O significado das palavras do código | `docs/01_requisitos/glo_001_manutencao_por_codigo.md` |
| O que foi feito num dia | `docs/05_progresso/geral/` |
| Chamado e fases no GLPI | `docs/06_glpi/` |
| Comandos técnicos, lista completa | `scripts/manutencao/README.md` |

## 10. Conferência rápida

- [ ] O comando foi dado na pasta do projeto.
- [ ] Plaquinha nova só entrou no cadastro depois de uma pessoa confirmar.
- [ ] A medição de disco roda no servidor, uma vez por dia, fora do recipiente do site.
- [ ] As datas do radar são as datas reais, não as do exemplo.
- [ ] Chamado de pane ou de melhoria começa com `[código]`.

## Reversão

Apagar uma plaquinha da tela não apaga o histórico do chamado. Para desfazer uma cópia de configuração feita na primeira vez, restaure o arquivo anterior de `capacidade.json` ou `dependencias.yaml`. Não apague `capacidade-amostras.json` se quiser manter a previsão: sem as anotações dos dias anteriores, a conta recomeça.

## Contatos e última validação

Chamado do template: 16531. Validar de novo quando o comando único ganhar ou perder um subcomando (`varrer`, `inventar`, `validar`, `tabela`, `colocar`, `migrar`, `prever`, `radar`).
