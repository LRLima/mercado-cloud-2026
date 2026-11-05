const a=JSON.parse(require("fs").readFileSync(process.argv[2]));const ids=process.argv.slice(3);
for(const id of ids){const x=a.find(y=>String(y.id)===id);if(!x){console.log('NF',id);continue}
let t=x.text;const i=t.indexOf('RESPONSABILIDADES:');const desc=t.slice(10,i).replace(/\s+/g,' ');t=t.slice(i).replace(/[ \t]+/g,' ').replace(/\n+/g,' | ');
console.log(`\n### ${x.id} | ${x.company} | ${x.name} | ${x.date.slice(0,10)} | ${x.workplace} | ${x.type} | ${x.city}/${x.state}\nDESC: ${desc.slice(0,350)}\n${t.slice(0,3200)}`)}
