global.window={};const fs=require('fs');const id=process.argv[2];eval(fs.readFileSync('data/'+id+'.js','utf8'));const A=window.ATLAS_DATA[id];
const c={...A.map.control0};const n=f=>f?(A.factions[f]?.n?.[1]||f):'∅';
console.log('##',id);
A.events.forEach((e,i)=>{const g={};for(const k in e.set||{}){if(c[k]!==e.set[k]){const s=n(c[k])+'>'+n(e.set[k]);(g[s]=g[s]||[]).push((A.places[k].n||[k,k])[1]);c[k]=e.set[k]}}
const ch=Object.entries(g).map(([s,r])=>s+': '+r.join('、')).join('; ');
console.log((ch?'*':' ')+(i+1),e.id,(e.date.y||'')+(e.date.y2?'~'+e.date.y2:''),e.t[1]+(ch||process.argv[3]?'|'+e.d[1]+(ch?' 【'+ch+'】':''):''))});
