# Anexo - Tarefas K-F4.S3 (manutencao adaptativa e perfectiva)

> Complemento do arquivo `DP_procedimentos_tarefas_manutencao-09_12_26.md`.
> Segue o Protocolo do agente (secao 2 daquele arquivo). Em caso de conflito, vale o protocolo.
> Status: **aplicado no template em 10/12/2026, com recorte.**
> Entrou no núcleo puro: as cinco naturezas, o desempate, `distribuir` e o radar que só avisa.
> Ficou de fora, de propósito: enum Prisma, outbox, agendador e migração em produto.
> A decisão está em `docs/02_arquitetura/adr/adr_001_classificacao_manutencao.md`.
> Ao incluir estas tarefas, o total passa de 55 para **58** (K: 28, BP: 12, SM: 18).

## 1. Painel de acompanhamento

| ID | Titulo | Feito |
|----|--------|:-----:|
| K-F4.S3.P0 | Regra de classificacao dos tipos de manutencao | [ ] |
| K-F4.S3.P1 | Campo MntKind (enum) e uso em agenda e chamados | [ ] |
| K-F4.S3.P2 | Radar adaptativo com dependencias.yaml | [ ] |

## 2. Regra de classificacao (proposta para o professor aprovar em P0)

| Tipo | Quando usar | Exemplo |
|------|-------------|---------|
| CORRECTIVE | Houve falha ocorrida | Duplicidade de SMS |
| PREVENTIVE | Acao por calendario ou criterio, sem falha | Revisao periodica do elemento |
| PREDICTIVE | Acao disparada por tendencia ou anomalia nos dados | Previsao de disco cheio |
| ADAPTIVE | Ha **prazo ou imposicao externa** (versao, certificado, API, lei) | Migracao do Prisma 7 |
| PERFECTIVE | Melhoria voluntaria, sem falha e sem imposicao externa | Reduzir latencia |

Regra de desempate: se existe prazo ou imposicao externa, e ADAPTIVE. Se houve falha, e CORRECTIVE. Se nenhuma das duas, PERFECTIVE.

---

## K-F4.S3.P0 - Regra de classificacao dos tipos de manutencao

| Campo | Valor |
|-------|-------|
| Depende de | nada |
| Risco | Baixo |
| Situacao previa | A CONFIRMAR (regra da secao 2 e proposta) |

**Objetivo:** fixar por escrito como cada trabalho e classificado, para o campo `MntKind` ser consistente.

**Passos**
- [ ] 1. Apresentar a tabela da secao 2 ao professor.
- [ ] 2. Registrar ajustes e a decisao em `docs/05_progresso/`.
- [ ] 3. Criar `docs/adr/ADR-002-classificacao-manutencao.md` com: Contexto, Decisao, Casos de fronteira, Consequencias.
- [ ] 4. Incluir 3 casos de fronteira com a decisao tomada (exemplo: trocar `db push` por `migrate`).

**Aceite**
- [ ] ADR aprovado pelo professor.

**Reversao:** apagar o arquivo.
**Nao fazer:** codar antes da aprovacao.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F4.S3.P1 - Campo MntKind (enum) e uso em agenda e chamados

| Campo | Valor |
|-------|-------|
| Depende de | K-F4.S3.P0, K-F4.S1.P1 |
| Risco | Medio (altera o fragmento Prisma do kit) |
| Situacao previa | A CONFIRMAR |

**Objetivo:** classificar agendas e chamados por tipo de manutencao, permitindo medir a distribuicao do esforco.

**Passos**
- [ ] 1. LER o fragmento Prisma atual do kit e `MntSchedule`. Listar o que sera alterado e esperar confirmacao.
- [ ] 2. Adicionar ao fragmento:
  ```prisma
  enum MntKind {
    CORRECTIVE
    PREVENTIVE
    PREDICTIVE
    ADAPTIVE
    PERFECTIVE
  }
  ```
- [ ] 3. Adicionar o campo `kind MntKind @default(PREVENTIVE)` em `MntSchedule`.
- [ ] 4. Adicionar `kind` opcional em `MntFailure` (preenchido como `CORRECTIVE` na criacao automatica).
- [ ] 5. Incluir o tipo como etiqueta no payload enviado ao GLPI (campo de texto, sem dados pessoais).
- [ ] 6. Criar `core/kind-report.service.ts` com funcao pura que recebe uma lista de itens e devolve a contagem e o percentual por tipo.
- [ ] 7. `npx prisma validate` e `npx prisma format` **no pacote**, nunca em banco real.
- [ ] 8. Testes: contagem por tipo, lista vazia, tipo desconhecido rejeitado.

**Aceite**
- [ ] `prisma validate` sem erro.
- [ ] Testes passam.
- [ ] Valor padrao nao altera o comportamento existente.

**Reversao:** `git revert`.
**Nao fazer:** gerar ou aplicar migracao em produto nesta tarefa; a migracao entra em `BP-F2.S1.P3` e `SM-F1.S1.P3`, com backup e aprovacao.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

## K-F4.S3.P2 - Radar adaptativo com dependencias.yaml

| Campo | Valor |
|-------|-------|
| Depende de | K-F4.S3.P1, K-F4.S1.P2, K-F2.S1.P3 |
| Risco | Medio |
| Situacao previa | A CONFIRMAR |

**Objetivo:** avisar com antecedencia sobre mudancas externas com prazo (versao fora de suporte, certificado a vencer), sem atualizar nada sozinho.

**Passos**
- [ ] 1. Criar semente `templates/manutencao/dependencias.yaml` com formato de exemplo:
  ```yaml
  itens:
    - id: prisma
      tipo: DEPENDENCIA
      descricao: "Remocao de package.json#prisma no Prisma 7"
      prazo: "2027-06-30"   # exemplo; confirmar a data real
      impacto: ALTO
      avisarComDias: 60
    - id: certificado-pmf
      tipo: CERTIFICADO
      descricao: "Validade do certificado pmf.crt"
      prazo: "2027-01-15"   # exemplo; ler a data real do certificado
      impacto: ALTO
      avisarComDias: 30
  ```
- [ ] 2. Criar `adaptive/dependency-radar.service.ts` com funcao pura `evaluate(items, now)` que devolve, para cada item: dias restantes e estado (`OK`, `AVISAR`, `VENCIDO`).
- [ ] 3. Validar o arquivo: campo ausente, data invalida ou `impacto` desconhecido geram aviso no log e o item e ignorado (nunca excecao).
- [ ] 4. Tarefa periodica (reaproveitar o agendador de `K-F4.S1.P2`) que le o arquivo e enfileira alerta no outbox, **uma vez por item e por janela de aviso**.
- [ ] 5. O alerta e classificado com `kind = ADAPTIVE`.
- [ ] 6. Opcional, em tarefa separada: ler a data de validade de certificado com `openssl x509 -enddate -noout -in <arquivo>`. Nesta tarefa, o prazo vem so do YAML.
- [ ] 7. Testes: item dentro do prazo, item na janela de aviso, item vencido, YAML invalido, alerta nao repetido.

**Aceite**
- [ ] Item na janela gera um unico alerta.
- [ ] Item fora da janela nao gera alerta.
- [ ] Arquivo invalido nao derruba a rotina.
- [ ] Nenhuma dependencia e atualizada pelo kit.

**Reversao:** `git revert`.
**Nao fazer:**
- Executar `npm update`, `npm install` ou qualquer atualizacao automatica.
- Sobrescrever o `dependencias.yaml` local do produto no `upgrade-into.sh` (arquivo de dados do produto, igual ao `falhas.yaml`).
- Gravar datas inventadas: o agente deve marcar `# exemplo; confirmar` ate o professor informar a data real.

**Controle**
- Inicio: ____-__-__ __:__ | Fim: ____-__-__ __:__
- Resultado: [ ] Passou [ ] Falhou [ ] Contornado
- Observacao:

---

## 3. Ajustes necessarios no arquivo principal

| Onde | Ajuste |
|------|--------|
| Secao 3.1 (painel K) | Incluir as tres linhas da secao 1 deste anexo |
| Secao 2.1 do arquivo principal | Nenhum, as regras ja se aplicam |
| Tarefa `K-F5.S1.P1` | Incluir `dependencias.yaml` na lista de arquivos locais que o upgrade nunca sobrescreve |
| Tarefa `K-F5.S1.P4` | Incluir o `dependencias.yaml` na conferencia de arquivos locais intactos |
| Secao 6 (registro rapido) | Trocar "__ / 55" por "__ / 58" |
| Prisma nos produtos | `BP-F2.S1.P3` e `SM-F1.S1.P3` passam a incluir o enum `MntKind` na mescla |

## 4. Portao de decisao (acrescimo)

| Condicao | Resultado |
|----------|-----------|
| K-F4.S3.P0 = Passou | Libera K-F4.S3.P1 |
| K-F4.S3.P1 = Passou | Libera K-F4.S3.P2 e o painel de distribuicao por tipo |
| K-F4.S3.P2 = Falhou | Nao bloqueia a adocao do kit nos produtos (recurso complementar) |