global.window={};const fs=require('fs'),id=process.argv[2];eval(fs.readFileSync('/tmp/w/site/data/'+id+'.js','utf8'));eval(fs.readFileSync('/tmp/w/site/geo/regions-'+id+'.js','utf8'));
const A=window.ATLAS_DATA[id],R=window.REGIONS[id];const p=Object.keys(A.places).filter(k=>A.places[k].k==='region');
console.log('no shape',p.filter(k=>!R[k]),'no place',Object.keys(R).filter(k=>!A.places[k]));
let y=-9999;A.events.forEach(e=>{const t=e.date.y+(e.date.m||0)/12;if(t<y-1e-9)console.log('order',e.id);y=e.date.m?t:Math.max(y,e.date.y)});
const u=new Set(A.events.flatMap(e=>[...e.who,...(e.r||[]).map(r=>r.by).flat()]));console.log('unused people',Object.keys(A.people).filter(k=>!u.has(k)));
const us=new Set(A.events.flatMap(e=>[...(e.src||[]),...(e.works||[]).map(w=>w.src)]));console.log('unused src',Object.keys(A.sources).filter(k=>!us.has(k)));
const by=(A.events.flatMap(e=>(e.r||[]).map(r=>r.by))).filter(b=>typeof b==='string'&&!A.people[b]);console.log('bad by',by);
