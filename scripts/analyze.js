// usage: node analyze.js norm.json out_prefix
const fs=require('fs');const [inp,pre]=process.argv.slice(2);const R=JSON.parse(fs.readFileSync(inp));
const SK={ // skill: [regex, bloco]
 'Azure':[/\bazure\b|\baks\b|bicep|arm templates?|entra id|azure ad|azure devops/i,'Azure'],
 'AWS':[/\baws\b|amazon web services|\bec2\b|\beks\b|cloudformation/i,'Outras nuvens'],
 'GCP':[/\bgcp\b|google cloud|\bgke\b/i,'Outras nuvens'],
 'OCI':[/\boci\b|oracle cloud/i,'Outras nuvens'],
 'Terraform':[/terraform|opentofu|terragrunt/i,'IaC'],
 'Bicep/ARM':[/bicep|arm templates?/i,'IaC'],
 'Ansible':[/ansible/i,'IaC'],
 'IaC (generico)':[/infra(structure|estrutura)? (as|como) c[oó]digo|\biac\b|infrastructure-as-code|infrastructure as code/i,'IaC'],
 'Kubernetes':[/kubernetes|\bk8s\b|\baks\b|\beks\b|\bgke\b|openshift/i,'Containers'],
 'Docker/containers':[/docker|container|cont[eê]iner/i,'Containers'],
 'GitOps/ArgoCD/Helm':[/argo ?cd|gitops|\bhelm\b|\bflux\b/i,'Containers'],
 'CI/CD':[/ci\/cd|pipeline|esteira|continuous (integration|delivery|deployment)/i,'CI/CD e Git'],
 'Azure DevOps':[/azure devops/i,'CI/CD e Git'],
 'GitHub Actions':[/github actions/i,'CI/CD e Git'],
 'GitLab/Jenkins':[/gitlab|jenkins/i,'CI/CD e Git'],
 'Git':[/\bgit\b|github|gitlab|versionamento|version control/i,'CI/CD e Git'],
 'Python':[/python/i,'Scripting'],
 'PowerShell':[/powershell/i,'Scripting'],
 'Bash/Shell':[/\bbash\b|shell ?script|\bshell\b/i,'Scripting'],
 'Scripting/automacao (generico)':[/script|automa[cç][aã]o|automation|automatiz|automatis/i,'Scripting'],
 'Linux':[/linux|unix/i,'SO e virtualizacao'],
 'Windows Server':[/windows server|windows|\biis\b/i,'SO e virtualizacao'],
 'Virtualizacao (VMware/Hyper-V)':[/vmware|hyper-v|virtualiza|proxmox|virtuali[sz]ation/i,'SO e virtualizacao'],
 'Active Directory/GPO':[/active directory|\bgpo\b|group policy/i,'Identidade'],
 'Entra ID':[/\bentra\b|azure ad\b|azure active directory/i,'Identidade'],
 'M365/Exchange/Intune':[/m365|microsoft 365|office 365|o365|exchange|intune|sharepoint|\bteams\b/i,'Identidade'],
 'IAM/RBAC':[/\biam\b|rbac|identity|identidade|acessos|access management|conditional access/i,'Identidade'],
 'Redes (TCP/IP, DNS, VPN)':[/tcp\/ip|\bdns\b|\bvpn\b|vlan|roteamento|routing|firewall|networking|\bredes?\b|network|netzwerk|load balanc|balancead/i,'Rede'],
 'Rede cloud (VNet/VPC)':[/vnet|\bvpc\b|expressroute|transit gateway|direct connect|virtual network/i,'Rede'],
 'Monitoramento/observabilidade':[/monitor|observab|zabbix|grafana|prometheus|datadog|dynatrace|cloudwatch|elastic|splunk|new relic/i,'Monitoramento'],
 'SRE (SLI/SLO)':[/\bsre\b|site reliability|\bslos?\b|\bslis?\b/i,'Monitoramento'],
 'Seguranca cloud':[/seguran[cç]a|security|hardening|defender|sentinel|key vault|compliance|sicherheit/i,'Seguranca e governanca'],
 'FinOps/custos':[/finops|custo|\bcost/i,'Seguranca e governanca'],
 'Backup/DR':[/backup|disaster|site recovery|restore|restaura/i,'SO e virtualizacao'],
 'Experiencia previa exigida':[/experi[eê]ncia|viv[eê]ncia|atua[cç][aã]o (como|em)|experience|erfahrung|years/i,'Experiencia em infra'],
 'ITIL/ITSM':[/itil|itsm|gmud|change management|incident management|gest[aã]o de incidentes/i,'Experiencia em infra'],
 'SQL/bancos':[/\bsql\b|postgres|mysql|banco de dados|database/i,'SO e virtualizacao'],
};
const CERT=[[/az-?104|azure administrator/i,'AZ-104'],[/az-?305|solutions architect expert/i,'AZ-305'],[/az-?500/i,'AZ-500'],[/az-?400|devops engineer expert/i,'AZ-400'],[/az-?900|azure fundamentals/i,'AZ-900'],[/az-?700/i,'AZ-700'],
 [/cloud practitioner/i,'AWS CCP'],[/solutions architect.{0,4}associate|\bsaa\b/i,'AWS SAA'],[/solutions architect.{0,4}professional/i,'AWS SAP'],[/\bcka\b|\bckad\b|\bcks\b/i,'CKA/CKAD/CKS'],
 [/itil.{0,25}(foundation|certifica)|certifica.{0,40}itil/i,'ITIL'],[/microsoft 365 administrator|ms-102/i,'M365 Administrator'],[/ccna/i,'CCNA'],[/terraform associate/i,'Terraform Associate'],[/certifica[cç][aãoõ]|certification|zertifizier/i,'certificacao (generica)']];
const DIFMARK=/diferencia|ser[áa] legal|vamos gostar|vai brilhar|vai se destacar|destacar voc[eê]|nice to have|nice-to-have|bonus points|\bbonus\b|preferred|plus:|it.s a plus|would be a plus|wünschenswert|von vorteil|ideally|idealerweise|wäre schön|good to have|pluspunkt/i;
function split(req,dif){const lines=req.split(/\n/);let ob=[],de=[],mode=0;for(const l of lines){const hit=DIFMARK.test(l);const endHead=/(diferenciais|diferencial|nice[- ]to[- ]have|desej[áa]veis|ser[áa] legal se voc[eê] tiver|bonus|pluspunkte?|von vorteil|w[uü]nschenswert)s*:?s*$/i.test(l.trim());if(mode||(hit&&!endHead)||/desej[áa]vel|desejad|desirable|optional|preferabl|w[uü]nschenswert/i.test(l))de.push(l);else ob.push(l);if(hit&&(l.trim().length<70||endHead))mode=1}
 const d2=(dif||'').split('\n').filter(l=>!/vale|seguro|plano de|assist[eê]ncia|aux[ií]lio|gympass|wellhub|day.?off|desconto|benef|f[eé]rias|pr[eê]mio|refei|odonto|creche|licen[cç]a|bonus|vacation|insurance|urlaub|salary|gehalt/i.test(l));
 return {ob:ob.join('\n'),de:de.join('\n')+'\n'+d2.join('\n')}}
function lang(t){const o=[];const en=t.match(/(ingl[eê]s|english|englisch)[^.\n|;]{0,60}/i);if(en)o.push('Ingles: '+en[0].trim().slice(0,70));const es=t.match(/espanhol[^.\n|;]{0,40}/i);if(es)o.push('Espanhol: '+es[0].trim().slice(0,50));const de=t.match(/(deutsch|german\b|alem[aã]o)[^.\n|;]{0,60}/i);if(de)o.push('Alemao: '+de[0].trim().slice(0,70));return o.join(' / ')}
function years(t){const m=[...t.matchAll(/(\d{1,2})\s*\+?\s*(?:(?:a|-|to|bis)\s*\d{1,2}\s*\+?\s*)?(anos|years?|jahre|yrs)/gi)].map(x=>+x[1]).filter(n=>n>0&&n<16);return m.length?Math.min(...m):''}
function forma(t){if(/p[oó]s-gradua[cç][aã]o em [aá]reas/i.test(t))return 'pos-graduacao';if(/superior complet[oa]|forma[cç][aã]o superior|gradua[cç][aã]o (completa|em)|graduação completa|bachelor|degree|studium|abgeschlossen|nível superior/i.test(t))return /cursando|andamento|or equivalent|oder vergleichbar|ausbildung|equivalent experience/i.test(t)?'superior completo ou equivalente/cursando':'superior completo';if(/cursando|andamento|superior/i.test(t))return 'superior cursando aceito';return 'nao informado'}
const rows=[],freq={};
function add(k,s,kind){freq[k]=freq[k]||{};for(const z of [s,'todas']){freq[k][z]=freq[k][z]||{ob:0,de:0};freq[k][z][kind]++}}
for(const x of R){const {ob,de}=split(x.req,x.dif);const all=x.resp+'\n'+x.req+'\n'+(x.dif||'');
 const so=[],sd=[];for(const k in SK){const re=SK[k][0];if(re.test(ob))so.push(k);else if(re.test(de))sd.push(k);}
 let co=[],cd=[];for(const [re,n] of CERT){if(re.test(ob))co.push(n);else if(re.test(de))cd.push(n)}
 if(co.length>1)co=co.filter(c=>c!=='certificacao (generica)');if(cd.length>1)cd=cd.filter(c=>c!=='certificacao (generica)');
 if(x.cert_ob)co=x.cert_ob;if(x.cert_de)cd=x.cert_de;
 const L=lang(all);
 const row={mercado:x.mercado,empresa:x.empresa,titulo:x.titulo,senioridade:x.senioridade,data:x.data,url:x.url,contrato:x.contrato,modalidade:x.modalidade,
  anos_exp_exigidos:x.anos??years(ob),certificacoes_exigidas:co.join('; '),certificacoes_desejaveis:cd.join('; '),skills_obrigatorias:so.join('; '),skills_desejaveis:sd.join('; '),
  idioma_exigido:x.idioma??(L?L.split(' / ').map(s=>s.split(':')[0]).join('; '):'nenhum citado'),nivel_idioma:x.nivel_idioma??L,formacao_exigida:x.formacao??forma(x.req),salario_se_informado:x.salario||'',observacoes:(x.elite?'[ELITE] ':'')+x.observacoes};
 rows.push(row);
 so.forEach(k=>add(k,x.senioridade,'ob'));sd.forEach(k=>add(k,x.senioridade,'de'));co.forEach(c=>add('C:'+c,x.senioridade,'ob'));cd.forEach(c=>add('C:'+c,x.senioridade,'de'));
 if(co.length)add('C:QUALQUER',x.senioridade,'ob');else if(cd.length)add('C:QUALQUER',x.senioridade,'de');
}
const n={todas:R.length};for(const x of R)n[x.senioridade]=(n[x.senioridade]||0)+1;
fs.writeFileSync(pre+'_rows.json',JSON.stringify(rows,null,1));fs.writeFileSync(pre+'_freq.json',JSON.stringify({n,freq,blocks:Object.fromEntries(Object.entries(SK).map(([k,v])=>[k,v[1]]))},null,1));
console.log('n',JSON.stringify(n),' formato ob%/de%');const pct=(a,b)=>b?Math.round(100*a/b):0;
for(const k of Object.keys(freq).sort((a,b)=>(freq[b].todas?.ob||0)-(freq[a].todas?.ob||0))){const f=freq[k];console.log(k.padEnd(32),['junior','pleno','senior','todas'].map(s=>s[0]+':'+pct(f[s]?.ob||0,n[s])+'/'+pct(f[s]?.de||0,n[s])).join('  '))}
console.log('anos:',rows.map(r=>r.senioridade[0]+r.anos_exp_exigidos).join(' '));
console.log('idioma:',rows.filter(r=>r.nivel_idioma).map(r=>r.senioridade[0]+':'+r.nivel_idioma).join(' || '));
console.log('formacao:',rows.map(r=>r.senioridade[0]+':'+r.formacao_exigida).join(' | '));
