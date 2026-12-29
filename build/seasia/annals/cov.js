const fs=require('fs'),vm=require('vm');global.window=global;process.chdir('/home/user/ha');
const G={mainland:['vietnam','burmathai'],islands:['malaya','indonesia','philippines'],early:['seaancient']},o={};
for(const g in G){const s=new Set();for(const id of G[g]){const ctx={};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync('data/'+id+'.js','utf8'),ctx);
 const D=Object.values(ctx.ATLAS_DATA||ctx.ATLAS||{}).concat(Object.values(ctx)).flatMap(x=>x&&x.events?[x]:x&&typeof x=='object'&&x!==ctx?Object.values(x).filter(z=>z&&z.events):[]);
 const E=D[0]&&D[0].events;if(!E){console.log(id,Object.keys(ctx));continue}
 E.forEach(e=>{if(e.date&&e.date.y)for(let y=e.date.y;y<=(e.date.y2||e.date.y);y++)s.add(y)})}
 o[g]=[...s].sort((a,b)=>a-b);console.log(g,o[g].length,o[g].filter(y=>y>=1500).length,o[g].join(' '))}
fs.writeFileSync('/home/user/sea/cov.json',JSON.stringify(o));
