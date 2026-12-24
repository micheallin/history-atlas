/* Builds geo/world.js from Natural Earth 50m land (public domain): node world_geo.js land50.json out.js */
const fs=require('fs');const [,,src,out]=process.argv;const TOL=0.07;
const dp=(p,t)=>{const keep=new Uint8Array(p.length);keep[0]=keep[p.length-1]=1;const st=[[0,p.length-1]];
 while(st.length){const [a,b]=st.pop();let m=0,k=-1;const [ax,ay]=p[a],dx=p[b][0]-ax,dy=p[b][1]-ay,l=dx*dx+dy*dy;
  for(let i=a+1;i<b;i++){const ex=p[i][0]-ax,ey=p[i][1]-ay;const t0=l?Math.max(0,Math.min(1,(ex*dx+ey*dy)/l)):0;const d=Math.hypot(ex-t0*dx,ey-t0*dy);if(d>m){m=d;k=i;}}
  if(m>t){keep[k]=1;st.push([a,k],[k,b]);}}
 return p.filter((_,i)=>keep[i]);};
const area=p=>{let s=0;for(let i=0;i<p.length-1;i++)s+=p[i][0]*p[i+1][1]-p[i+1][0]*p[i][1];return Math.abs(s/2)};
const rings=[];for(const f of JSON.parse(fs.readFileSync(src)).features){const g=f.geometry;(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(P=>P.forEach(r=>rings.push(r)));}
const land=rings.filter(r=>area(r)>0.02&&Math.max(...r.map(c=>c[1]))>-60).map(r=>{const h=r.length>>1;return dp(r.slice(0,h+1),TOL).concat(dp(r.slice(h),TOL).slice(1));}).filter(r=>r.length>3).map(r=>r.map(c=>c[0].toFixed(2)+','+c[1].toFixed(2)).join(' '));
const s='window.GEO=window.GEO||{};window.GEO["world"]='+JSON.stringify({land})+';\n';fs.writeFileSync(out,s);console.log(land.length,'rings',s.length);
