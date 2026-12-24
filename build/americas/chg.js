for(const id of process.argv.slice(2)){const A=require('/tmp/w/am/'+id+'.js');const c={...A.map.control0};console.log('\n##### '+id);
for(const e of A.events){const m=[];for(const k in e.set||{}){if(!A.places[k])m.push('??'+k);else if(c[k]!==e.set[k])m.push(A.places[k].n[1]+':'+A.factions[c[k]]?.short[1]+'>'+A.factions[e.set[k]]?.short[1]);c[k]=e.set[k];}
console.log(`[${e.id} ${e.date.y}] ${e.t[1]}${m.length?'\n   ■ '+m.join('；')+'\n   '+e.d[1]+(e.unc?' (unc:'+e.unc[1]+')':''):''}`)}}
