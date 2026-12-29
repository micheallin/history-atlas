global.window={ATLAS_DATA:{}};const id=process.argv[2];require('/tmp/w/site/data/'+id+'.js');const A=window.ATLAS_DATA[id];const c={};
const regs=A.map.regions||A.regions||{};const rn=k=>{const r=regs[k]||(Array.isArray(regs)&&regs.find(x=>x.id===k));return r&&r.n?r.n[1]:k};
for(const k in regs){const r=regs[k];c[r.id||k]=r.f||r.owner||r.c0}
if(process.argv[3])console.log(JSON.stringify(Object.entries(regs)[0]),Object.keys(A.map));
const fn=k=>{const f=A.factions[k];return f?(f.s?f.s[1]:f.short?f.short[1]:k):k};
A.events.forEach((e,i)=>{const ch=[];for(const k in e.set||{}){ch.push(rn(k)+':'+fn(c[k])+'>'+fn(e.set[k]));c[k]=e.set[k]}
if(ch.length)console.log(`#${i+1} ${e.id} ${e.date?e.date.y:''}${e.date&&e.date.y2?'-'+e.date.y2:''} ${e.t[1]}\n  【${ch.join('；')}】\n  ${e.d[1]}`+(e.unc?'\n  ※'+(e.unc[1]||''):''));else console.log(`#${i+1} ${e.id} ${e.date?e.date.y:''} ${e.t[1]}`)});
