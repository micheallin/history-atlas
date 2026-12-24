/* node build/validate_annals.js data/annals-europe.js [more files] : checks format, then prints coverage. */
const fs=require('fs'),vm=require('vm'),path=require('path');global.window=global;
const pair=x=>Array.isArray(x)&&x.length===2&&x.every(s=>typeof s==='string'&&s.trim()),yr=y=>Number.isInteger(y)&&y!==0,url=s=>/^https:\/\/\S+$/.test(s||'');
let failed=false;
for(const f of process.argv.slice(2)){
  const key=path.basename(f,'.js').replace(/^annals-/,''),txt=fs.readFileSync(f,'utf8'),bad=[];
  vm.runInThisContext(txt,{filename:f});const A=(window.ANNALS||{})[key];
  if(!A||!Array.isArray(A.items)){console.log(f,'BAD: no ANNALS[\''+key+'\'].items');failed=true;continue;}
  const S=A.sources||{},have=new Set(),seen=new Map();
  Object.entries(S).forEach(([k,s])=>{if(!pair(s.n)||!url(s.u))bad.push('source '+k);});
  const span=(d,w)=>{if(!d||!yr(d.y))return bad.push(w+' date.y');if(d.y2!=null&&(!yr(d.y2)||d.y2<d.y))return bad.push(w+' y2');return true;};
  A.items.forEach((e,i)=>{const w='#'+i+' '+(e.date&&e.date.y)+' '+((e.t||[])[1]||'');
    if(!span(e.date,w))return;if(!pair(e.t))bad.push(w+' t');if(!pair(e.d))bad.push(w+' d');
    const src=[].concat(e.src||[]);if(!src.length||!src.every(s=>S[s]||url(s)))bad.push(w+' src');
    if(e.ll&&(e.ll.length!==2||Math.abs(e.ll[0])>90||Math.abs(e.ll[1])>180||!pair(e.n)))bad.push(w+' ll/n');
    if(e.date.m!=null&&!(e.date.m>=1&&e.date.m<=12))bad.push(w+' m');
    const k=e.date.y+'|'+(e.t||[])[1];if(seen.has(k))bad.push(w+' duplicate');seen.set(k,1);
    for(let y=e.date.y;y<=(e.date.y2||e.date.y);y++)if(y)have.add(y);});
  (A.none||[]).forEach((n,i)=>{const w='none#'+i;if(!span(n,w))return;if(!pair(n.why))bad.push(w+' why');
    for(let y=n.y;y<=(n.y2||n.y);y++)if(have.has(y)){bad.push(w+' covers '+y+', which has an item');break;}});
  const ys=[...have].sort((a,b)=>a-b);
  console.log(f,(txt.length/1024|0)+' KB',A.items.length+' items',ys.length?`${ys.length} years between ${ys[0]} and ${ys[ys.length-1]}`:'empty',bad.length?'BAD':'OK');
  bad.slice(0,20).forEach(b=>console.log('  ',b));if(bad.length>20)console.log('   …',bad.length,'in total');if(bad.length)failed=true;
  if(Buffer.byteLength(txt)>450*1024)console.log('   large file: split it by period (see data/annals.js)');
}
process.exit(failed?1:0);
