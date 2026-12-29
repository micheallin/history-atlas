// node gap.js from to : years with neither story event, annal item nor none
const fs=require('fs');global.window=global;const T='/mnt/project-files/atlas-template/data/';let Y={};
for(const id of ['mesopotamia','persia','parthia','caliphate','ottoman']){(0,eval)(fs.readFileSync(T+id+'.js','utf8'));for(const e of window.ATLAS_DATA[id].events)for(let y=e.date.y;y<=(e.date.y2||e.date.y);y++)Y[y]=1}
for(const f of ['annals-mideast.js','annals-mideast-2.js'])(0,eval)(fs.readFileSync(T+f,'utf8'));for(const e of [...ANNALS.mideast.items,...ANNALS['mideast-2'].items])for(let y=e.date.y;y<=(e.date.y2||e.date.y);y++)Y[y]=2;
for(const n of [...ANNALS.mideast.none,...ANNALS['mideast-2'].none])for(let y=n.y;y<=(n.y2||n.y);y++)Y[y]=Y[y]||3;
const[a,b]=process.argv.slice(2).map(Number);let m=[],t=0;for(let y=a;y<=b;y++)if(y){t++;if(!Y[y])m.push(y)}
let o=[];for(const y of m){const l=o[o.length-1];if(l&&l[1]===y-1)l[1]=y;else o.push([y,y])}console.log(a,b,'filled',t-m.length,'/',t,'missing',o.map(r=>r[0]===r[1]?r[0]:r[0]+'..'+r[1]).join(' '));
