// manual requirement-section cuts for German postings whose headings the segmenter could not find; then reapply manual overrides
const fs=require('fs');let R=JSON.parse(fs.readFileSync('data/de_norm.json'));
const C={'AXA Konzern AG':['Ausbildung:','darauf'],'SIGNAL IDUNA':['Du hast ein abgeschlossenes','Profil'],'Bechtle AG':['Deine Skills',null],'SoftwareOne Deutschland GmbH':[2550,'Benefits'],'Obungi GmbH':['Was du',null],'LBBW':[2858,'wir bieten'],'HyPlus Technology GmbH':['Qualifikation',null],'Assecor GmbH':['Qualifikation','Benefits'],'virtual7 GmbH':['DAS IST UNS WICHTIG',null]};
for(const x of R){const c=C[x.empresa];if(!c)continue;const t=x.full.replace(/\s+/g,' ');const s=typeof c[0]==='number'?c[0]:t.indexOf(c[0]);let e=c[1]?t.indexOf(c[1],s+30):-1;if(e<0)e=t.length;if(s<0){console.log('marker NF',x.empresa);continue}
 x.resp=t.slice(0,s);x.req=t.slice(s,e).replace(/\s+-\s+(?=[A-ZÄÖÜ])/g,'\n- ');x.dif=t.slice(e);console.log(x.empresa,'req',x.req.length)}
fs.writeFileSync('data/de_norm.json',JSON.stringify(R,null,1));
