const fs=require('fs');const T=/cloud|azure|devops|dev ops|platform engineer|infrastructure|site reliability|\bsre\b|sysadmin|system administrator|systems engineer|it engineer|it administrator/i;
const X=/sales|account exec|marketing|recruit|designer|data scientist|product manager|frontend|front-end|mobile|android|ios\b/i;
(async()=>{const out=[];
// Himalayas
for(let off=0;off<2000;off+=20){const r=await fetch(`https://himalayas.app/jobs/api?limit=20&offset=${off}`);if(!r.ok){console.log('him stop',off,r.status);break}const j=await r.json();const l=j.jobs||[];if(!l.length)break;for(const x of l)if(T.test(x.title)&&!X.test(x.title))out.push({src:'himalayas',title:x.title,company:x.companyName,loc:(x.locationRestrictions||[]).join('|')||'worldwide',date:new Date((x.pubDate||0)*1000).toISOString().slice(0,10),url:x.applicationLink||x.guid,seniority:(x.seniority||[]).join('|'),emp:x.employmentType,sal:x.minSalary?`${x.minSalary}-${x.maxSalary} ${x.currency}`:'',desc:x.description})}
console.log('him',out.length);
// RemoteOK
try{const r=await fetch('https://remoteok.com/api',{headers:{'user-agent':'Mozilla/5.0 job-research'}});const j=await r.json();for(const x of j.slice(1))if(T.test(x.position)&&!X.test(x.position))out.push({src:'remoteok',title:x.position,company:x.company,loc:x.location||'',date:(x.date||'').slice(0,10),url:x.url,seniority:'',emp:'',sal:x.salary_min?`${x.salary_min}-${x.salary_max} USD`:'',desc:x.description})}catch(e){console.log('rok',e.message)}
console.log('+rok',out.length);
// WWR RSS
for(const c of ['remote-devops-sysadmin-jobs','remote-back-end-programming-jobs']){try{const t=await (await fetch(`https://weworkremotely.com/categories/${c}.rss`,{headers:{'user-agent':'Mozilla/5.0'}})).text();for(const it of t.split('<item>').slice(1)){const g=k=>((it.match(new RegExp(`<${k}>([\s\S]*?)</${k}>`))||[])[1]||'').replace(/<!\[CDATA\[|\]\]>/g,'');const title=g('title');if(!T.test(title)||X.test(title))continue;out.push({src:'wwr',title:title.split(': ').slice(1).join(': ')||title,company:title.split(': ')[0],loc:g('region'),date:new Date(g('pubDate')).toISOString().slice(0,10),url:g('link'),seniority:'',emp:g('type'),sal:'',desc:g('description')})}}catch(e){console.log('wwr',e.message)}}
console.log('+wwr',out.length);fs.writeFileSync('data/remote_all.json',JSON.stringify(out));
const ok=out.filter(x=>/brazil|brasil|latam|latin america|south america|americas|worldwide|anywhere|global/i.test(x.loc+' '+x.title)||x.loc==='');
console.log('latam/worldwide',ok.length);ok.forEach((x,i)=>console.log(x.src,'|',x.date,'|',x.company,'|',x.title,'|',x.loc.slice(0,60),'|',x.seniority,'|',x.sal))})();
