# Sessao 2026-12-10 — Catalogo e tipos de manutencao

## Sumario executivo

O kit passou a descrever a hierarquia C/R/F/S/P com a F6 de peso 0, um comando unico de manutencao e cinco naturezas (corretiva, preventiva, preditiva, adaptativa e perfectiva). O catalogo ficou em `docs/00_visao_geral/vis_001_catalogo_de_recursos.md`. A F4 de adocao nos produtos continua aberta.

## Commits da sessao

- `b60ed86` plano replicavel F1.S1.P1
- `fad13df` nucleo e sonda F2.S1.P1 e F2.S1.P2
- `e74d4e6` letra s no codigo F2.S1.P3
- `38791d4` copia para vendor F2.S1.P4
- `8f13be5` natureza, comando e F6 F2.S2.P1
- Este encerramento cobre F2.S2.P2 (catalogo) e F2.S2.P3 (adaptativa, perfectiva e radar)

## Problemas

- A primeira impressao do catalogo saiu em texto simples. A copia grafica, em PDF A4, foi reenviada a impressora Val.
- A F6 ainda nao foi semeada no GLPI deste repositorio. O `project.yaml` local segue com os ids de F1 a F5.

## Decisoes

- F6 entra na arvore com peso 0 e nao substitui a F5.
- Adaptativa vence quando ha imposicao externa, mesmo com falha. Prazo do proprio elemento continua preventiva. Melhoria voluntaria e perfectiva. Registro em `docs/02_arquitetura/adr/adr_001_classificacao_manutencao.md`.
- Prisma, outbox e agendador ficam fora desta versao. O radar so avisa e nao atualiza dependencia. O upgrade nao sobrescreve `dependencias.yaml` do produto.

## Proximas acoes

- F4.S1: adotar o kit no Bot_Pan e no Samu sem editar `vendor`.
- Semear a F6 no GLPI quando houver autorizacao para `--apply`.
- Anexo do registro no chamado e backup nao foram pedidos neste encerramento.
