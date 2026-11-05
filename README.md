# mercado-cloud-2026

Levantamento do que o mercado pede para o primeiro cargo cloud de um profissional de infraestrutura Microsoft, em três mercados: Brasil, Alemanha e remoto internacional. Coleta em novembro de 2026.

| Arquivo | Conteúdo |
|---|---|
| `report.md` | Relatório por mercado: amostra, mínimo/típico/máximo, blocos e pesos, portões, visão de recrutadores, conclusões |
| `postings.csv` | 121 vagas (38 BR, 41 DE, 42 remoto), uma por linha, com URL |
| `blocks.json` | Por mercado: blocos com peso, prova no papel e na prática, frequências, e portões com teto |
| `sources.md` | Todas as fontes com URL, data de acesso e classe A a D |
| `scripts/` | Coleta (Gupy, Bundesagentur, Arbeitnow, Greenhouse, Himalayas), extração e contagem; `*_freq.txt` com a frequência de cada skill por senioridade |

Para recalcular: os scripts leem os JSON brutos de uma pasta `data/` (não versionada, gerada pelos scripts de coleta) e escrevem `postings.csv` e `blocks.json` com `node scripts/make_outputs.js <pasta do repo>`.
