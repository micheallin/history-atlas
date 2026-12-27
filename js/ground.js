/* Who holds what ground, shared by the world chronicle (js/world.js) and the story maps (index.html).
   Works on ATLAS_DATA / REGIONS once a story's files are loaded. */
(function(){
'use strict';
/* A story map may run past the date line and count longitudes below -180 (Tokyo = -220.3) or above 180 (Sitka = 224.7). Bring them back to this map.
   An outline moves as a whole, judged by its middle, so one that crosses the date line keeps its shape. */
const wrap=str=>{const q=str.split(' ').map(a=>a.split(',').map(Number));
  const m=q.reduce((n,a)=>n+a[0],0)/q.length,d=m<-180?360:m>180?-360:0;return d?q.map(([x,y])=>+(x+d).toFixed(4)+','+y).join(' '):str;};
/* 1-degree cells covered by outlines: enough to tell whether two of them share the same ground. */
function cellsOf(polys){const out=new Set();polys.forEach(str=>{const q=str.split(' ').map(x=>x.split(',').map(Number)),la=q.map(p=>p[1]);
  for(let y=Math.ceil(Math.min(...la)-.5)+.5;y<Math.max(...la);y++){const xs=[];
    q.forEach((p,i)=>{const n=q[(i+1)%q.length];if((p[1]>y)!==(n[1]>y))xs.push(p[0]+(y-p[1])/(n[1]-p[1])*(n[0]-p[0]));});xs.sort((a,b)=>a-b);
    for(let i=0;i+1<xs.length;i+=2)for(let x=Math.ceil(xs[i]-.5)+.5;x<xs[i+1];x++)out.add(x+','+y);}});return out;}
const count=(cells,set)=>{let n=0;cells.forEach(q=>{if(set.has(q))n++;});return n;};
/* Control in year y: starting state plus every change dated up to that year. */
function control(A,y){const c=Object.assign({},(A.map||{}).control0);A.events.forEach(e=>{if(e.set&&e.date&&e.date.y<=y)Object.assign(c,e.set);});return c;}
/* ---------- groups: a region, or a country where the region is split (ATLAS_REGIONS) ---------- */
const GROUPS=(window.ATLAS_REGIONS||[]).flatMap(r=>r.countries?r.countries.map(c=>({key:r.id+'/'+c.id,label:c.label,region:r.label,rid:r.id,area:c.area})):[{key:r.id,label:r.label,rid:r.id}]);
const groupOf=a=>{const k=GROUPS.find(g=>g.key===a.region||g.key===a.region+'/'+a.country);return k?k.key:'other';};
/* The country whose own ground a region outline stands on, judged by its middle point. */
function homeOf(polys){let n=0,la=0,lo=0;polys.forEach(s=>s.split(' ').forEach(q=>{const [x,y]=q.split(',').map(Number);lo+=x;la+=y;n++;}));la/=n;lo/=n;
  const size=a=>(a[1]-a[0])*(a[3]-a[2]);
  const g=GROUPS.filter(({area:a})=>a&&la>=a[0]&&la<=a[1]&&lo>=a[2]&&lo<=a[3]).sort((x,y)=>size(x.area)-size(y.area))[0];return g?g.key:null;}
/* Regions of a loaded story: [{k, place, polys, cells, home}]. world:false = drawn in the story only.
   Measuring outlines takes time, so js/world.js goes through outlinesOf in small steps; regionsOf does it in one go. */
function outlinesOf(id){const A=ATLAS_DATA[id],RG=(window.REGIONS||{})[id]||{};
  return Object.entries(A.places).filter(([k,p])=>p.k==='region'&&p.world!==false&&RG[k]).map(([k,p])=>[k,p,RG[k]]);}
const measure=([k,p,raw])=>{const polys=raw.map(wrap);return {k,p,polys,cells:cellsOf(polys),home:homeOf(polys)};};
const regionsOf=id=>outlinesOf(id).map(measure);
/* Present-day countries that exist in year y (data/states.js, geo/countries.js). */
let ST=null;
function statesAt(y){
  if(!window.STATES||!window.COUNTRIES)return [];
  ST=ST||Object.entries(STATES).map(([id,when])=>({id,when,exact:(window.STATE_EXACT||{})[id]}));
  return ST.map(s=>{const w=s.when.filter(x=>x[0]<=y).pop(),h=w&&STATE_HOLDERS[w[1]];if(!h)return null;
    s.parts=s.parts||COUNTRIES[s.id].map(rings=>({rings,cells:cellsOf(rings)}));
    return {id:s.id,h:w[1],n:[h[0],h[1]],c:h[2],parts:s.parts,exact:s.exact<=y};}).filter(Boolean);
}
/* ---------- real borders ----------
   From STATE_EXACT[id] on, a country is drawn with its real outline, and the rough areas of the stories only say who holds it.
   shapeOf: bounding box, area and sample points of an outline (rings may be several polygons, even-odd).
   fitOf: how a story's area lies on those countries: {country: {share: part of the area inside it, pts: which of the country's sample points it covers}}. */
const nums=str=>str.split(' ').map(a=>a.split(',').map(Number));
const inside=(x,y,g)=>{let c=false;if(x<g.b[0]||x>g.b[2]||y<g.b[1]||y>g.b[3])return c;
  for(const r of g.r)for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c;};
function shapeOf(rings,want){
  const r=rings.map(nums),b=[1e9,1e9,-1e9,-1e9];r.forEach(q=>q.forEach(([x,y])=>{b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);}));
  let area=0;r.forEach(q=>{let a=0;q.forEach((p,i)=>{const n=q[(i+1)%q.length];a+=p[0]*n[1]-n[0]*p[1];});area+=Math.abs(a/2);});
  const g={r,b,area,pts:[]},d=Math.sqrt(area/want)||.01;
  for(let y=b[1]+d/2;y<b[3];y+=d)for(let x=b[0]+d/2;x<b[2];x+=d)if(inside(x,y,g))g.pts.push([x,y]);
  if(!g.pts.length){const q=r.slice().sort((m,n)=>n.length-m.length)[0];g.pts.push([q.reduce((n,p)=>n+p[0],0)/q.length,q.reduce((n,p)=>n+p[1],0)/q.length]);}
  return g;
}
const SH={};
const exactShape=id=>SH[id]||(SH[id]=shapeOf(COUNTRIES[id].flat(),90));
function fitOf(q){
  if(q.fit)return q.fit;const g=shapeOf(q.polys,50),out={};
  Object.keys(window.STATE_EXACT||{}).forEach(id=>{const s=exactShape(id);if(s.b[0]>g.b[2]||s.b[2]<g.b[0]||s.b[1]>g.b[3]||s.b[3]<g.b[1])return;
    const share=g.pts.filter(p=>inside(p[0],p[1],s)).length/g.pts.length,pts=[];s.pts.forEach((p,i)=>{if(inside(p[0],p[1],g))pts.push(i);});
    if(share||pts.length)out[id]={share,pts};});
  return q.fit=out;
}
/* What the neighbouring countries' own stories show in year y, for a story whose country has around:true.
   Resolves to [{polys, cells, c, f (faction), key}]. If no story covers the year, the latest one before it stands in. */
const RC={};const regs=id=>RC[id]||(RC[id]=regionsOf(id));
async function around(own,y,load){
  const mine=groupOf(own),out=[],near=GROUPS.filter(g=>g.rid===own.region&&g.key!==mine),pick=[];
  await Promise.all(near.map(async g=>{
    const l=ATLASES.filter(a=>groupOf(a)===g.key&&a.regions&&a.from<=y).sort((a,b)=>b.from-a.from).slice(0,2);
    await Promise.all(l.map(a=>Promise.all([load(a.data),load(a.regions)]).catch(()=>{})));
    const ok=l.filter(a=>(window.ATLAS_DATA||{})[a.id]&&(window.REGIONS||{})[a.id]).map(a=>({a,g:g.key,A:ATLAS_DATA[a.id],end:Math.max(...ATLAS_DATA[a.id].events.map(e=>e.date?e.date.y2||e.date.y||-1e9:-1e9))}));
    const on=ok.filter(o=>o.end>=y);pick.push(...(on.length?on:ok.sort((p,q)=>q.end-p.end).slice(0,1)));
  }));
  pick.sort((p,q)=>GROUPS.findIndex(g=>g.key===p.g)-GROUPS.findIndex(g=>g.key===q.g)); // files arrive in any order
  const taken=new Set(),told=new Set(pick.map(o=>o.g));
  /* first every country on its own ground, then the rest where nothing is drawn yet */
  for(const pass of [0,1])for(const o of pick){const c=control(o.A,Math.min(y,o.end));
    regs(o.a.id).forEach(r=>{const f=o.A.factions[c[r.k]];if(!f||!r.cells.size||r.home===mine)return;
      if((r.home===o.g)!==(pass===0))return; if(pass&&r.home&&told.has(r.home)&&r.home!==o.g&&count(r.cells,taken)>0)return;
      if(count(r.cells,taken)>r.cells.size*.5)return;
      r.cells.forEach(q=>taken.add(q));out.push({polys:r.polys,cells:r.cells,f,c:f.c,p:r.p,key:o.a.id+':'+c[r.k]});});}
  return out;
}
window.Ground={wrap,cellsOf,count,control,GROUPS,groupOf,homeOf,outlinesOf,measure,regionsOf,statesAt,exactShape,fitOf,around};
})();
