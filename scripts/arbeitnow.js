const fs=require('fs');(async()=>{const all=[];for(let p=1;p<=60;p++){const r=await fetch('https://www.arbeitnow.com/api/job-board-api?page='+p);if(!r.ok){console.log('stop',p,r.status);break}const j=await r.json();if(!j.data||!j.data.length)break;all.push(...j.data)}
fs.writeFileSync('data/arbeitnow_all.json',JSON.stringify(all));console.log('total',all.length);
const f=all.filter(x=>/cloud|azure|devops|platform engineer|infrastruktur|infrastructure|system ?administrat|systemadministrator|site reliability|\bsre\b/i.test(x.title));console.log('match',f.length);
f.forEach(x=>console.log(new Date(x.created_at*1000).toISOString().slice(0,10),'|',x.company_name,'|',x.title,'|',x.location,'|',x.remote))})();
