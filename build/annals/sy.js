const fs=require('fs');global.window={};const [a,b,...S]=process.argv.slice(2);for(const f of S)(0,eval)(fs.readFileSync('/home/user/atlas/data/'+f+'.js','utf8'));
const s=new Set();for(const k in window.ATLAS_DATA)for(const e of window.ATLAS_DATA[k].events)s.add(e.date.y);const o=[];for(let y=+a;y<=+b;y++)if(y&&!s.has(y))o.push(y);console.log(o.length,o.join(' '));
