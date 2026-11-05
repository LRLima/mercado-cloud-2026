// Normalizes Germany postings from Bundesagentur (ba_sel.json), Arbeitnow and Greenhouse into common format
const fs=require('fs');
const html=h=>(h||'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/<li>/g,'\n- ').replace(/<\/(p|h\d|div|ul)>/g,'\n').replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#39;|&#38;/g,' ');
const PROF=/(dein|ihr|your) profil|das bringst du mit|bringst du mit|was du mitbringst|was sie mitbringen|das bringen sie mit|sie bringen mit|du bringst mit|du bringst:|you bring|what you.ll bring|what you bring|about you|who you are|what you.ll need|what you need|requirements|qualifications|qualifikation(en)?\s*:|wir erwarten|was wir erwarten|was wir uns wünschen|das zeichnet dich aus|dein skillset|wann du zu uns passt|you.ll be great|you have|must have|what we.re looking for|anforderungen\s*[:\-]|das solltest du mitbringen|deine qualifikationen|ihre qualifikationen/i;
const OFFER=/(wir bieten|was wir bieten|unser angebot|benefits|what we offer|das bieten wir|deine vorteile|ihre vorteile|warum (wir|du|softwareone)|we offer|what.s in it for you|perks|our offer|was dich bei uns erwartet|das erwartet dich|darauf kannst du dich freuen|why join|why you.ll love)/i;
function segment(t){t=t.replace(/\r/g,'').replace(/\s+[*•▪●]\s+/g,'\n- ').replace(/\*\*/g,'\n');
 const m=t.match(PROF);let k=m?m.index:0;const rest=t.slice(k+20);const o=rest.match(OFFER);let e=o?k+20+o.index:t.length;
 return {resp:t.slice(0,k),req:t.slice(k,e).replace(/\s+-\s+(?=[A-ZÄÖÜ])/g,'\n- '),dif:t.slice(e)}}
const out=[];
// Bundesagentur
const BAO={ // manual: [elite, obs, contrato]
};
for(const x of JSON.parse(fs.readFileSync('data/ba_sel.json'))){const s=segment(x.desc);
 const agency=/ferchau|kvm|personalagentur/i.test(x.firma);
 out.push({mercado:'DE',id:x.refnr,empresa:x.firma,titulo:x.title,senioridade:x.sen,elite:/axa|signal iduna|airbus|deutsche bahn|lbbw|dekra|bechtle|check24/i.test(x.firma)?1:0,data:x.date,url:x.url,
  contrato:(agency?'Arbeitnehmerueberlassung/consultoria de pessoal; ':'')+(/befristet/i.test(x.title+x.desc)?'empregado com prazo (befristet)':'empregado (Festanstellung, salvo indicacao)'),modalidade:'ver texto ('+x.ort+')',salario:x.sal?x.sal.replace('JAHRESGEHALT','EUR/ano'):'',observacoes:'Fonte Bundesagentur. '+(agency?'Vaga de agencia/consultoria de pessoal. ':''),...s,full:x.desc})}
// Arbeitnow
const an=JSON.parse(fs.readFileSync('data/arbeitnow_all.json'));
const AN=[['Skdse','Cloud Engineer (All genders)','pleno',0],['Skaylink','DevOps Engineer (m/w/d)','pleno',0],['HyPlus Technology GmbH','Senior Cloud Engineer Azure','senior',0],['Catapult Sports','Senior DevOps Engineer','senior',0],['Assecor GmbH','Systemadministrator IT-Infrastruktur','pleno',0],['virtual7 GmbH','Kubernetes Administrator','pleno',0]];
for(const [c,t,sen,el] of AN){const x=an.find(y=>y.company_name===c&&y.title.includes(t));if(!x){console.log('NF',c);continue}const txt=html(x.description);const s=segment(txt);
 out.push({mercado:'DE',id:x.slug,empresa:c,titulo:x.title,senioridade:sen,elite:el,data:new Date(x.created_at*1000).toISOString().slice(0,10),url:x.url,contrato:(x.job_types||[]).join(', ')||'nao informado',modalidade:(x.remote?'remoto':'presencial/hibrido')+' ('+x.location+')',salario:'',observacoes:'Fonte Arbeitnow. ',...s,full:txt})}
// Greenhouse elite
const gh=JSON.parse(fs.readFileSync('data/gh_de.json'));
const GH=[[0,'pleno'],[1,'senior'],[18,'senior'],[24,'pleno'],[30,'senior'],[31,'senior'],[71,'pleno']];
for(const [i,sen] of GH){const x=gh[i];const txt=html(x.content);const s=segment(txt);
 out.push({mercado:'DE',id:String(x.id),empresa:{n26:'N26',sumup:'SumUp',flix:'Flix',solarisbank:'Solaris',commercetools:'commercetools',trivago:'trivago'}[x.board]||x.board,titulo:x.title,senioridade:sen,elite:1,data:(x.first||x.date).slice(0,10),url:x.absolute_url||x.url,contrato:'empregado (pagina de carreira)',modalidade:'ver texto ('+x.loc+')',salario:'',observacoes:'Fonte pagina de carreira (Greenhouse). ',...s,full:txt})}
fs.writeFileSync('data/de_norm.json',JSON.stringify(out,null,1));console.log(out.length,out.filter(o=>o.elite).length,JSON.stringify(out.reduce((a,o)=>(a[o.senioridade]=(a[o.senioridade]||0)+1,a),{})));
for(const o of out)if(o.req.length<200)console.log('REQ CURTO',o.empresa,o.titulo,o.full.length);
