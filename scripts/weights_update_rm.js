// Adds the REMOTO market to weights.json
const fs=require('fs');const W=JSON.parse(fs.readFileSync('scripts/weights.json'));
W.REMOTO={prefix:'rm',blocos:[
{bloco:'Ingles',peso:16,stat_custom:{ob:93,de:0},stat_custom_por:{junior:{ob:100,de:0},pleno:{ob:88,de:0},senior:{ob:95,de:0}},papel:'CV em ingles (varias vagas so aceitam CV em ingles); certificado recente com nivel CEFR; LinkedIn em ingles.',pratica:'Entrevista inteira em ingles, inclusive tecnica; varias pedem video ou call de triagem em ingles antes do teste.',just:'93% exigem ingles (quase todas sao escritas em ingles); 52% declaram nivel alto (B2+, fluente, forte) e 31% pedem C1 ou fluente. E o primeiro filtro, antes da tecnica.'},
{bloco:'Cloud publica (Azure prioritario)',peso:14,stat:'Cloud publica (Azure prioritario)',papel:'AZ-104 conta, mas o mercado remoto e majoritariamente AWS (67% obrigatorio contra 38% Azure).',pratica:'Desenho e troubleshooting em producao; perguntas de arquitetura.',just:'81% obrigatorio. Azure so em 38%: o foco Azure do candidato reduz o universo remoto pela metade.'},
{bloco:'Experiencia em infra com titulo',peso:14,stat:'Experiencia previa exigida',papel:'Titulo de cargo e anos explicitos; empresas remotas leem anos como numero.',pratica:'Historias de producao, plantao, incidentes.',just:'98% exigem experiencia; 62% declaram 3 anos ou mais (81% no senior). Pleno tipico pede 3 a 4 anos; senior 5 a 7.'},
{bloco:'IaC',peso:10,stat:'IaC',papel:'Repositorio Terraform com modulos.',pratica:'Terraform ao vivo, state remoto, modulos.',just:'74% obrigatorio; Terraform sozinho 67%. Muito acima de Brasil (39%) e Alemanha (41%).'},
{bloco:'Containers',peso:8,stat:'Containers',papel:'Kubernetes em projeto; CKA aparece como requisito em 1 vaga.',pratica:'Kubernetes em producao (EKS, AKS).',just:'74% obrigatorio; Kubernetes 62%.'},
{bloco:'CI/CD e Git',peso:8,stat:'CI/CD e Git',papel:'GitHub com pipelines reais.',pratica:'GitHub Actions, GitOps.',just:'74% obrigatorio.'},
{bloco:'Scripting e automacao',peso:8,stat:'Scripting e automacao',papel:'Python ou Bash em repositorio.',pratica:'Escrever automacao; Python 52%.',just:'79% obrigatorio.'},
{bloco:'Monitoramento e SRE',peso:6,stat:'Monitoramento e SRE',papel:'Datadog, Prometheus, Grafana.',pratica:'SLO, alertas, postmortem.',just:'60% obrigatorio.'},
{bloco:'Rede',peso:5,stat:'Rede',papel:'VPC/VNet, DNS, VPN.',pratica:'Rede cloud.',just:'57% obrigatorio.'},
{bloco:'Identidade (Entra, M365, IAM)',peso:5,stat:'Identidade (Entra, AD, M365, IAM)',papel:'IAM cloud (AWS IAM, Entra RBAC).',pratica:'Menor privilegio, roles.',just:'69% obrigatorio, mas quase sempre IAM de nuvem (AWS IAM), nao Entra/M365. O historico O365 do candidato vale pouco aqui.'},
{bloco:'SO e virtualizacao',peso:4,stat:'SO e virtualizacao',papel:'Linux.',pratica:'Linux em producao.',just:'50% obrigatorio; Linux 36%.'},
{bloco:'Seguranca, governanca e FinOps',peso:2,stat:'Seguranca, governanca e FinOps',papel:'Seguranca e custo citados.',pratica:'Boas praticas.',just:'60% citam, raramente decide.'}],
portoes:[
{requisito:'Ingles em nivel alto declarado (B2+, fluente, forte, excelente)',freq:52,teto:30,nota:'52% declaram nivel; nas demais a vaga e toda em ingles e a triagem e em ingles. Uma vaga diz literalmente para nao aplicar com ingles intermediario. Teto para candidato B1.'},
{requisito:'Ingles C1 ou fluente obrigatorio',freq:31,teto:45,nota:'31% das vagas (35% pleno, 33% senior).'},
{requisito:'3 anos ou mais de experiencia declarados',freq_key:'Anos minimos >=3',teto:40,nota:'62% (47% pleno, 81% senior). Com 1 ano de titulo em infra, o candidato fica abaixo do minimo declarado em quase todas as vagas que dao numero.'},
{requisito:'Graduacao concluida sem alternativa',freq_key:'Superior completo exigido (sem aceitar cursando/equivalente)',teto:60,nota:'10%. A maioria nao fala de formacao.'},
{requisito:'Certificacao nomeada obrigatoria',freq_key:'Certificacao nomeada obrigatoria',teto:70,nota:'1 vaga (CKA, Chainstack). Certificacao e desejavel em 31%.'},
{requisito:'Contratacao como contractor (risco, nao portao)',freq:24,teto:null,nota:'24% contractor declarado, 5% EOR citado, 71% empregado sem dizer a entidade. Para quem esta no Brasil, contractor significa PJ sem CLT.'}]};
fs.writeFileSync('scripts/weights.json',JSON.stringify(W,null,1));console.log('ok');
