// usage: node make_outputs.js repoDir  (reads data/*_rows.json, data/*_blocks_stats.json, scripts/weights.json)
const fs=require('fs');const repo=process.argv[2];const W=JSON.parse(fs.readFileSync('scripts/weights.json'));
const cols=['mercado','empresa','titulo','senioridade','data','url','contrato','modalidade','anos_exp_exigidos','certificacoes_exigidas','certificacoes_desejaveis','skills_obrigatorias','skills_desejaveis','idioma_exigido','nivel_idioma','formacao_exigida','salario_se_informado','observacoes'];
const esc=v=>{v=String(v??'').replace(/\s+/g,' ').trim();return /[",;\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
let csv=cols.join(',')+'\n';const out={};
for(const m of Object.keys(W)){
 const rf='data/'+W[m].prefix+'_rows.json';if(!fs.existsSync(rf))continue;
 const rows=JSON.parse(fs.readFileSync(rf));for(const r of rows)csv+=cols.map(c=>esc(r[c])).join(',')+'\n';
 const st=JSON.parse(fs.readFileSync('data/'+W[m].prefix+'_blocks_stats.json'));
 const sum=W[m].blocos.reduce((a,b)=>a+b.peso,0);if(sum!==100)throw new Error(m+' pesos somam '+sum);
 out[m]={amostra:st.n,blocos:W[m].blocos.map(b=>{const f=b.stat_custom||st.blocos[b.stat]?.todas||{ob:null,de:null};
  const por=b.stat_custom_por||(st.blocos[b.stat]?Object.fromEntries(['junior','pleno','senior'].map(s=>[s,st.blocos[b.stat][s]])):undefined);
  return {bloco:b.bloco,peso:b.peso,papel:b.papel,pratica:b.pratica,frequencia_obrigatoria:f.ob,frequencia_desejavel:f.de,por_senioridade:por,justificativa_peso:b.just}}),
  portoes:W[m].portoes.map(p=>({requisito:p.requisito,frequencia:p.freq_key?st.portoes[p.freq_key].todas:p.freq,por_senioridade:p.freq_key?st.portoes[p.freq_key]:undefined,teto_sem_ele:p.teto,nota:p.nota}))};
}
fs.writeFileSync(repo+'/postings.csv','﻿'+csv);fs.writeFileSync(repo+'/blocks.json',JSON.stringify(out,null,2));
console.log('csv linhas',csv.split('\n').length-2,'mercados',Object.keys(out));
