// usage: node blocks.js rows.json  -> prints block-level frequency (ob/de) by seniority + gate stats
const fs=require('fs');const rows=JSON.parse(fs.readFileSync(process.argv[2]));
const B={
 'Cloud publica (Azure prioritario)':['Azure','AWS','GCP','OCI'],
 'Azure especificamente':['Azure'],
 'IaC':['Terraform','Bicep/ARM','Ansible','IaC (generico)'],
 'Rede':['Redes (TCP/IP, DNS, VPN)','Rede cloud (VNet/VPC)'],
 'Identidade (Entra, AD, M365, IAM)':['Active Directory/GPO','Entra ID','M365/Exchange/Intune','IAM/RBAC'],
 'Scripting e automacao':['Python','PowerShell','Bash/Shell','Scripting/automacao (generico)'],
 'SO e virtualizacao':['Linux','Windows Server','Virtualizacao (VMware/Hyper-V)','Backup/DR','SQL/bancos'],
 'Monitoramento e SRE':['Monitoramento/observabilidade','SRE (SLI/SLO)'],
 'Containers':['Kubernetes','Docker/containers','GitOps/ArgoCD/Helm'],
 'CI/CD e Git':['CI/CD','Azure DevOps','GitHub Actions','GitLab/Jenkins','Git'],
 'Seguranca, governanca e FinOps':['Seguranca cloud','FinOps/custos'],
 'ITIL/ITSM':['ITIL/ITSM'],
 'Experiencia previa exigida':['Experiencia previa exigida'],
};
const S=['junior','pleno','senior','todas'];const n={};const out={};
for(const r of rows){for(const s of [r.senioridade,'todas']){n[s]=(n[s]||0)+1}}
for(const b in B){out[b]={};for(const s of S){let ob=0,de=0;for(const r of rows){if(s!=='todas'&&r.senioridade!==s)continue;const so=r.skills_obrigatorias.split('; '),sd=r.skills_desejaveis.split('; ');if(B[b].some(k=>so.includes(k)))ob++;else if(B[b].some(k=>sd.includes(k)))de++}out[b][s]={ob:Math.round(100*ob/n[s]),de:Math.round(100*de/n[s])}}}
const pct=(f,s)=>{let c=0,t=0;for(const r of rows){if(s!=='todas'&&r.senioridade!==s)continue;t++;if(f(r))c++}return Math.round(100*c/t)};
const gates={
 'Ingles exigido (qualquer nivel, obrigatorio)':r=>/ingl|english|englisch/i.test(r.idioma_exigido)&&!/desej|desir|plus|nice/i.test(r.nivel_idioma),
 'Ingles avancado/fluente obrigatorio':r=>/fluent|fluente|avan|advanced|c1|c2|verhandlungssicher|excellent|strong|professional/i.test(r.nivel_idioma)&&!/desej|plus|nice/i.test(r.nivel_idioma),
 'Alemao obrigatorio':r=>/alem|deutsch|german/i.test(r.idioma_exigido)&&!/desej|plus|nice|optional|vorteil/i.test(r.nivel_idioma),
 'Alemao C1+ ou equivalente (fluente, muito bom, negociacao) obrigatorio':r=>/alem/i.test(r.idioma_exigido)&&/alemao (c1|c2|c \(|fluente|muito bom|nivel negociacao|e ingles seguros)/i.test(r.nivel_idioma),
 'Alemao implicito (vaga toda em alemao, nivel nao declarado)':r=>/implicito/i.test(r.idioma_exigido),
 'Vaga sem alemao exigido':r=>!/alem/i.test(r.idioma_exigido)||/alemao (e um plus|nao exigido)/i.test(r.nivel_idioma),
 'Certificacao nomeada obrigatoria':r=>r.certificacoes_exigidas&&r.certificacoes_exigidas!=='certificacao (generica)',
 'Qualquer certificacao obrigatoria':r=>!!r.certificacoes_exigidas,
 'Anos minimos declarados':r=>r.anos_exp_exigidos!=='',
 'Anos minimos >=3':r=>+r.anos_exp_exigidos>=3,
 'Superior completo exigido (sem aceitar cursando/equivalente)':r=>r.formacao_exigida==='superior completo'||r.formacao_exigida==='pos-graduacao',
 'Presencial':r=>/presencial|on-site|onsite/i.test(r.modalidade),
 'Hibrido':r=>/hibrido|hybrid/i.test(r.modalidade),
 'Remoto':r=>/remot/i.test(r.modalidade),
};
const g={};for(const k in gates){g[k]={};for(const s of S)g[k][s]=pct(gates[k],s)}
const anos={};for(const s of ['junior','pleno','senior']){const v=rows.filter(r=>r.senioridade===s&&r.anos_exp_exigidos!=='').map(r=>+r.anos_exp_exigidos).sort((a,b)=>a-b);anos[s]=v}
console.log(JSON.stringify({n,blocos:out,portoes:g,anos},null,1));
