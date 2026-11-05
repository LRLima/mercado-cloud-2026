const fs=require('fs');const a=JSON.parse(fs.readFileSync('data/ba_list.json'));const sel=JSON.parse(fs.readFileSync(process.argv[2]));const out=[];
(async()=>{for(const [pat,sen] of sel){const x=a.find(y=>(y.firma+' | '+y.title+' | '+y.ort).includes(pat));if(!x){console.log('NF',pat);continue}
const b=Buffer.from(x.refnr).toString('base64');const r=await fetch('https://rest.arbeitsagentur.de/jobboerse/jobsuche-service/pc/v4/jobdetails/'+b,{headers:{'X-API-Key':'jobboerse-jobsuche'}});const j=await r.json();
out.push({...x,sen,desc:j.stellenangebotsBeschreibung||'',url:'https://www.arbeitsagentur.de/jobsuche/jobdetail/'+x.refnr,ext:j.allianzpartnerUrl||j.externeUrl||'',befristung:j.befristung||j.vertragsdauer||'',arbeitszeit:(j.arbeitszeitmodelle||[]).join(','),homeoffice:j.arbeitszeitHeimarbeitTelearbeit||j.homeoffice||''})}
fs.writeFileSync('data/ba_sel.json',JSON.stringify(out,null,1));console.log(out.length, out.map(o=>o.desc.length).join(' '))})();
