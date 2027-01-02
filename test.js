const fs=require('fs');
const {P,UPDATED}=new Function(fs.readFileSync(__dirname+'/programs.js','utf8')+';return {P,UPDATED}')();
const bad=[],ids=new Set(),d=/^\d{4}-\d\d-\d\d$/;
for(const p of P){
 for(const k of['id','n','amt','sub','when','who','tip','u','ok'])if(!p[k])bad.push(`${p.id||p.n}: missing ${k}`);
 if(ids.has(p.id))bad.push(`${p.id}: repeated id`);ids.add(p.id);
 if(!/^https:\/\//.test(p.u))bad.push(`${p.id}: link is not https`);
 if(!!p.from!==!!p.to)bad.push(`${p.id}: needs both dates or neither`);
 if(p.from&&(!d.test(p.from)||!d.test(p.to)||p.from>p.to||![0,1].includes(p.sure)))bad.push(`${p.id}: bad dates`);
 if(p.sure&&p.to&&!p.open){const m=new Date(p.to+'T00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',month:'long',day:'numeric'});if(!new RegExp(m+'(?!\\d)').test(p.when))bad.push(`${p.id}: "when" doesn't mention ${m}`)}
 if(p.t&&!['work','class'].includes(p.t))bad.push(`${p.id}: bad type`);
}
const seen=new Set();
for(const dc of'yn')for(const stage of['9','10','11','12','cc','col','gap'])for(const age of[13,14,16,18,22,25])for(const hs of['pub','oth','ged'])for(const plan of['pub','area','hbcu','priv','any','none'])for(const gpa of['3','2.5','2','?'])for(const need of'yn'){const a={dc,stage,age,hs,plan,gpa,need,cs:'n'};for(const p of P)if(p.ok(a)){seen.add(p.id);for(const k of['amt','sub'])if(typeof p[k]==='function'&&!p[k](a))bad.push(`${p.id}: empty ${k}`)}}
for(const i of ids)if(!seen.has(i))bad.push(`${i}: nobody can ever see it`);
console.log(bad.length?bad.join('\n'):`OK: ${P.length} programs, updated ${UPDATED}`);process.exit(bad.length?1:0);
