# Fontes

Classes: **A** pesquisa revisada ou dado oficial de governo. **B** relatório com amostra grande, possível viés comercial (indicado). **C** livro ou guia de especialista. **D** blog, fórum, relato individual.

Vagas são registro primário do que cada empresa pede. Pelo critério acima entram como D (documento individual), mas são o dado bruto da análise. Cada URL de vaga está em `postings.csv`.

## Vagas: fontes de coleta

| Fonte | URL | Acesso | Classe | Observação |
|---|---|---|---|---|
| Gupy portal (API pública de busca) | https://portal.gupy.io/api/job-search/jobs?jobName=cloud | 2026-11-05 | D (primária) | Busca por cloud, azure, devops, nuvem, analista de infraestrutura, sre, engenheiro cloud, cloud junior. 147 títulos triados, 38 lidos por inteiro e usados. Texto completo lido de cada página de vaga (campos descrição, responsabilidades, requisitos, diferenciais). |

## Visão de quem contrata (geral)

| Fonte | URL | Acesso | Classe | Viés / nota |
|---|---|---|---|---|
| ISC2, pesquisa sobre contratação em início de carreira (jun/2025) | https://www.isc2.org/insights/2025/06/isc2-research-organizations-must-amend-early-career-hiring-practices | 2026-11-05 | B | Entidade que vende certificação de segurança. Gestores: 47% dizem que certificação é crítica para júnior, 44% experiência em TI, 43% formação. Área é segurança, não cloud. |
| CompTIA, Workforce and Learning Trends 2025 | https://www.comptia.org/en/blog/workforce-and-learning-trends-bridging-the-skills-gap-to-build-a-future-ready-workforce/ | 2026-11-05 | B | Vende certificação. 1.109 profissionais de RH/L&D; cerca de 93% dizem que certificação entra na contratação tech. Mede RH, não gestor técnico. |
| Skillsoft IT Skills and Salary 2024-2025 (página do relatório) | https://www.globalknowledge.com/en/resources/it-skills-and-salary-report | 2026-11-05 | B | Vende treinamento. Decisores dizem que equipe certificada agrega valor. Não mede peso na triagem. |
| CIO Dive sobre o relatório Skillsoft | https://www.ciodive.com/news/top-paying-IT-certifications-cloud-security-data/731269/ | 2026-11-05 | D | Reportagem sobre fonte B. |
| TechTarget, cloud certifications play supporting role in IT hiring | https://www.techtarget.com/searchcloudcomputing/feature/Cloud-certifications-play-supporting-role-in-IT-hiring-decisions | 2026-11-05 | D | Entrevistas com gestores: experiência prática decide, certificação apoia. |
| Robert Half, quais certificações de TI valem mais | https://www.roberthalf.com/blog/salaries-and-skills/which-it-certifications-are-most-valuable | 2026-11-05 | D | Recrutadora. |
| Learn Azure AWS newsletter, do cloud certifications still matter in 2025 | https://learn-azure-aws.beehiiv.com/p/do-cloud-certifications-still-matter-in-2025 | 2026-11-05 | D | Relato de recrutador: certificação usada como filtro em alto volume. |
| freeCodeCamp, how to land your first cloud or DevOps role | https://www.freecodecamp.org/news/how-to-land-your-first-cloud-or-devops-role-what-hiring-managers-actually-look-for/ | 2026-11-05 | D | Opinião de praticante. |
| Cloud Web School, portfolio for junior engineers | https://cloudwebschool.com/docs/career/portfolio-projects/portfolio-for-junior-engineers/ | 2026-11-05 | D | Poucos projetos bem documentados valem mais que muitos clones de tutorial. |
| Dice, what tech hiring managers want to see (first resume and portfolio) | https://www.dice.com/career-advice/your-first-resume-and-portfolio-what-tech-hiring-managers-really-want-to-see | 2026-11-05 | D | Portal de vagas. |
| Microsoft Learn, credenciais e Applied Skills | https://learn.microsoft.com/en-us/credentials/ | 2026-11-05 | C | Documento do fabricante: Applied Skills valida uma habilidade de cenário específico, não um cargo. |
| Nigel Frank, Applied Skills e contratação | https://www.nigelfrank.com/insights/applied-skills-dynamics-hiring/ | 2026-11-05 | D | Recrutadora: badge ajuda a triagem só como um dos sinais. Nenhuma pesquisa com empregadores sobre Applied Skills foi encontrada. |

## Brasil

| Fonte | URL | Acesso | Classe | Viés / nota |
|---|---|---|---|---|
| Robert Half, salário Especialista de Cloud em São Paulo (projeção 2027) e cargos relacionados | https://www.roberthalf.com/br/pt/vagas-detalhes/especialista-de-cloud/sao-paulo | 2026-11-05 | B | Recrutadora. Mensal em R$, percentis 25/50/75. Analista Infra Jr 4.400/5.750/7.350; Pleno 6.400/8.350/10.750; Sênior 10.000/13.000/16.750; Especialista Cloud 12.500/15.600/20.150. Regime não declarado. |
| Canaltech sobre o Guia Salarial Robert Half 2026 | https://canaltech.com.br/mercado/salario-de-r-19-mil-guia-mostra-as-profissoes-de-tecnologia-em-alta-em-2026/ | 2026-11-05 | D | Cloud entre as habilidades mais difíceis de achar. |
| JobRise, certificações tech que valem a pena 2026 Brasil | https://jobrise.io/pt/blog/certificacoes-tech-que-valem-a-pena-2026-brasil/ | 2026-11-05 | D | AZ-900 vista como porta de entrada, AZ-104 com mais valor prático. |
| JobRise, guia DevOps Brasil | https://jobrise.io/pt/blog/brazil-devops-engineer-application-guide-2026/ | 2026-11-05 | D | Certificação ajuda mas não é obrigatória na maioria; ATS filtra por palavra-chave. |
| DIO, o que recrutadores esperam de um júnior | https://www.dio.me/en/articles/voce-nao-precisa-ser-senior-para-ser-contratado-o-que-recrutadores-esperam-de-um-junior-em-tech-23013da4b1a0 | 2026-11-05 | D | Projetos pessoais contam como prática para júnior. |
