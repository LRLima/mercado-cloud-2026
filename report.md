# Primeiro cargo cloud para perfil de infraestrutura Microsoft: Brasil, Alemanha e remoto

Data da coleta: novembro de 2026. Vagas publicadas entre maio e novembro de 2026. Arquivos de apoio: `postings.csv` (uma linha por vaga), `blocks.json` (blocos, pesos e portões), `sources.md` (fontes com classe A a D), `scripts/` (coleta e contagem).

**Como as frequências foram contadas.** Para cada vaga, o texto de requisitos foi separado em obrigatório e desejável (marcadores como "diferenciais", "desejável", "nice to have", "von Vorteil"). Cada skill foi contada por expressão regular nesse texto. Responsabilidades não entram na contagem. Senioridade foi lida do título; onde o título não dizia, foi inferida do texto e anotada em `observacoes`. Certificações, idioma e anos foram conferidos à mão contra o texto lido. Salário é sempre ordem de grandeza.

---

## 1. Brasil

**Amostra: 38 vagas lidas por inteiro** (8 júnior, 16 pleno, 14 sênior), 13 de empresas marcadas como elite (Itaú, Grupo Boticário, Sicredi, Volkswagen, Brasilprev, Méliuz, Dentsu, Stefanini). Fonte única: Gupy. Foram triados 147 títulos e descartados os de dados, Salesforce, SAP, segurança pura, vendas, gestão e facilities.

**Onde a amostra é fraca.** (1) Só Gupy: faltam LinkedIn, Indeed, Programathor e páginas de carreira de CI&T, Accenture, KPMG, Zup e TOTVS, que não publicam na Gupy. Consultorias grandes estão sub-representadas. (2) Júnior cloud é escasso: das 147 vagas triadas só 8 júnior tinham cloud ou M365 no texto, abaixo da meta de 10. (3) Nenhuma das 38 vagas informa salário. (4) Duas vagas sem nível no título foram lidas como pleno.

### Mínimo, típico e máximo por senioridade

| | Mínimo | Típico | Máximo |
|---|---|---|---|
| **Júnior** | Superior cursando, noção de cloud (qualquer), Linux ou Windows básico, rede básica (DNS, TCP/IP), ITIL noções | Somar monitoramento (Zabbix), AD e M365, troubleshooting, documentação | AWS na prática (EC2, VPC, IAM, CloudWatch), Terraform já no requisito (VIASOFT), espanhol obrigatório (Dedalus), turno noturno |
| **Pleno** | Experiência em infra, uma nuvem, rede e SO | Azure ou AWS em produção, scripting, CI/CD, containers; Terraform como desejável | Kubernetes avançado, Terraform, multicloud, 3 anos declarados (Motz), pós-graduação (Mercur), AWS SAA + M365 Admin + ITIL obrigatórias (Lanlink), inglês avançado (Dentsu) |
| **Sênior** | "Experiência sólida" em cloud corporativa e IaC | Terraform obrigatório, Kubernetes, Python, rede cloud (VNet, VPC, ExpressRoute), FinOps, Landing Zones | AZ-104/305/500 obrigatória (Sicredi), inglês fluente (Itaú), platform engineering (Backstage, Crossplane), liderança técnica |

### Frequências que mais mudam entre níveis (obrigatório)

Scripting 0% júnior, 69% pleno, 86% sênior. CI/CD 0%, 56%, 57%. IaC 0%, 25%, 64%. Containers 13%, 50%, 50%. Azure especificamente 13%, 75%, 57%. Estáveis: Identidade 50% em todos os níveis; Rede de 50% a 71%; Monitoramento de 50% a 64%. Certificação: qualquer certificação aparece como obrigatória em 11% das vagas e como desejável em 58%. Certificação com nome e obrigatória: 5% (2 de 38). AZ-104 aparece como desejável em 8%.

### Blocos e pesos (soma 100)

| Bloco | Peso | Obrig. | Desej. | Por que este peso |
|---|---|---|---|---|
| Cloud pública (Azure prioritário) | 16 | 79% | 16% | Bloco mais frequente; Azure sozinho 55% |
| Experiência em infra com título | 14 | 79% | 8% | Recrutadores pesam experiência acima de certificação na decisão final |
| Rede | 9 | 63% | 13% | Forte em todos os níveis |
| SO e virtualização | 9 | 58% | 11% | Base do júnior (63%) |
| Scripting e automação | 9 | 61% | 24% | Maior salto júnior para pleno |
| Identidade (Entra, AD, M365, IAM) | 8 | 50% | 11% | Estável; núcleo das vagas Microsoft |
| IaC | 8 | 34% | 26% | Diferencial para pleno, obrigatório no sênior |
| Monitoramento e SRE | 7 | 58% | 5% | Operação e sustentação |
| CI/CD e Git | 6 | 45% | 8% | Pleno em diante |
| Containers | 5 | 42% | 16% | Concentrado em DevOps e SRE |
| Segurança, governança e FinOps | 5 | 66% | 16% | Citado como item genérico, raramente decide |
| Inglês | 4 | 11% | 11% | Diferencial, exceto em empresa global |

O que conta "no papel" e "na prática" para cada bloco está em `blocks.json`.

### Portões

| Requisito | % das vagas | Teto sugerido sem ele |
|---|---|---|
| Presencial ou híbrido em cidade específica | 68% (26% presencial, 42% híbrido) | 0 (filtrar antes de pontuar) |
| Graduação concluída exigida, sem aceitar cursando | 37% (0% jr, 38% pl, 57% sr) | 55 |
| Inglês avançado ou fluente obrigatório | 8% | 40 |
| Certificação nomeada obrigatória | 5% | 50 |
| Anos mínimos declarados | 3% (só uma vaga, 3 anos) | 60 |
| Espanhol obrigatório | 3% | 40 |

### O que recrutadores dizem (Brasil e geral)

As fontes brasileiras achadas são blogs (classe D): a triagem passa por ATS e palavra-chave, a certificação "ajuda mas não é obrigatória", AZ-900 é vista como entrada e AZ-104 como prova prática, e projeto pessoal conta como experiência para júnior. Nas pesquisas com amostra grande (classe B, com viés de quem vende certificação), certificação aparece como fator de contratação para 81% a 93% das empresas (CompTIA) e como crítica para júnior para 47% dos gestores, quase empatada com experiência (44%) e formação (43%) (ISC2, segurança). Não foi achada nenhuma pesquisa que meça o peso de badge Credly ou Applied Skills na triagem; a própria Microsoft descreve Applied Skills como prova de um cenário, não de um cargo. Salário de referência (Robert Half SP, mensal, mediana): Analista de Infra Júnior cerca de R$ 5,7 mil, Pleno R$ 8,4 mil, Sênior R$ 13 mil, Especialista Cloud R$ 15,6 mil.

### 3 conclusões frias para este candidato

1. **Júnior cloud quase não existe como vaga.** Só 8 de 147 títulos triados eram júnior com cloud, e metade era AWS. O alvo realista em ago/2027 é a vaga pleno de "Analista de Infraestrutura" Microsoft híbrida (Azure, Entra, M365, Windows), onde o histórico de IAM e O365 cobre o bloco Identidade. Com um ano de título júnior em infra, ele compete nas vagas pleno que não pedem "experiência sólida".
2. **Certificação não é o gargalo no Brasil, automação é.** Só 5% das vagas exigem certificação nomeada. O que separa júnior de pleno é scripting (0% para 69%), CI/CD (0% para 56%) e IaC (0% para 25% no pleno e 64% no sênior). A AZ-104 entra como prova do bloco Azure; sem um repositório com Terraform ou Bicep e uma pipeline, o perfil continua lido como júnior.
3. **O portão que mais corta é a formação, não a técnica.** 38% das vagas pleno e 57% das sênior pedem graduação concluída, e o tecnólogo só termina em 2028. Em ago/2027 ele perde mais de um terço do mercado pleno antes da análise técnica. Somado aos 68% de vagas presenciais ou híbridas, a lista real de vagas elegíveis é bem menor que a lista de vagas compatíveis.
