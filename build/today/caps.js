/* data/capitals.js from b/cities.txt + b/caps.txt: a capital is kept only where a region of that story lies under it, and shown only while its power holds that region */
const fs=require('fs');const L=require('../ids.js');global.ATLAS_REGIONS=[];require('../t/js/ground.js');
const C={};fs.readFileSync(__dirname+'/cities.txt','utf8').trim().split('\n').forEach(l=>{const [id,en,zh,ll]=l.split('|');C[id]=[...ll.split(',').map(Number),en,zh];});
const rules=fs.readFileSync(__dirname+'/caps.txt','utf8').split('\n').filter(l=>l.trim()&&l[0]!=='#').map(l=>{const i=l.lastIndexOf('=');let [re,only]=l.slice(0,i).trim().split('@');
  return {src:l,re:new RegExp(re),only:only&&only.split(','),n:0,caps:l.slice(i+1).trim()==='x'?[]:l.slice(i+1).split(',').map(s=>{const m=s.trim().match(/^(\w+):(-?\d+)~(-?\d+)$/);if(!m||!C[m[1]])throw l;return [m[1],+m[2],+m[3]];})};});
const inR=(x,y,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c;};
const seg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);};
const out={},no=[],lost=[],used={};
for(const {id,A,from} of L){const src=fs.readFileSync(__dirname+'/../t/index.html','utf8').match(new RegExp(`\\{id:'${id}'.*?regions:'([^']+)'`));if(!src)continue;require('../t/'+src[1]);
 const R=Object.entries(REGIONS[id]).filter(([k])=>A.places[k]).map(([k,p])=>[k,p.map(s=>s.split(' ').map(q=>q.split(',').map(Number)))]);
 const evs=A.events;const rows=[];
 for(const [f,F] of Object.entries(A.factions)){const n=F.n[1],r=rules.find(r=>r.re.test(n)&&(!r.only||r.only.includes(id)));
  if(!r){no.push(id+':'+n);continue;}r.n++;
  for(const [c,a,b] of r.caps){const [la,lo]=C[c];
   const near=R.map(([k,ps])=>{let d=9;for(const p of ps){for(const X of [lo,lo-360,lo+360]){if(inR(X,la,p)){d=0;break;}for(let i=0;i<p.length;i++)d=Math.min(d,seg(X,la,p[i],p[(i+1)%p.length]));}if(!d)break;}return [k,d];}).filter(x=>x[1]<.45).sort((p,q)=>p[1]-q[1]);
   const ks=near.filter(x=>x[1]===0).map(x=>x[0]);const use=ks.length?ks:near.slice(0,1).map(x=>x[0]);
   // does it ever show?
   const ctl={...((A.map||{}).control0)};let on=false,over=false;for(const e of evs){Object.assign(ctl,e.set||{});const y=(e.date||{}).y||0;if(y>=a&&y<=b){over=true;if(use.some(k=>ctl[k]===f))on=true;}}
   if(on){rows.push([f,c,a,b,use.join(' ')]);used[c]=C[c];}else if(over)lost.push(`${id}:${n.slice(-14)} ${C[c][3]} ${a}~${b} ${use.join(',')||'-'} ${use.map(k=>ctl[k])}`);}
 }if(rows.length)out[id]=rows;}
const j=JSON.stringify;
fs.writeFileSync('n/data/capitals.js',`/* Capitals. Built by build/caps.js from build/cities.txt and build/caps.txt.
   CITIES: id -> [lat, lon, English, 中文].
   CAPITALS: story -> [faction, city, first year, last year, regions the city stands in]. Shown while that faction holds one of those regions. */
window.CITIES={\n${Object.entries(used).map(([k,v])=>j(k)+':'+j(v)).join(',\n')}\n};
window.CAPITALS={\n${Object.entries(out).map(([k,v])=>j(k)+':'+j(v)).join(',\n')}\n};\n`);
console.log('stories',Object.keys(out).length,'without',L.map(x=>x.id).filter(x=>!out[x]).join(),'rows',Object.values(out).flat().length,'cities',Object.keys(used).length);
console.log('RULES UNUSED\n'+rules.filter(r=>!r.n).map(r=>r.src.slice(0,50)).join('\n'));console.log('LOST',lost.length+'\n'+lost.join('\n'));fs.writeFileSync('no.txt',no.join('\n'));
