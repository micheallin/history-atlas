const fs=require('fs');global.window={};eval(fs.readFileSync('out/koxinga.js','utf8'));const A=window.ATLAS_DATA.koxinga;
const n=s=>s.replace(/\{\{annotate\|\([^}]*\}\}/g,'').replace(/\{\{[^{}]*\}\}/g,'').replace(/[\s「」『』，。！？；：、…\[\]|'"“”]/g,'');
const t=fs.readdirSync('dl').filter(f=>/^z_/.test(f)).map(f=>[f,n(fs.readFileSync('dl/'+f,'utf8'))]);
A.events.forEach(e=>(e.works||[]).forEach(w=>{if(!w.quote)return;const parts=w.quote[1].split('……').map(n);const hit=parts.map(p=>(t.find(x=>x[1].includes(p))||['MISSING'])[0]);console.log(e.id,hit.join(' '),hit.includes('MISSING')?w.quote[1]:'')}));
console.log(A.events.length, A.events.filter(e=>e.works).length);
let prev=0;A.events.forEach(e=>{const v=e.date.y*1e4+(e.date.m||0)*100+(e.date.d||0);if(v<prev)console.log('order',e.id);prev=v});
