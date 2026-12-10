# 06_glpi — Integração GLPI

Gestão no GLPI pela hierarquia completa. Compatível com **qualquer instância GLPI**; preset default **`api-vscode-glpi`** (exemplos PMF Franca).

| Nível | Significado | Onde aparece |
|-------|-------------|--------------|
| **C** | Chamado ITIL (Ticket) | Só no cabeçalho; no GLPI, `tickets_id` |
| **R** | Projeto / requisição (Project raiz) | Só no cabeçalho; vínculo `Itil_Project`. Um R é um projeto |
| **F** | Fase `F1` a `F6` | Árvore do plano e ProjectTask (ou subprojeto) |
| **S** | Sessão `F#.S#` | ProjectTask |
| **P** | Tarefa `F#.S#.P#` (~2 h) | ProjectTask filha |

F1 Planejamento · F2 Implementação · F3 Testes internos · F4 Homologação · F5 Aprovação · **F6 Manutenção continuada**. A F6 não substitui a F5. Sessões já usadas nos produtos: F6.S1 Triagem, F6.S2 Corretiva, F6.S3 Adaptativa, F6.S4 Perfectiva, F6.S5 Preventiva, F6.S6 Codificação, F6.S7 Fechamento.

O recurso único de manutenção (rastreio por código, corretiva, preventiva e preditiva) é planejado na F1, implementado na F2 e usado de forma contínua na F6. O título do chamado de manutenção é `[código] descrição curta`.

## Documentos

| Documento | Conteúdo |
|-----------|----------|
| **[`GUIA_USO_INTEGRACAO_VSCODE_GLPI.md`](GUIA_USO_INTEGRACAO_VSCODE_GLPI.md)** | Roteiro: projeto novo ou projeto em andamento até a manutenção diária |
| **[`MANUAL_INTEGRACAO_GLPI.md`](MANUAL_INTEGRACAO_GLPI.md)** | Passo a passo + presets + assistentes |
| [`MANUAL_USO_GLPI.md`](MANUAL_USO_GLPI.md) | CLI, configs, skills, troubleshooting |
| [`INTEGRACAO_GLPI_GESTAO_PROJETOS.md`](INTEGRACAO_GLPI_GESTAO_PROJETOS.md) | Visão de gestão |
| [`HIERARQUIA_S_P_GLPI.md`](HIERARQUIA_S_P_GLPI.md) | Mapeamento plano ↔ ProjectTask |
| [`REAVALIACAO_VSCODE_GIT_GLPI.md`](REAVALIACAO_VSCODE_GIT_GLPI.md) | Gap VSCode ↔ Git ↔ GLPI |

## Instalação rápida

```bash
./scripts/install-glpi.sh
# ou
python3 scripts/install_glpi.py
```

## Ferramentas

- CLI: `tools/glpi/glpi` — inclui **`states discover`**
- Assistentes: `scripts/install-glpi.sh` · `scripts/install_glpi.py`
- Bootstrap: `scripts/bootstrap-into.sh` (`--preset=api-vscode-glpi|generic`)
- Secrets: `~/.secrets/GLPI-tokens.txt`

## Gitness

[PMF-Integracao_GLPI/pmf-dev-kit](https://gitness.franca.sp.gov.br/PMF-Integracao_GLPI/pmf-dev-kit)

**Autor:** Dr. Ricardo David — `AUTHORS.md` · Patrocínio: PMF — DTI · licença MIT (`LICENSE` na raiz)
