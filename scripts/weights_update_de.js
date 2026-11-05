// Updates BR justifications after extractor fixes and adds the DE market to weights.json
const fs=require('fs');const W=JSON.parse(fs.readFileSync('scripts/weights.json'));
const J={
'Cloud publica (Azure prioritario)':'Bloco mais frequente das vagas (82% obrigatorio no total, 88% pleno, 100% senior). Azure aparece em 58% como obrigatorio; o resto e AWS ou GCP.',
'Experiencia em infra com titulo':'82% das vagas pedem experiencia previa (50% junior, 81% pleno, 100% senior). Recrutadores colocam experiencia acima de certificacao na decisao final (fontes D e B em sources.md). So 1 de 38 vagas declara anos minimos, entao o filtro e o titulo, nao o numero.',
'Rede':'66% obrigatorio; esta entre os mais citados nas vagas junior junto com SO e monitoramento.',
'SO e virtualizacao':'61% obrigatorio; Linux 42% e Windows 34%. Base exigida nas vagas junior (63%).',
'Scripting e automacao':'63% obrigatorio (0% junior, 69% pleno, 93% senior). Separa junior de pleno.',
'Identidade (Entra, AD, M365, IAM)':'53% obrigatorio de forma estavel (50% junior e pleno, 57% senior). Vagas Microsoft (Dentsu AVD, Stefanini M365, Volkswagen IAM) usam isso como nucleo.',
'IaC':'39% obrigatorio e 21% desejavel; 0% obrigatorio no junior, 31% no pleno, 71% no senior. Diferencial forte para pular de junior para pleno.',
'Monitoramento e SRE':'61% obrigatorio; 63% nas vagas junior (operacao e sustentacao).',
'CI/CD e Git':'45% obrigatorio, mas 0% no junior. Pesa no pleno (56%).',
'Containers':'42% obrigatorio, concentrado em DevOps e SRE pleno e senior; 13% no junior.',
'Seguranca, governanca e FinOps':'68% citam seguranca ou custo, mas quase sempre como item generico. Peso baixo porque raramente decide triagem.'};
for(const b of W.BR.blocos)if(J[b.bloco])b.just=J[b.bloco];
W.BR.portoes.find(p=>p.requisito.startsWith('Certificacao')).nota='2 de 38 vagas (Sicredi senior, Lanlink pleno em contrato publico). Outras 2 pedem certificacoes sem nome (Motz, Mercur).';
W.DE={prefix:'de',blocos:[
{bloco:'Alemao (idioma local)',peso:15,stat_custom:{ob:73,de:5},stat_custom_por:{junior:{ob:86,de:0},pleno:{ob:74,de:0},senior:{ob:64,de:9}},papel:'Certificado Goethe ou telc com nivel (B2, C1) no CV; CV e carta em alemao.',pratica:'Entrevista inteira em alemao; explicar um incidente tecnico em alemao para cliente ou area de negocio.',just:'73% das vagas exigem alemao (56% em nivel C1 ou equivalente; 12% implicito porque a vaga e toda em alemao). E o filtro que mais corta para estrangeiro; tambem e portao.'},
{bloco:'Cloud publica (Azure prioritario)',peso:14,stat:'Cloud publica (Azure prioritario)',papel:'AZ-104 no CV, cargo com Azure nomeado. Azure aparece em 34% como obrigatorio e 20% desejavel.',pratica:'Montar e explicar VNet, VM, Storage, Entra, RBAC; perguntas de migracao e operacao.',just:'56% obrigatorio no total, 70% no pleno. Azure domina o Mittelstand da amostra (Bechtle, Kelvion, TROX, Trianel, Obungi, SoftwareOne).'},
{bloco:'Experiencia em infra com titulo',peso:13,stat:'Experiencia previa exigida',papel:'Titulo de cargo e anos; "mehrjaehrige Berufserfahrung" e texto padrao. Arbeitszeugnis (carta de referencia do empregador) e esperado.',pratica:'Historico de operacao real, plantao, mudancas.',just:'80% pedem experiencia; 66% declaram anos ou "varios anos"; 20% declaram 3 anos ou mais em numero. A regra de visto tambem conta experiencia (2 ou 3 anos), entao este bloco pesa duas vezes.'},
{bloco:'Identidade (Entra, M365, IAM)',peso:9,stat:'Identidade (Entra, AD, M365, IAM)',papel:'Historico IAM/O365, Applied Skill de Entra, SC-300, MS-102.',pratica:'Conditional Access, ciclo de vida de identidade, Intune, licenciamento M365.',just:'51% obrigatorio; 61% no pleno. Muitas vagas alemas sao "Systemadministrator M365 & Azure", o perfil do candidato.'},
{bloco:'Scripting e automacao',peso:9,stat:'Scripting e automacao',papel:'Repositorio com PowerShell ou Python.',pratica:'Escrever script simples; PowerShell aparece em 24% como obrigatorio.',just:'54% obrigatorio; ja aparece no junior (57%).'},
{bloco:'IaC',peso:8,stat:'IaC',papel:'Repositorio Terraform ou Bicep.',pratica:'State, modulos, pipeline que aplica IaC.',just:'41% obrigatorio e 22% desejavel; ja aparece em 29% das vagas junior.'},
{bloco:'Ingles',peso:7,stat_custom:{ob:78,de:2},stat_custom_por:{junior:{ob:71,de:0},pleno:{ob:74,de:4},senior:{ob:91,de:0}},papel:'Nivel declarado; certificado recente.',pratica:'Documentacao e reunioes; nas empresas de Berlim com vaga em ingles a entrevista e toda em ingles.',just:'78% exigem ingles, mas so 34% em nivel avancado ou fluente. Na maioria e "gute Englischkenntnisse" (cerca de B2) ao lado do alemao.'},
{bloco:'Containers',peso:6,stat:'Containers',papel:'Docker e Kubernetes em projeto.',pratica:'Pods, deployments, troubleshooting.',just:'32% obrigatorio e 32% desejavel; 57% das junior (perfis DevOps).'},
{bloco:'Rede',peso:6,stat:'Rede',papel:'Badges Cisco, tecnologo em Redes, AZ-700.',pratica:'DNS, VPN, firewall, VNet.',just:'37% obrigatorio; mais forte no senior (55%).'},
{bloco:'CI/CD e Git',peso:5,stat:'CI/CD e Git',papel:'GitHub com pipeline.',pratica:'Fluxo de PR e pipeline.',just:'32% obrigatorio.'},
{bloco:'SO e virtualizacao',peso:4,stat:'SO e virtualizacao',papel:'Windows Server, Linux, Hyper-V.',pratica:'Administracao basica.',just:'27% obrigatorio; tratado como pressuposto.'},
{bloco:'Monitoramento e SRE',peso:4,stat:'Monitoramento e SRE',papel:'Azure Monitor, Grafana, Zabbix.',pratica:'Alertas e metricas.',just:'27% obrigatorio; 45% no senior.'}],
portoes:[
{requisito:'Autorizacao de trabalho (cidadao fora da UE precisa de visto com oferta)',freq:100,teto:0,nota:'Vale para toda vaga presencial ou hibrida na Alemanha. Rotas sem diploma reconhecido: par. 6 BeschV (2 anos de experiencia qualificante nos ultimos 5, salario >= 45% da BBG, sem exigencia de qualificacao formal em TIC) ou Blue Card par. 18g(2) AufenthG (3 anos nos ultimos 7 em ISCO 133 ou 25, salario >= 45,3% da BBG). Ver report.md.'},
{requisito:'Alemao C1 ou equivalente (fluente, muito bom, negociacao) obrigatorio',freq_key:'Alemao C1+ ou equivalente (fluente, muito bom, negociacao) obrigatorio',teto:20,nota:'56% das vagas. Sem C1, o candidato fica restrito as 22% de vagas sem alemao (quase todas empresas de tecnologia com vaga em ingles).'},
{requisito:'Alemao em qualquer nivel obrigatorio (inclui vaga toda em alemao)',freq_key:'Alemao obrigatorio',teto:35,nota:'73% das vagas. Teto para quem tem B1/B2 mas nao C1.'},
{requisito:'Experiencia plural declarada (anos ou mehrjaehrig)',freq_key:'Anos minimos declarados',teto:50,nota:'66% (14% junior, 78% pleno, 73% senior). Numero explicito de 3 anos ou mais em 20%.'},
{requisito:'Ingles avancado ou fluente obrigatorio',freq_key:'Ingles avancado/fluente obrigatorio',teto:50,nota:'34% das vagas.'},
{requisito:'Graduacao concluida sem alternativa (Ausbildung ou equivalente nao aceitos)',freq_key:'Superior completo exigido (sem aceitar cursando/equivalente)',teto:60,nota:'10%. A maioria aceita Ausbildung ou vergleichbare Qualifikation.'},
{requisito:'Salario da oferta abaixo do minimo do visto',freq:null,teto:0,nota:'So 5 de 41 vagas informam salario; 2 tem piso abaixo de 45% da BBG 2026 (cerca de 45,6 mil EUR). Amostra insuficiente para percentual.'}]};
fs.writeFileSync('scripts/weights.json',JSON.stringify(W,null,1));console.log('ok');
