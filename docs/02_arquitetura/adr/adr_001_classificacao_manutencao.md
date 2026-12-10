---
id: ADR-001
tipo: adr
titulo: Cinco tipos de manutenção no núcleo puro
chamado: "16531"
status: rascunho
versao: 0.1.0
data: 2026-12-10
autor: Ricardo
classificacao: publico
---

# Cinco tipos de manutenção no núcleo puro

## Contexto

O recurso de manutenção já classificava corretiva, preventiva e preditiva em JavaScript puro, sem Prisma e sem nome de produto. O anexo `DP_tarefas_K-F4-S3_adaptativa_perfectiva-10_12_26.md.md` propõe incluir adaptativa e perfectiva, um enum no Prisma, etiqueta no GLPI e um radar de prazos externos.

O kit vigente deixa Prisma, outbox e agenda de fora desta versão. O núcleo não pode passar a depender de banco para classificar um trabalho.

## Decisão

O núcleo passa a reconhecer cinco naturezas: corretiva, preventiva, preditiva, adaptativa e perfectiva.

A classificação segue esta ordem:

1. Imposição externa (versão, certificado, API ou lei) é adaptativa, mesmo quando também houve falha.
2. Falha ocorrida, sem imposição externa, é corretiva.
3. Tendência ou anomalia nos dados é preditiva.
4. Prazo ou limiar do próprio elemento, sem imposição externa e sem falha, é preventiva.
5. Nenhuma das anteriores é perfectiva: melhoria voluntária.

O radar adaptativo lê um YAML do produto, devolve `OK`, `AVISAR` ou `VENCIDO` e não atualiza dependência nenhuma. Item inválido entra na lista de ignorados e não interrompe a rotina. O alerta de cada item sai uma vez por estado `AVISAR` ou `VENCIDO`. O arquivo `dependencias.yaml` do produto não é sobrescrito no upgrade. As datas do exemplo não são datas reais.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens |
|---|---|---|
| Enum Prisma `MntKind` e campo em agenda e falha, como no anexo | Mede o esforço no banco do produto | O núcleo deixaria de ser puro e a migração ficaria no template, contra o plano vigente |
| Tratar todo prazo como adaptativo | A regra de desempate do anexo fica numa frase só | A preventiva por calendário do elemento some |
| Agendador com outbox para o alerta | Dispara sozinho | Outbox está fora desta versão do kit |

## Consequências

O comando `radar` avisa e não instala nem atualiza pacote. A contagem por tipo fica na função `distribuir`, sem banco. Quem for medir o esforço no produto copia o nome da natureza para o chamado. A migração Prisma, se um produto a quiser, continua fora deste repositório.
