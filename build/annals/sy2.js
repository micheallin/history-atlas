const fs=require('fs');global.window={};for(const f of process.argv[2].split(','))(0,eval)(fs.readFileSync('/home/user/atlas/data/'+f+'.js','utf8'));
const s=new Set();for(const k in window.ATLAS_DATA)for(const e of window.ATLAS_DATA[k].events)for(let y=e.date.y;y<=(process.argv[3]?(e.date.y2||e.date.y):e.date.y);y++)s.add(y);console.log(JSON.stringify([...s]));
