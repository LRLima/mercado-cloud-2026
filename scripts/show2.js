const a=JSON.parse(require("fs").readFileSync(process.argv[2]));const ids=process.argv.slice(3);
const cut=s=>{const m=s.search(/benef[ií]cio|pacote de|o que oferecemos|vale[- ]alimenta|etapas do processo|nossos benef|what we offer|we offer|perks/i);return m>0?s.slice(0,m):s};
for(const id of ids){const x=a.find(y=>String(y.id)===id);if(!x){console.log('NF',id);continue}
let t=x.text.replace(/[ \t]+/g,' ');const i=t.indexOf('RESPONSABILIDADES:'),r=t.indexOf('REQUISITOS:');
const resp=t.slice(i+18,r).replace(/\n+/g,' | ');const req=cut(t.slice(r)).replace(/\n+/g,' | ');
console.log(`\n### ${x.id} | ${x.company} | ${x.name} | ${x.date.slice(0,10)} | ${x.workplace} | ${x.city}\nRESP: ${resp.slice(0,250)}\n${req.slice(0,1300)}`)}
