# Primeiro cargo cloud para perfil de infraestrutura Microsoft: Brasil, Alemanha e remoto

Data da coleta: novembro de 2026. Vagas publicadas entre maio e novembro de 2026. Arquivos de apoio: `postings.csv` (uma linha por vaga), `blocks.json` (blocos, pesos e portões), `sources.md` (fontes com classe A a D), `scripts/` (coleta e contagem).

**Como as frequências foram contadas.** Cada vaga foi baixada por inteiro. O texto de requisitos foi separado do texto de tarefas e de benefícios; dentro dos requisitos, um item conta como desejável quando a linha tem marcador ("desejável", "diferencial", "von Vorteil", "nice to have") ou fica abaixo de um cabeçalho desses. Cada skill foi contada por expressão regular (lista em `scripts/analyze.js`). Tarefas não entram na contagem. Senioridade veio do título; onde o título não dizia, foi inferida do texto e anotada em `observacoes`. Idioma, formação, anos e certificação foram conferidos à mão contra o texto. Salário é sempre ordem de grandeza.

---

## 1. Brasil

**Amostra: 38 vagas lidas por inteiro** (8 júnior, 16 pleno, 14 sênior), 13 de empresas marcadas como elite (Itaú, Grupo Boticário, Sicredi, Volkswagen, Brasilprev, Méliuz, Dentsu, Stefanini). Fonte única: Gupy. Foram triados 147 títulos e descartados os de dados, Salesforce, SAP, segurança pura, vendas, gestão e facilities.

**Onde a amostra é fraca.** (1) Só Gupy: faltam LinkedIn, Indeed, Programathor e páginas de carreira de CI&T, Accenture, KPMG, Zup e TOTVS, que não publicam na Gupy. Consultorias grandes estão sub-representadas. (2) Júnior cloud é escasso: das 147 vagas triadas só 8 júnior tinham cloud ou M365 no texto, abaixo da meta de 10. (3) Nenhuma das 38 vagas informa salário. (4) Duas vagas sem nível no título foram lidas como pleno.

### Mínimo, típico e máximo por senioridade

| | Mínimo | Típico | Máximo |
|---|---|---|---|
| **Júnior** | Superior cursando, noção de cloud (qualquer), Linux ou Windows básico, rede básica (DNS, TCP/IP), noções de ITIL | Somar monitoramento (Zabbix), AD e M365, troubleshooting, documentação | AWS na prática (EC2, VPC, IAM, CloudWatch), Terraform já no requisito (VIASOFT), espanhol obrigatório (Dedalus), turno noturno |
| **Pleno** | Experiência em infra, uma nuvem, rede e SO | Azure ou AWS em produção, scripting, CI/CD, containers; Terraform como desejável | Kubernetes avançado, Terraform, multicloud, 3 anos declarados (Motz), pós-graduação (Mercur), AWS SAA + M365 Admin + ITIL obrigatórias (Lanlink), inglês avançado (Dentsu) |
| **Sênior** | "Experiência sólida" em cloud corporativa e IaC | Terraform obrigatório, Kubernetes, Python, rede cloud (VNet, VPC, ExpressRoute), FinOps, Landing Zones | AZ-104/305/500 obrigatória (Sicredi), inglês fluente (Itaú), platform engineering (Backstage, Crossplane), liderança técnica |

### Frequências que mais mudam entre níveis (obrigatório)

Scripting 0% júnior, 69% pleno, 93% sênior. CI/CD e Git 0%, 56%, 57%. IaC 0%, 31%, 71%. Containers 13%, 50%, 50%. Azure especificamente 13%, 75%, 64%. Estáveis: Identidade de 50% a 57%; Rede de 50% a 79%; Monitoramento de 50% a 71%. Certificação: qualquer certificação é obrigatória em 11% das vagas e desejável em 58%. Certificação com nome e obrigatória: 5% (2 de 38). AZ-104 aparece como desejável em 8%.

### Blocos e pesos (soma 100)

| Bloco | Peso | Obrig. | Desej. | Por que este peso |
|---|---|---|---|---|
| Cloud pública (Azure prioritário) | 16 | 82% | 13% | Bloco mais frequente; Azure sozinho 58% |
| Experiência em infra com título | 14 | 82% | 5% | Recrutadores pesam experiência acima de certificação na decisão final |
| Rede | 9 | 66% | 11% | Forte em todos os níveis |
| SO e virtualização | 9 | 61% | 8% | Base do júnior (63%) |
| Scripting e automação | 9 | 63% | 21% | Maior salto de júnior para pleno |
| Identidade (Entra, AD, M365, IAM) | 8 | 53% | 8% | Estável; núcleo das vagas Microsoft |
| IaC | 8 | 39% | 21% | Diferencial no pleno, obrigatório no sênior |
| Monitoramento e SRE | 7 | 61% | 3% | Operação e sustentação |
| CI/CD e Git | 6 | 45% | 8% | Pleno em diante |
| Containers | 5 | 42% | 16% | Concentrado em DevOps e SRE |
| Segurança, governança e FinOps | 5 | 68% | 13% | Citado como item genérico, raramente decide |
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

### O que recrutadores dizem

As fontes brasileiras achadas são blogs (classe D): a triagem passa por ATS e palavra-chave, a certificação "ajuda mas não é obrigatória", AZ-900 é vista como entrada e AZ-104 como prova prática, e projeto pessoal conta como experiência para júnior. Nas pesquisas com amostra grande (classe B, com viés de quem vende certificação), certificação aparece como fator de contratação para 81% a 93% das empresas (CompTIA) e como crítica para júnior para 47% dos gestores, quase empatada com experiência (44%) e formação (43%) (ISC2, segurança). Não foi achada nenhuma pesquisa que meça o peso de badge Credly ou Applied Skills na triagem; a própria Microsoft descreve Applied Skills como prova de um cenário, não de um cargo. Salário de referência (Robert Half SP, mensal, mediana): Analista de Infra Júnior cerca de R$ 5,7 mil, Pleno R$ 8,4 mil, Sênior R$ 13 mil, Especialista Cloud R$ 15,6 mil.

### 3 conclusões frias para este candidato

1. **Júnior cloud quase não existe como vaga.** Só 8 de 147 títulos triados eram júnior com cloud, e metade era AWS. O alvo realista em ago/2027 é a vaga pleno de "Analista de Infraestrutura" Microsoft híbrida (Azure, Entra, M365, Windows), onde o histórico de IAM e O365 cobre o bloco Identidade. Com um ano de título júnior em infra, ele compete nas vagas pleno que não pedem "experiência sólida".
2. **Certificação não é o gargalo no Brasil, automação é.** Só 5% das vagas exigem certificação nomeada. O que separa júnior de pleno é scripting (0% para 69%), CI/CD (0% para 56%) e IaC (0% para 31% no pleno e 71% no sênior). A AZ-104 entra como prova do bloco Azure; sem um repositório com Terraform ou Bicep e uma pipeline, o perfil continua lido como júnior.
3. **O portão que mais corta é a formação, não a técnica.** 38% das vagas pleno e 57% das sênior pedem graduação concluída, e o tecnólogo só termina em 2028. Em ago/2027 ele perde mais de um terço do mercado pleno antes da análise técnica. Somado aos 68% de vagas presenciais ou híbridas, a lista real de vagas elegíveis é bem menor que a lista de vagas compatíveis.

---

## 2. Alemanha

**Amostra: 41 vagas lidas por inteiro** (7 júnior, 23 pleno, 11 sênior), 15 de empresas marcadas como elite (AXA, SIGNAL IDUNA, Airbus, Deutsche Bahn, LBBW, Bechtle, CHECK24, N26, SumUp, Flix, Solaris, commercetools, trivago). Fontes: portal oficial de vagas da Bundesagentur für Arbeit (28 vagas, de um universo de 1.161 anúncios em 10 buscas), Arbeitnow (6) e páginas de carreira das empresas via Greenhouse (7). StepStone e Indeed DE bloquearam acesso automatizado (403); GermanTechJobs redireciona para cadastro. Duas vagas da Bundesagentur foram descartadas porque o texto era resumo de agregador.

**Onde a amostra é fraca.** (1) Júnior é escasso de verdade: só 8 títulos júnior em 304 vagas relevantes da Bundesagentur, e 3 deles são de agências de pessoal (FERCHAU, KVM). Ficou em 7, abaixo da meta de 10. (2) Só 5 de 41 vagas informam salário. (3) Pleno está sobre-representado (23) porque o mercado alemão raramente escreve o nível no título; "Cloud Engineer" sem prefixo foi lido como pleno. (4) Para vagas da Bundesagentur, a modalidade (remoto, híbrido) foi inferida do texto. (5) A extração de requisitos em textos alemães sem cabeçalho exigiu cortes manuais em 9 vagas (listados em `scripts/fix_de.js`).

### Mínimo, típico e máximo por senioridade

| | Mínimo | Típico | Máximo |
|---|---|---|---|
| **Júnior** | Ausbildung ou Studium ou "qualificação comparável", primeiras experiências em cloud, alemão bom e inglês bom | Docker, Kubernetes, IaC e CI/CD em nível básico, scripting; alemão C1 e inglês B2 | Alemão e inglês C1 com "Studium muito bom" e Ansible/Terraform (CHECK24); presença vários dias por semana (ISR) |
| **Pleno** | "Mehrjährige" experiência, Azure ou AWS, alemão bom | Azure + M365/Entra + PowerShell + IaC; alemão C1, inglês B2; 3 anos | Alemão C2 e inglês fluente (Deutsche Bahn); setor de defesa com verificação de segurança (Airbus); 5 anos (virtual7) |
| **Sênior** | Vários anos, cloud e IaC | Terraform, Kubernetes, AWS ou Azure, alemão fluente | 8 anos (SumUp), 6 anos e graduação (Solaris), residência na Alemanha exigida (HyPlus) |

### Frequências que contam

Experiência prévia exigida em 80% (86% júnior). Alemão exigido em 73%: 56% em nível C1 ou equivalente ("fließend", "sehr gut", "verhandlungssicher") e 12% de forma implícita (vaga toda em alemão). Só 22% das vagas não exigem alemão, e quase todas são de empresas de tecnologia com vaga em inglês (N26, SumUp, Flix, trivago, Catapult). Inglês exigido em 78%, mas avançado ou fluente em só 34%. Certificação: obrigatória em 5%, desejável em 29%; AZ-104 nomeada em 7% (obrigatória ou desejável). Formação: só 10% exigem graduação sem alternativa; a maioria aceita Ausbildung ou "vergleichbare Qualifikation". Identidade (Entra, M365) aparece em 61% das vagas pleno: muitas são "Systemadministrator M365 & Azure".

### Blocos e pesos (soma 100)

| Bloco | Peso | Obrig. | Desej. | Por que este peso |
|---|---|---|---|---|
| Alemão (idioma local) | 15 | 73% | 5% | Filtro mais frequente para estrangeiro |
| Cloud pública (Azure prioritário) | 14 | 56% | 20% | 70% no pleno; Azure 34% obrigatório |
| Experiência em infra com título | 13 | 80% | 17% | Pesa na vaga e na regra de visto |
| Identidade (Entra, M365, IAM) | 9 | 51% | 17% | Núcleo das vagas Microsoft |
| Scripting e automação | 9 | 54% | 20% | Já no júnior (57%) |
| IaC | 8 | 41% | 22% | Já em 29% das júnior |
| Inglês | 7 | 78% | 2% | Frequente, mas nível médio (B2) |
| Containers | 6 | 32% | 32% | Forte nas júnior DevOps |
| Rede | 6 | 37% | 17% | Mais no sênior |
| CI/CD e Git | 5 | 32% | 20% | |
| SO e virtualização | 4 | 27% | 17% | Pressuposto |
| Monitoramento e SRE | 4 | 27% | 10% | Mais no sênior |

### Portões

| Requisito | % das vagas | Teto sugerido sem ele |
|---|---|---|
| Autorização de trabalho (visto com oferta) | 100% para quem é de fora da UE | 0 |
| Alemão C1 ou equivalente obrigatório | 56% | 20 |
| Alemão em qualquer nível obrigatório | 73% | 35 (com B1/B2) |
| Experiência plural declarada (anos ou "mehrjährig") | 66% (78% pleno) | 50 |
| Inglês avançado ou fluente obrigatório | 34% | 50 |
| Graduação sem alternativa | 10% | 60 |

### Regra de visto para TI sem diploma reconhecido (fonte oficial, classe A)

Há duas rotas na lei, ambas com oferta de emprego e aprovação da Bundesagentur für Arbeit:

1. **§ 6 BeschV (autorização via § 19c AufenthG):** pelo menos **2 anos de experiência profissional nos últimos 5 anos** que habilitem para a vaga, e salário de pelo menos **45% do teto da previdência (BBG)**, ou empregador com acordo coletivo. Em profissões de TIC, a lei dispensa a exigência de qualificação formal reconhecida.
2. **Blue Card, § 18g(2) AufenthG:** profissão nos grupos ISCO-08 133 ou 25 (gestão de TI ou profissionais de TIC), pelo menos **3 anos de experiência nos últimos 7 anos nesses grupos**, salário de pelo menos **45,3% da BBG**.

Em valores de 2026, as fontes secundárias publicam 45.934,20 EUR por ano para a Blue Card reduzida (45,3%), o que corresponde a uma BBG de 101.400 EUR e a cerca de 45.630 EUR para a rota do § 6 BeschV. Os percentuais são da lei; os valores em euro vêm de fontes D e B e mudam todo janeiro. Nenhuma das duas rotas exige alemão por lei. O site make-it-in-germany.com pediu CAPTCHA e não foi lido; a regra foi tirada direto de gesetze-im-internet.de.

**Tecnólogo brasileiro no anabin:** não foi achada fonte oficial que diga como o anabin classifica o grau de Tecnólogo; a base anabin é interativa e não foi consultável aqui. É lacuna aberta. Para as duas rotas acima o reconhecimento do diploma não é exigido, então a lacuna pesa só para rotas que pedem diploma (Blue Card padrão, Chancenkarte).

### O que recrutadores dizem

Bitkom (classe B, associação do setor, 855 empresas, 2025): faltam cerca de 109 mil profissionais de TI; entre as dificuldades para contratar, 35% citam falta de alemão e 28% falta de outra língua estrangeira; um em cada quatro empregos de TI vai para quem muda de área (Quereinsteiger). Nas vagas, a mensagem é a mesma: empresas alemãs tradicionais e o Mittelstand escrevem a vaga em alemão e pedem C1; empresas de tecnologia em Berlim escrevem em inglês e pedem anos de experiência maiores (3 a 8). Salários informados: júnior 48 a 60 mil EUR por ano (agência), pleno 38 a 55 mil, sênior 55 a 70 mil.

### 3 conclusões frias para este candidato

1. **O idioma decide antes de tudo.** 73% das vagas pedem alemão e 56% pedem C1 ou equivalente. Sem alemão, ele disputa só os 22% de vagas em inglês, que são as de empresas de tecnologia com exigência de 3 a 8 anos. A vaga em inglês mais próxima do perfil (Flix, Infrastructure Engineer) pede 3 anos de Entra ID e 3 de scripting.
2. **A regra de visto é alcançável, a contagem de experiência é que é frágil.** A rota do § 6 BeschV pede só 2 anos de experiência qualificante e dispensa diploma em TIC. Em ago/2027 ele terá 1 ano com título de infraestrutura; os 5,5 anos de suporte com IAM/O365 podem ou não ser aceitos como experiência "que habilita" para a vaga cloud, e isso é decisão da Bundesagentur, não dele. Para a Blue Card sem diploma, suporte de TI (ISCO 351) provavelmente não conta como ISCO 25.
3. **O perfil Microsoft dele bate com o Mittelstand, mas esse é o segmento que mais exige alemão.** As vagas "Systemadministrator M365 & Azure" e "Cloud Engineer Azure" das empresas médias são as mais parecidas com o histórico dele e quase todas pedem alemão C1. Salário também é risco: 2 das 5 vagas com salário têm piso abaixo do mínimo do visto. Para ago/2027 a Alemanha é mercado de segunda onda, não de primeira.

---

## 3. Remoto internacional (aceita candidato no Brasil)

**Amostra: 42 vagas lidas por inteiro** (4 júnior, 17 pleno, 21 sênior), 12 de empresas marcadas como elite (Canonical, Fly.io, AlphaSights, Chainlink Labs, Valtech, phData, Jabil, Consensys, WEX, JumpCloud). Fonte principal: busca do Himalayas com filtro de país Brasil (676 anúncios únicos em 10 buscas, 159 relevantes nos últimos 6 meses). Entraram só empregadores de fora do Brasil; empresas brasileiras que publicam vaga remota no Himalayas (Stefanini, CI&T, Sicredi, Méliuz e outras) ficaram de fora por já estarem no mercado Brasil. Remote OK e We Work Remotely trouxeram 5 vagas elegíveis e nenhuma foi usada. Jobgether ficou de fora por ser agregador. A varredura de Greenhouse, Lever e Ashby de 120 empresas remote-first achou vagas da Canonical com data de publicação antiga (2019 a 2024, fora da janela) e poucas outras.

**Onde a amostra é fraca.** (1) Júnior praticamente não existe: das 159 vagas, só 2 eram cloud de entrada (Avahi, 2 anos; Fly.io, "early career"). As outras 2 júnior são vagas de entrada adjacentes (suporte Linux na Canonical, suporte Tier 1 Windows na JumpCloud), marcadas como tal. Meta de 10 não atingida. (2) Fonte quase única (Himalayas), com forte presença de consultorias de nearshore (Bluelight, Darwoft, Azumo, Coderio). (3) Só 3 vagas informam salário. (4) A senioridade foi lida pelos anos pedidos no texto (até 2 anos júnior, 3 a 4 pleno, 5 ou mais sênior), não pelo rótulo do site.

### Mínimo, típico e máximo por senioridade

| | Mínimo | Típico | Máximo |
|---|---|---|---|
| **Júnior** | Inglês claro por escrito, Linux, vontade de aprender (Fly.io, Canonical) | 2 a 4 anos de AWS (Avahi) | 3 anos de suporte técnico e bilíngue inglês e português (JumpCloud) |
| **Pleno** | 3 anos, AWS ou Azure, Terraform, CI/CD, inglês B2 | 3 a 4 anos, AWS, Terraform, Kubernetes, Python, observabilidade; inglês fluente | CKA obrigatória (Chainstack), inglês "excepcional" (Virtasant), trabalho em fim de semana (Sporty) |
| **Sênior** | 5 anos, Kubernetes, Terraform, inglês avançado | 5 a 7 anos, AWS ou Azure, IaC, GitOps, inglês C1 | 7 anos com engenharia de software (Jabil, Miratech, Somnio); C1 a C2 com currículo só em inglês (Motum) |

### Frequências que contam

Experiência exigida em 98%; 3 anos ou mais declarados em 62% (47% pleno, 81% sênior). Inglês exigido em 93%; nível alto declarado (B2 ou mais, fluente, forte) em 52%; C1 ou fluente em 31%. AWS é obrigatório em 67% e Azure em 38%. Terraform 67%, CI/CD 67%, Kubernetes 62%, Python 52%. Certificação obrigatória em 2% (uma vaga, CKA) e desejável em 31%. Contrato: 24% contractor declarado, 5% citam EOR (Deel ou similar), 71% dizem "full time" sem dizer a entidade. 67% das vagas aceitam qualquer país da América Latina, então a concorrência é regional. Salários informados: pleno 52 a 61 mil USD por ano (Lumivero); Fly.io 90 a 200 mil; sênior 139 a 202 mil (Consensys).

### Blocos e pesos (soma 100)

| Bloco | Peso | Obrig. | Desej. | Por que este peso |
|---|---|---|---|---|
| Inglês | 16 | 93% | 0% | Primeiro filtro, antes da técnica |
| Cloud pública (Azure prioritário) | 14 | 81% | 7% | AWS domina (67% contra 38% Azure) |
| Experiência em infra com título | 14 | 98% | 2% | Anos lidos como número |
| IaC | 10 | 74% | 2% | Quase o dobro de Brasil e Alemanha |
| Containers | 8 | 74% | 5% | Kubernetes 62% |
| CI/CD e Git | 8 | 74% | 5% | |
| Scripting e automação | 8 | 79% | 5% | Python 52% |
| Monitoramento e SRE | 6 | 60% | 12% | |
| Rede | 5 | 57% | 5% | |
| Identidade (Entra, M365, IAM) | 5 | 69% | 12% | Quase sempre IAM de nuvem, não M365 |
| SO e virtualização | 4 | 50% | 10% | Linux |
| Segurança, governança e FinOps | 2 | 60% | 21% | Raramente decide |

### Portões

| Requisito | % das vagas | Teto sugerido sem ele |
|---|---|---|
| Inglês em nível alto declarado (B2+, fluente) | 52% (e as demais triam em inglês) | 30 (candidato B1) |
| Inglês C1 ou fluente obrigatório | 31% | 45 |
| 3 anos ou mais de experiência declarados | 62% (81% sênior) | 40 |
| Graduação concluída sem alternativa | 10% | 60 |
| Certificação nomeada obrigatória | 2% | 70 |

### O que se sabe da triagem de candidato LATAM

Não foi achada pesquisa independente sobre como empresas estrangeiras triam candidatos da América Latina; o que existe são blogs de plataformas de contratação (classe D, com viés de quem vende o serviço). Eles dizem três coisas que batem com as vagas: o inglês é avaliado cedo, por vídeo ou call, porque o currículo não mostra o nível; a concorrência é regional, com um dos blogs sugerindo contatar cerca de 35 pessoas para achar 2 boas; e muitas vagas passam por consultorias de nearshore que contratam como contractor. Nas vagas, isso aparece como "CV só em inglês", "não aplique com inglês intermediário" e exigência de fuso das Américas.

### 3 conclusões frias para este candidato

1. **Remoto internacional não é mercado de primeiro cargo cloud.** Das 159 vagas abertas ao Brasil, só 2 eram cloud de entrada. O pleno típico pede 3 a 4 anos com título, inglês fluente e Terraform, Kubernetes e CI/CD juntos. Em ago/2027, com 1 ano de título em infra e inglês ainda a medir, ele fica abaixo do mínimo em quase todas.
2. **O foco Azure reduz o mercado remoto pela metade.** AWS é obrigatório em 67% das vagas e Azure em 38%. O histórico de IAM/O365 também vale pouco aqui: identidade aparece como IAM de nuvem, não como Entra e M365. A vantagem que ele tem no Brasil e no Mittelstand alemão quase some no remoto.
3. **O inglês é o portão que dá para atacar com prazo.** B1 de 2018 não passa na triagem de pelo menos metade das vagas. Se o objetivo remoto for para 2028 ou 2029, o caminho é medir o nível agora e chegar em C1 certificado junto com 3 anos de título; antes disso, o remoto entra só como vaga de entrada adjacente (suporte de SaaS de identidade, como JumpCloud, que pede inglês e português).

---

## Comparação rápida entre mercados

| | Brasil | Alemanha | Remoto |
|---|---|---|---|
| Vagas lidas | 38 | 41 | 42 |
| Júnior na amostra | 8 | 7 | 4 (2 adjacentes) |
| Idioma como portão | Inglês 11% | Alemão 73% (C1 56%) | Inglês 93% (alto 52%) |
| Anos declarados | 3% | 66% | 64% |
| Azure obrigatório | 58% | 34% | 38% |
| IaC obrigatório | 39% | 41% | 74% |
| Certificação nomeada obrigatória | 5% | 2% | 2% |
| Graduação sem alternativa | 37% | 10% | 10% |
