global.window={};const fs=require('fs');eval(fs.readFileSync(process.argv[2],'utf8'));const A=window.ATLAS_DATA[process.argv[3]];
const bad=[];const chk=p=>{if(typeof p==='string'&&!A.places[p])bad.push('place:'+p)};
const ids=new Set();
A.events.forEach(e=>{if(ids.has(e.id))bad.push('dup:'+e.id);ids.add(e.id);chk(e.at);(e.r||[]).forEach(r=>(r.p||r).forEach(chk));Object.keys(e.set||{}).forEach(k=>{if(!A.places[k])bad.push('set:'+k); if(!A.factions[e.set[k]])bad.push('fac:'+e.set[k])});(e.who||[]).forEach(w=>{if(!A.people[w])bad.push('who:'+w)});(e.side||[]).forEach(w=>{if(!A.factions[w])bad.push('side:'+w)});(e.units||[]).forEach(u=>{if(!A.factions[u.f])bad.push('unit:'+u.f)});(e.src||[]).forEach(w=>{if(!A.sources[w])bad.push('src:'+w)});if(!A.phases.find(p=>p.id===e.ph))bad.push('ph:'+e.ph);if(e.grp&&!(A.groups||{})[e.grp])bad.push('grp:'+e.grp)});
Object.values(A.people).forEach(p=>{if(!A.factions[p.f])bad.push('pf:'+p.f)});
Object.entries(A.map.control0||{}).forEach(([k,f])=>{if(!A.places[k])bad.push('c0:'+k)});
Object.entries(A.places).forEach(([k,p])=>{if(p.k==='region'&&!(k in (A.map.control0||{})))bad.push('noc0:'+k)});
console.log(process.argv[3],A.events.length,'events',bad.length?bad:'OK');
/* Dates must be comparable across stories (world chronicle); works must have the agreed shape. */
const d2=[];const pair=x=>Array.isArray(x)&&x.length===2&&x.every(Boolean);
A.events.forEach(e=>{const d=e.date||{};if(!Number.isInteger(d.y)||d.y===0)d2.push('no comparable date.y:'+e.id);if(d.y2!=null&&(!Number.isInteger(d.y2)||d.y2<d.y))d2.push('y2:'+e.id);
(e.works||[]).forEach((w,i)=>{if(!pair(w.work)||!pair(w.says)||(w.author&&!pair(w.author)))d2.push('works pair:'+e.id+'#'+i);if(!/^https?:/.test(w.src||'')&&!A.sources[w.src])d2.push('works src:'+e.id+'#'+i)})});
console.log('dates/works',d2.length?d2.slice(0,8).concat(d2.length>8?['… '+d2.length+' in total']:[]):'OK');
