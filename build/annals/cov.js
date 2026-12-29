// node cov.js key[,key2] stories y0 y1 sampleStep
global.window=global;const fs=require('fs'),cp=require('child_process');const [ks,st,a,b,n]=process.argv.slice(2);
const h=new Set(),I=[];for(const k of ks.split(',')){(0,eval)(fs.readFileSync('/home/user/atlas/data/annals-'+k+'.js','utf8'));const A=ANNALS[k];A.items.forEach(i=>{h.add(i.date.y);I.push(i)});A.none.forEach(n=>{for(let y=n.y;y<=(n.y2||n.y);y++)h.add(y)})}
const s=new Set(JSON.parse(cp.execFileSync('node',['/root/w/ann/sy2.js',st,'1'])));const m=[];for(let y=+a;y<=+b;y++)if(y&&!h.has(y)&&!s.has(y))m.push(y);console.log('missing',m.length,m.join(' '));
if(+n)I.filter((x,k)=>k%+n==5).forEach(i=>console.log(i.date.y,i.t[1],'|',i.d[1],'|',i.t[0],'|',i.d[0]));
