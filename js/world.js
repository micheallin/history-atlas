/* World chronicle page: one map, one year, every story. Opened by index.html through window.WorldView.
   It reads each story's data file and compares events by date.y (negative = BCE, no year 0). */
(function(){
'use strict';
const C=window.AtlasCore, NS='http://www.w3.org/2000/svg';
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
const T={
 en:{title:'World chronicle',sub:'One map, one year: what was happening in different places at the same time',prev:'Previous year with an event',next:'Next year with an event',year:'Year',range:'Include events within',yrs:n=>n?`± ${n} years`:'this year only',
  terr:'Who holds what',all:'World',loading:'Loading every story…',
  open:'Open in story',openStory:'Open this story',legend:'Shading = territory in that year, simplified from each story. A marker = an event in this period.',
  over:'Stories that share the same years',world:'World events',
  empty:'Reserved: no entries yet',failed:'Could not load',undated:n=>`${n} events in this story have no calendar year and are not shown.`,other:'Other',bc:y=>y<0?`${-y} BC`:`AD ${y}`,
  carryH:'Carried over, not recorded for this year',carry:(s,y,n,z)=>`${s} ends in ${y} and ${n} begins in ${z}. In between, the map keeps the territory of ${y} (pale, dashed). Changes in those years are not recorded here yet.`,
  carryLeg:l=>`Pale, dashed = carried over, not recorded for this year (${l})`,carryTip:y=>`carried over from ${y}`,
  unrev:'Not yet reviewed by a person: ',noneH:'Looked for, no datable record',missH:'Not collected yet for this year',missP:'This atlas has nothing for these places in this year. It does not mean nothing happened.',
  src:'Source',annLoad:'Loading the year-by-year entries…',annals:'Year-by-year entries',minus:'One year earlier',plus:'One year later',sep:', '},
 zh:{title:'世界編年史對照',sub:'同一張地圖、同一個年份，看各地同時發生什麼事',prev:'上一個有事件的年份',next:'下一個有事件的年份',year:'年份',range:'納入前後',yrs:n=>n?`${n} 年內的事件`:'只看當年',
  terr:'勢力範圍',all:'全世界',loading:'正在載入所有故事…',
  open:'在故事中查看',openStory:'開啟這個故事',legend:'色塊＝當年的勢力範圍（取自各故事，已簡化）　標記＝這段時間的事件',
  over:'年代重疊的故事',world:'世界大事',
  empty:'預留，尚未填入',failed:'無法載入',undated:n=>`這個故事有 ${n} 個事件沒有可對照的年份，未列出。`,other:'其他',bc:y=>y<0?`西元前 ${-y} 年`:`西元 ${y} 年`,
  carryH:'沿用前一段的版圖，不是當年的紀錄',carry:(s,y,n,z)=>`「${s}」到${y}為止，「${n}」從${z}開始。中間這段時間，地圖沿用${y}的版圖（淡色虛線），其間的變化尚未收錄。`,
  carryLeg:l=>`淡色虛線＝沿用前段版圖，非當年紀錄（${l}）`,carryTip:y=>`沿用${y}的版圖`,
  unrev:'內容尚未經人工審閱：',noneH:'查過，無可考紀錄',missH:'這一年尚未收錄',missP:'本圖還沒有這些地區當年的資料，不代表當時沒有事情發生。',
  src:'出處',annLoad:'逐年條目載入中…',annals:'逐年條目',minus:'前一年',plus:'後一年',sep:'、'}
};
const t=()=>T[C.lang()], tx=C.tx, esc=C.esc;
const css=`
#world{grid-template-columns:minmax(0,1.7fr) minmax(330px,1fr)}
#world .lanes{max-height:34vh;overflow:auto;border:1px solid var(--line);border-radius:10px;background:var(--panel);padding:4px 0;flex:none}
#world .lane{display:grid;grid-template-columns:128px minmax(0,1fr);align-items:center;height:24px}
#world .lane>button{border:0;background:none;text-align:left;padding:0 8px;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#world .lgrp{display:grid;grid-template-columns:128px minmax(0,1fr);align-items:center;height:26px;font-size:12.5px;font-weight:700;border-top:1px solid var(--line);position:sticky;top:-4px;z-index:1;background:var(--panel)}
#world .lgrp span{padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#world .lgrp .trk{cursor:default}
#world .trk b{position:absolute;top:10px;height:6px;background:var(--muted);opacity:.7}
#world .an{padding:4px 8px 8px;border-radius:8px}
#world .an.hit{background:color-mix(in srgb,var(--accent) 14%,transparent)}
#world .an p{margin:0;font-size:14.5px}
#world .an b{font-size:15px}
#world .yb{width:32px;height:32px;padding:0;border:1px solid var(--line);border-radius:6px;background:var(--panel);font-size:16px;line-height:1}
#world .gh{font-family:var(--display);font-size:19px;margin:18px 0 4px;padding-top:8px;border-top:1px solid var(--line)}
#world .trk{position:relative;height:100%;margin-right:14px;cursor:pointer}
#world .trk i{position:absolute;top:5px;height:14px;border-radius:3px;background:var(--c);opacity:.75;min-width:4px}
#world .trk i.gap{background:none;border:0;border-top:2px dashed var(--c);height:0;top:11px;border-radius:0}
#world .trk i.leg{background:none;border:1.5px dashed var(--c)}
#world .trk u{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--ink)}
#world .trk span{position:absolute;font-size:11px;color:var(--muted);transform:translateX(-50%);white-space:nowrap;top:3px}
#world .trk em{font-size:12px;font-style:normal;color:var(--muted)}
#world .lane.on>button{font-weight:700}
#wmap{position:absolute;inset:0;width:100%;height:100%;cursor:grab;display:block}
#world .panel h2{font-family:var(--display);font-size:26px;line-height:1.2;margin:0 0 4px}
#world .wev{padding:8px 10px;border-radius:8px}
#world .wev.hit{background:color-mix(in srgb,var(--c) 18%,transparent)}
#world .wev{padding:3px 8px}
#world .wev summary{cursor:pointer;font-size:14px;line-height:1.45}
#world .wev summary b{font-weight:500}
#world .wev p{margin:2px 0 4px;font-size:14px}
#world .ovl{display:flex;flex-wrap:wrap;gap:6px}
#world .yr{width:92px;font:inherit;padding:4px 6px;border:1px solid var(--line);border-radius:6px;background:var(--panel);color:var(--ink)}
@media (max-width:1000px){#world .lanes{max-height:none}#world .lane,#world .lgrp{grid-template-columns:104px minmax(0,1fr)}#world .yb{width:40px;height:40px}}`;
let root,S=[],Y=null,win=5,terr=true,hit=null,ready=null,moved=false,failed=[],YEARS=[],R0=-600,R1=1900;
const v={k:1,x:0,y:0};let W=800,H=500;
const K=Math.cos(35*Math.PI/180)*10, P=(la,lo)=>[(lo+180)*K,(85-la)*10];
const $=s=>root.querySelector(s);
const path=s=>'M'+s.split(' ').map(q=>{const [lo,la]=q.split(',').map(Number),p=P(la,lo);return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join('L')+'Z';
/* A story map may run past the date line and count longitudes below -180 (Tokyo = -220.3). Bring them back to this map.
   An outline moves as a whole, judged by its middle, so one that crosses the date line keeps its shape. */
const lon=x=>x<-180?x+360:x;
const wrap=str=>{const q=str.split(' ').map(a=>a.split(',').map(Number));
  return q.reduce((n,a)=>n+a[0],0)/q.length<-180?q.map(([x,y])=>+(x+360).toFixed(4)+','+y).join(' '):str;};
/* Years on a continuous axis: 1 BC (-1) and AD 1 are neighbours. */
const ax=y=>y<0?y+1:y, un=a=>a<=0?a-1:a;
const pct=y=>(ax(y)-ax(R0))/(ax(R1)-ax(R0))*100;
const near=(a,b,w)=>ax(b)>=ax(Y)-w&&ax(a)<=ax(Y)+w;

function build(){
  document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
  root=document.createElement('main'); root.id='world'; root.hidden=true;
  root.innerHTML=`<section class="left"><div class="mapwrap"><svg id="wmap" role="img"><g id="wvp"><g id="wland"></g><g id="wterr"></g></g><g id="wov"></g></svg>
   <div class="datebig" id="wbig"></div><div class="mapctl"><div class="seg" id="wviews"></div><div class="zoom"><button id="wzin" aria-label="Zoom in">+</button><button id="wzout" aria-label="Zoom out">−</button></div></div><div class="maplegend" id="wleg"></div></div>
   <div class="transport"><button class="tbtn" id="wprev">◀</button><button class="tbtn" id="wnext">▶</button><input type="range" id="wslider" style="flex:1;min-width:80px;accent-color:var(--accent);height:28px"></div>
   <div class="bar"><span><label for="wyear" id="wly"></label> <button class="yb" id="wm1">−</button> <input class="yr" id="wyear" type="number" step="1"> <button class="yb" id="wp1">+</button></span><label><span id="wlr"></span> <select id="wwin"></select></label><label><input type="checkbox" id="wt" checked> <span id="wlt"></span></label></div>
   <div class="lanes" id="wlanes"></div></section><section class="right"><div class="panel" id="wpanel" aria-live="polite"></div></section>`;
  document.querySelector('.app').appendChild(root);
  const svg=$('#wmap');let d=null;
  svg.addEventListener('pointerdown',e=>{if(e.target.closest('.mk'))return;d=[e.clientX-v.x,e.clientY-v.y];svg.setPointerCapture(e.pointerId);});
  svg.addEventListener('pointermove',e=>{if(!d)return;moved=true;v.x=e.clientX-d[0];v.y=e.clientY-d[1];apply();});
  ['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>d=null));
  const zoom=(f,cx,cy)=>{moved=true;const k=Math.max(.1,Math.min(40,v.k*f)),r=k/v.k;v.x=cx-(cx-v.x)*r;v.y=cy-(cy-v.y)*r;v.k=k;apply();};
  svg.addEventListener('wheel',e=>{e.preventDefault();const r=svg.getBoundingClientRect();zoom(e.deltaY<0?1.25:.8,e.clientX-r.left,e.clientY-r.top);},{passive:false});
  $('#wzin').onclick=()=>zoom(1.4,W/2,H/2);$('#wzout').onclick=()=>zoom(1/1.4,W/2,H/2);
  $('#wslider').oninput=e=>set(un(+e.target.value));
  $('#wyear').onchange=e=>{const n=Math.round(+e.target.value);if(n)set(n);else e.target.value=Y;};
  const step=n=>{if(Y!=null)set(un(ax(Y)+n));};$('#wm1').onclick=()=>step(-1);$('#wp1').onclick=()=>step(1);
  document.addEventListener('keydown',e=>{if(root.hidden||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
    if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1);});
  $('#wprev').onclick=()=>{const l=YEARS.filter(y=>y<Y);if(l.length)set(l[l.length-1]);};
  $('#wnext').onclick=()=>{const l=YEARS.find(y=>y>Y);if(l!=null)set(l);};
  $('#wwin').onchange=e=>{win=+e.target.value;render();};
  $('#wt').onchange=e=>{terr=e.target.checked;render();};
  
  new ResizeObserver(()=>{if(root.hidden)return;const r=svg.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;if(moved)apply();else fit(...VIEW.old);}).observe($('.mapwrap'));
}
const VIEW={all:[-56,78,-170,180],old:[2,60,-12,150]};
function fit(a,b,c,e){const p=P(b,c),q=P(a,e),k=Math.min((W-20)/(q[0]-p[0]),(H-20)/(q[1]-p[1]));v.k=k;v.x=W/2-k*(p[0]+q[0])/2;v.y=H/2-k*(p[1]+q[1])/2;apply();}

async function load(){
  await Promise.all([C.load('geo/world.js'),C.load('data/world.js'),C.load('data/annals.js').catch(()=>{})]);
  AF=(window.ANNALS_FILES||[]).map(f=>Object.assign({},f));
  await Promise.all(ATLASES.map(async a=>{
    try{await C.load(a.data);}catch(e){failed.push(a);return;}
    if(a.regions)try{await C.load(a.regions);}catch(e){}
  }));
  const spans=WORLD.spans||{};
  S=ATLASES.filter(a=>(window.ATLAS_DATA||{})[a.id]).map(a=>{
    const A=ATLAS_DATA[a.id],evs=A.events.filter(e=>e.date&&Number.isFinite(e.date.y)&&e.date.y!==0),sp=spans[a.id];
    const s={id:a.id,reviewed:!!a.reviewed,group:groupOf(a),n:a.label,c:(A.meta||{}).accent||'#777',A,evs,undated:A.events.length-evs.length,leg:!evs.length&&sp?sp:null};
    if(evs.length){s.y=Math.min(...evs.map(e=>e.date.y));s.y2=Math.max(...evs.map(e=>e.date.y2||e.date.y));}
    else if(sp){s.y=sp.y;s.y2=sp.y2;}
    const RG=(window.REGIONS||{})[a.id]||{};
    s.reg=Object.entries(A.places).filter(([k,p])=>p.k==='region'&&p.world!==false&&RG[k]) // world:false = drawn in the story only
      .map(([k,p])=>{const o=RG[k].map(wrap);return [k,p,o.map(path).join(''),cellsOf(o),homeOf(o)];});
    s.cells=new Set(s.reg.flatMap(q=>[...q[3]]));
    return s;}).filter(s=>s.y!=null);
  S.sort((a,b)=>rank(a.group)-rank(b.group)||a.y-b.y); findGaps();
  const we=(WORLD.events||[]).filter(e=>e.date&&e.date.y);
  if(we.length)S.push({id:null,n:[T.en.world,T.zh.world],c:'#5d6b73',evs:we,reg:[],undated:0,A:null,y:we.length?Math.min(...we.map(e=>e.date.y)):null,y2:we.length?Math.max(...we.map(e=>e.date.y2||e.date.y)):null});
  const ys=S.flatMap(s=>s.y==null?[]:[s.y,s.y2]);
  R0=un(Math.floor((ax(Math.min(...ys))-20)/50)*50);R1=Math.ceil((Math.max(...ys)+10)/50)*50;
  YEARS=[...new Set(S.flatMap(s=>s.evs.map(e=>e.date.y)))].sort((a,b)=>a-b);
  const sl=$('#wslider');sl.min=ax(R0);sl.max=ax(R1);
  $('#wland').innerHTML=`<path class="land" fill-rule="evenodd" d="${GEO.world.land.map(path).join('')}"/>`;
}
/* ---------- groups: a region, or a country where the region is split (ATLAS_REGIONS) ---------- */
const GROUPS=(window.ATLAS_REGIONS||[]).flatMap(r=>r.countries?r.countries.map(c=>({key:r.id+'/'+c.id,label:c.label,region:r.label,area:c.area})):[{key:r.id,label:r.label}]);
const groupOf=a=>{const k=GROUPS.find(g=>g.key===a.region||g.key===a.region+'/'+a.country);return k?k.key:'other';};
const rank=k=>{const i=GROUPS.findIndex(g=>g.key===k);return i<0?GROUPS.length:i;};
const groupName=k=>{const g=GROUPS.find(x=>x.key===k);return !g?t().other:g.region?tx(g.region)+(C.lang()==='zh'?'・':' · ')+tx(g.label):tx(g.label);};
/* The country whose own ground a region outline stands on, judged by its middle point. */
function homeOf(polys){let n=0,la=0,lo=0;polys.forEach(s=>s.split(' ').forEach(q=>{const [x,y]=q.split(',').map(Number);lo+=x;la+=y;n++;}));la/=n;lo/=n;
  const size=a=>(a[1]-a[0])*(a[3]-a[2]);
  const g=GROUPS.filter(({area:a})=>a&&la>=a[0]&&la<=a[1]&&lo>=a[2]&&lo<=a[3]).sort((x,y)=>size(x.area)-size(y.area))[0];return g?g.key:null;}
/* ---------- gaps between stories ----------
   When a story ends and the next story of the same group covering the same ground starts later, the map keeps the
   last known territory, drawn pale and dashed, up to CARRY_MAX years. Longer gaps stay blank and are named in the panel. */
const CARRY_MAX=150, SAME_AREA=.35;
/* 1-degree cells covered by region outlines, enough to tell whether two stories share the same ground. */
function cellsOf(polys){const out=new Set();polys.forEach(str=>{const q=str.split(' ').map(x=>x.split(',').map(Number)),la=q.map(p=>p[1]);
  for(let y=Math.ceil(Math.min(...la)-.5)+.5;y<Math.max(...la);y++){const xs=[];
    q.forEach((p,i)=>{const n=q[(i+1)%q.length];if((p[1]>y)!==(n[1]>y))xs.push(p[0]+(y-p[1])/(n[1]-p[1])*(n[0]-p[0]));});xs.sort((a,b)=>a-b);
    for(let i=0;i+1<xs.length;i+=2)for(let x=Math.ceil(xs[i]-.5)+.5;x<xs[i+1];x++)out.add(x+','+y);}});return out;}
function shared(a,b){let n=0;a.forEach(c=>{if(b.has(c))n++;});return n/(Math.min(a.size,b.size)||1);}
function findGaps(){
  const L=S.filter(s=>s.id&&s.evs.length);
  L.forEach(s=>{const n=L.filter(o=>o!==s&&o.group===s.group&&o.y2>s.y2&&shared(s.cells,o.cells)>=SAME_AREA).sort((a,b)=>a.y-b.y)[0];
    const len=n?ax(n.y)-ax(s.y2)-1:0;s.carry=len>0&&len<=CARRY_MAX?n:null;});
}
const active=s=>s.evs.length>0&&Y>=s.y&&Y<=s.y2;
const carried=()=>S.filter(s=>s.carry&&Y>s.y2&&Y<s.carry.y);
/* ---------- year-by-year annals (data/annals.js lists the files; format is described there) ---------- */
let AF=[],AIDX=new Map(),lanesFor='';   // AIDX: group -> {by: Map(year -> entries), none: [ranges]}
const inFile=(f,y)=>f.y==null||(ax(y)>=ax(f.y)&&ax(y)<=ax(f.y2));
function addAnnals(f){
  const A=(window.ANNALS||{})[f.src.replace(/^.*annals-|\.js$/g,'')];if(!A)return;
  const g=AIDX.get(f.group)||{by:new Map(),none:[]};AIDX.set(f.group,g);
  (A.items||[]).forEach(e=>{const d=e.date;if(!d||!d.y||!e.t)return;
    e.links=[].concat(e.src||[]).map(k=>(A.sources||{})[k]||{u:k}).filter(x=>/^https:/.test(x.u||''));
    for(let a=ax(d.y);a<=ax(d.y2||d.y);a++){const y=un(a);if(!g.by.has(y))g.by.set(y,[]);g.by.get(y).push(e);}});
  g.none.push(...(A.none||[]));
  YEARS=[...new Set([...YEARS,...(A.items||[]).map(e=>e.date&&e.date.y).filter(Boolean)])].sort((a,b)=>a-b);
  lanesFor='';
}
/* Load only the files that cover the year on screen; draw again when they arrive. */
function needAnnals(){
  const l=AF.filter(f=>!f.state&&inFile(f,Y));if(!l.length)return;
  l.forEach(f=>f.state='loading');
  Promise.all(l.map(f=>C.load(f.src).then(()=>{f.state='ok';addAnnals(f);},()=>{f.state='bad';}))).then(render);
}
const annalsAt=k=>{const g=AIDX.get(k);return g&&g.by.get(Y)||[];};
const noneAt=k=>{const g=AIDX.get(k);return g&&g.none.find(n=>ax(Y)>=ax(n.y)&&ax(Y)<=ax(n.y2||n.y));};
const exact=e=>ax(e.date.y)<=ax(Y)&&ax(e.date.y2||e.date.y)>=ax(Y);
/* Years with entries, merged into at most a few hundred bars for the overview. */
function annalBars(k){
  const g=AIDX.get(k),N=400,on=new Set(),bars=[],q=y=>Math.max(0,Math.min(N-1,Math.floor(pct(y)/100*N)));if(g)g.by.forEach((v,y)=>on.add(q(y)));
  AF.filter(f=>f.group===k&&f.y!=null&&f.state!=='ok').forEach(f=>{for(let i=q(f.y);i<=q(f.y2);i++)on.add(i);});
  [...on].sort((a,b)=>a-b).forEach(i=>{const l=bars[bars.length-1];if(l&&l[1]===i)l[1]=i+1;else bars.push([i,i+1]);});
  return bars.map(([a,b])=>`<b style="left:${a/N*100}%;width:${(b-a)/N*100}%"></b>`).join('');
}
/* Control in year y: starting state plus every change dated up to that year. */
function control(s,y){const c=Object.assign({},(s.A.map||{}).control0);s.A.events.forEach(e=>{if(e.set&&e.date&&e.date.y<=y)Object.assign(c,e.set);});return c;}
function drawTerr(){
  const g=$('#wterr');g.textContent='';if(!terr)return;
  const draw=(s,y,old)=>{const c=control(s,y);
    s.reg.forEach(([k,p,d,cells,home])=>{const f=s.A.factions[c[k]];if(!f)return;
      if(home&&home!==s.group&&told.has(home)&&toldBy(home,cells))return; // that country's own story draws it
      if(old&&cells.size&&shared(cells,now)>.5)return;
      const e=el('path',{d,'fill-rule':'evenodd','vector-effect':'non-scaling-stroke','stroke-width':old?1.2:.8,'stroke-opacity':old?.8:.7,'fill-opacity':old?.16:.38},g);
      if(old){e.setAttribute('stroke-dasharray','5 4');e.setAttribute('class','carried');}
      e.style.fill=e.style.stroke=f.c;el('title',{},e).textContent=tx(p.n)+' · '+tx(f.n)+(old?' · '+t().carryTip(t().bc(y)):'');});};
  const L=S.filter(s=>s.A&&active(s)),now=new Set(L.flatMap(s=>[...s.cells]));
  /* What each country's own stories draw on its own ground this year. A neighbour's outline gives way only where that covers it, so no hole opens. */
  const told=new Map();
  L.forEach(s=>{const c=control(s,Y),m=told.get(s.group)||told.set(s.group,new Set()).get(s.group);
    s.reg.forEach(([k,,,cells,home])=>{if(s.A.factions[c[k]]&&(!home||home===s.group))cells.forEach(q=>m.add(q));});});
  const toldBy=(g,cells)=>{let n=0;cells.forEach(q=>{if(told.get(g).has(q))n++;});return cells.size>0&&n>=cells.size/2;}; // outlines too small to measure (Hong Kong, Dalian) stay, drawn on top
  carried().forEach(s=>draw(s,s.y2,true)); L.forEach(s=>draw(s,Y,false));
}
const where=(s,e)=>s.A?s.A.places[e.at]:(e.ll?{ll:e.ll,n:e.n||['','']}:null);
const found=()=>S.map(s=>({s,l:s.evs.filter(e=>near(e.date.y,e.date.y2||e.date.y,win))})).filter(x=>x.l.length);
function apply(){$('#wvp').setAttribute('transform',`translate(${v.x} ${v.y}) scale(${v.k})`);drawMarks();}
function drawMarks(){
  const g=$('#wov');g.textContent='';if(Y==null)return;const boxes=[],pts=new Map();
  const ann=GROUPS.map(g=>({s:{id:'annals/'+g.key,c:'#5d6b73',A:null},l:annalsAt(g.key).filter(e=>e.ll)}));
  [...found(),...ann].forEach(({s,l})=>l.forEach((e,i)=>{const p=where(s,e);if(!p)return;const k=s.id+'|'+(e.at||e.id||i),o=pts.get(k),dist=Math.abs(ax(e.date.y)-ax(Y));if(!o||dist<o.dist)pts.set(k,{s,e,p,dist});}));
  const L=[...pts.values()].sort((a,b)=>a.dist-b.dist).map(o=>{const q=P(o.p.ll[0],lon(o.p.ll[1]));o.x=q[0]*v.k+v.x;o.y=q[1]*v.k+v.y;return o;}).filter(o=>o.x>0&&o.y>0&&o.x<W&&o.y<H);
  L.forEach(o=>boxes.push([o.x-6,o.y-9,12]));
  L.forEach(({s,e,x,y})=>{
    const m=el('g',{class:'mk',transform:`translate(${x} ${y})`,tabindex:0,role:'button','aria-label':tx(e.t)},g);
    el('circle',{r:14,fill:'transparent'},m);const c=el('circle',{r:hit===e?7:5,stroke:'var(--panel)','stroke-width':1.5},m);c.style.fill=s.c;
    const pick=()=>{hit=e;drawMarks();panel();const h=$('.hit');if(h)h.scrollIntoView({block:'nearest'});};
    m.onclick=pick;m.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();pick();}};
    const txt=tx(e.t),w=[...txt].reduce((n,ch)=>n+(ch.charCodeAt(0)>255?13:6.8),0)+6;
    for(const bx of [x+9,x-9-w]){if(bx<0||bx+w>W||boxes.some(b=>bx<b[0]+b[2]&&bx+w>b[0]&&y-9<b[1]+18&&y+9>b[1]))continue;boxes.push([bx,y-9,w]);el('text',{x:bx,y:y+4,class:'lbl'},g).textContent=txt;break;}
  });
}
function lanes(){
  const b=$('#wlanes'),want=C.lang();
  if(lanesFor===want){cursor();return;}
  const keep=b.scrollTop;lanesFor=want;b.textContent='';
  const span=ax(R1)-ax(R0),step=[25,50,100,200,250,500,1000].find(n=>span/n<=7)||1000;let tk='';
  for(let a=Math.ceil(ax(R0)/step)*step;a<=ax(R1);a+=step){const y=a===0?1:(a<0?a-1:a),p=pct(y);if(p<3||p>97)continue;const n=a<0?-a:y;tk+=`<span style="left:${p}%">${a<0?(C.lang()==='zh'?'前 '+n:n+' BC'):n}</span>`;}
  const row=(h,cls)=>{const r=document.createElement('div');r.className='lane '+(cls||'');r.innerHTML=h;b.appendChild(r);
    r.querySelector('.trk').onclick=e=>{const q=e.currentTarget.getBoundingClientRect();set(un(Math.round(ax(R0)+(e.clientX-q.left)/q.width*span)));};return r;};
  row(`<span></span><div class="trk">${tk}</div>`);
  let gk;
  S.forEach(s=>{if(s.id&&s.group!==gk){gk=s.group;const h=document.createElement('div');h.className='lgrp';h.innerHTML=`<span>${esc(groupName(gk))}</span><div class="trk ann" title="${t().annals}">${annalBars(gk)}</div>`;b.appendChild(h);}
    const has=s.y!=null;
    const r=row(`<button title="${esc(tx(s.n))}">${esc(tx(s.n))}</button><div class="trk" style="--c:${esc(s.c)}">${has?`<i class="${s.leg?'leg':''}" style="left:${pct(s.y)}%;width:${pct(s.y2)-pct(s.y)}%"></i>${s.carry?`<i class="gap" style="left:${pct(s.y2)}%;width:${pct(s.carry.y)-pct(s.y2)}%"></i>`:''}`:`<em>${t().empty}</em>`}<u></u></div>`);r.dataset.a=has?ax(s.y):'';r.dataset.b=has?ax(s.y2):'';
    r.querySelector('button').onclick=()=>{if(has)set(s.y);};});
  cursor();b.scrollTop=keep;
}
function cursor(){const y=ax(Y),x=pct(Y)+'%';
  $('#wlanes').querySelectorAll('.lane[data-a]').forEach(r=>{r.classList.toggle('on',r.dataset.a!==''&&y>=+r.dataset.a&&y<=+r.dataset.b);r.querySelector('u').style.left=x;});}
/* Periods in which the largest set of stories runs side by side. */
let OV=null;
function overlaps(){return OV||(OV=findOverlaps());}
function findOverlaps(){
  const L=S.filter(s=>s.y!=null&&s.id),cut=[...new Set(L.flatMap(s=>[ax(s.y),ax(s.y2)+1]))].sort((a,b)=>a-b),seg=[];
  for(let i=0;i<cut.length-1;i++){const on=L.filter(s=>ax(s.y)<=cut[i]&&ax(s.y2)>=cut[i+1]-1);seg.push({a:un(cut[i]),b:un(cut[i+1]-1),on});}
  const sub=(x,z)=>z&&z.on.length>x.on.length&&x.on.every(s=>z.on.includes(s));
  return seg.filter((x,i)=>x.on.length>1&&!sub(x,seg[i-1])&&!sub(x,seg[i+1]));
}
function panel(){
  const p=$('#wpanel'),f=found();
  let h=`<h2>${esc(t().bc(Y))}</h2>`;
  const old=carried();
  if(old.length)h+=`<div class="warn"><b>${t().carryH}</b>${old.map(s=>`<div>${esc(t().carry(tx(s.n),t().bc(s.y2),tx(s.carry.n),t().bc(s.carry.y)))}</div>`).join('')}</div>`;
  const evs=({s,l})=>{h+=`<div class="phase" style="--c:${esc(s.c)}"><i></i>${esc(tx(s.n))}</div>`;
    l.slice().sort((a,b)=>a.date.y-b.date.y).forEach(e=>{const w=where(s,e);h+=`<details class="wev${hit===e?' hit':''}"${hit===e?' open':''} style="--c:${esc(s.c)}"><summary><b>${esc(tx(e.t))}</b> <span class="muted small">${esc(C.dateLabel(e))}${w?' · '+esc(tx(w.n)):''}</span></summary><p>${esc(tx(e.d))}</p>${s.id?`<button class="linkbtn" data-s="${esc(s.id)}" data-e="${esc(e.id)}">${t().open}</button>`:(/^https?:/.test(e.src||'')?`<a href="${esc(e.src)}" target="_blank" rel="noopener">${esc(e.src)}</a>`:'')}</details>`;});
    if(s.undated)h+=`<p class="muted small">${t().undated(s.undated)}</p>`;};
  const entry=e=>{const d=e.date,more=d.m||d.y2||d.approx||d.label||d.note?C.dateLabel(e):'';
    return `<div class="an${hit===e?' hit':''}"><b>${esc(tx(e.t))}</b>${more?` <span class="muted small">${esc(more)}</span>`:''}<p>${esc(tx(e.d))}</p><span class="small">${e.links.map(x=>`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n?tx(x.n):t().src)}</a>`).join(' · ')}</span></div>`;};
  const none=[],miss=[],pending=AF.some(x=>x.state==='loading');
  GROUPS.forEach(g=>{const own=f.filter(x=>x.s.id&&x.s.group===g.key),an=annalsAt(g.key);
    if(!an.length&&!own.some(x=>x.l.some(exact))){const n=noneAt(g.key);if(n)none.push([g,n]);else if(!AF.some(x=>x.group===g.key&&x.state==='loading'))miss.push(g);}
    if(!an.length&&!own.length)return;
    h+=`<h3 class="gh">${esc(groupName(g.key))}</h3>`+an.map(entry).join('');own.forEach(evs);});
  f.filter(x=>!GROUPS.some(g=>x.s.group===g.key)).forEach(evs);
  S.filter(s=>s.leg&&near(s.y,s.y2,win)).forEach(s=>{h+=`<div class="phase" style="--c:${esc(s.c)}"><i></i>${esc(tx(s.n))}</div><div class="warn">${esc(tx(s.leg.note))}</div><p><button class="linkbtn" data-s="${esc(s.id)}">${t().openStory}</button></p>`;});
  if(pending)h+=`<p class="muted small">${t().annLoad}</p>`;
  if(none.length)h+=`<h3 class="gh">${t().noneH}</h3>`+none.map(([g,n])=>`<p class="small"><b>${esc(groupName(g.key))}</b> ${esc(tx(n.why))}</p>`).join('');
  if(miss.length)h+=`<h3 class="gh">${t().missH}</h3><p>${miss.map(g=>esc(groupName(g.key))).join(t().sep)}</p><p class="muted small">${t().missP}</p>`;
  /* Name what is on screen and has not been read by the site's owner (reviewed:true in ATLASES or ANNALS_FILES). */
  const raw=[...(AF.some(x=>!x.reviewed&&annalsAt(x.group).length)?[t().annals]:[]),...f.filter(x=>x.s.id&&!x.s.reviewed).map(x=>tx(x.s.n)),...S.filter(s=>s.leg&&!s.reviewed&&near(s.y,s.y2,win)).map(s=>tx(s.n))];
  if(raw.length)h=h.replace('</h2>',()=>`</h2><p class="muted small">${t().unrev}${raw.map(esc).join(t().sep)}</p>`);
  const o=overlaps();
  if(o.length)h+=`<details class="wev"><summary>${t().over}</summary><div class="ovl">${o.map(x=>`<button class="chip" data-y="${x.a}" data-z="${x.b}">${esc(x.on.map(s=>tx(s.n)).join(' × '))} <span class="muted">${esc(t().bc(x.a))}${x.b!==x.a?'–'+esc(t().bc(x.b)):''}</span></button>`).join('')}</div></details>`;
  if(failed.length)h+=`<div class="warn">${t().failed}: ${failed.map(a=>esc(tx(a.label))).join(', ')}</div>`;
  p.innerHTML=h;
  p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>C.open(b.dataset.s,b.dataset.e));
  p.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{const a=+b.dataset.y,z=+b.dataset.z,mid=un(Math.round((ax(a)+ax(z))/2));
    const inn=YEARS.filter(y=>y>=a&&y<=z).sort((m,n)=>Math.abs(ax(m)-ax(mid))-Math.abs(ax(n)-ax(mid)));set(inn.length?inn[0]:mid);});
}
function set(y){Y=un(Math.max(ax(R0),Math.min(ax(R1),ax(y))));hit=null;render();$('#wpanel').scrollTop=0;}
function render(){
  if(!root||root.hidden)return;
  document.querySelector('#h1').textContent=t().title;document.querySelector('#sub').textContent=t().sub;document.title=t().title;
  $('#wmap').setAttribute('aria-label',t().title);
  $('#wly').textContent=t().year;$('#wlr').textContent=t().range;$('#wlt').textContent=t().terr;{const old=Y==null||!terr?[]:carried();$('#wleg').textContent=t().legend+(old.length?'　'+t().carryLeg(old.map(s=>tx(s.n)+' '+t().bc(s.y2)).join('、')):'');}
  ['prev','next'].forEach(k=>{const b=$('#w'+k);b.title=t()[k];b.setAttribute('aria-label',t()[k]);});
  [['#wm1','minus'],['#wp1','plus']].forEach(([q,k])=>{$(q).title=t()[k];$(q).setAttribute('aria-label',t()[k]);});
  $('#wslider').setAttribute('aria-label',t().year);
  $('#wwin').innerHTML=[0,5,10,25,50].map(n=>`<option value="${n}">${t().yrs(n)}</option>`).join('');$('#wwin').value=win;
  const vw=$('#wviews');vw.textContent='';[['old',{en:'Eurasia',zh:'歐亞'}],['all',{en:T.en.all,zh:T.zh.all}]].forEach(([k,n])=>{const b=document.createElement('button');b.textContent=tx(n);b.onclick=()=>{moved=true;fit(...VIEW[k]);};vw.appendChild(b);});
  if(Y==null){$('#wpanel').innerHTML=`<p>${t().loading}</p>`;return;}
  $('#wbig').textContent=t().bc(Y);$('#wslider').value=ax(Y);$('#wyear').value=Y;
  $('#wprev').disabled=!YEARS.some(y=>y<Y);$('#wnext').disabled=!YEARS.some(y=>y>Y);
  needAnnals();lanes();panel();drawTerr();drawMarks();
}
window.WorldView={
  async show(year){if(!root)build();root.hidden=false;render();
    try{await(ready=ready||load());}catch(e){ready=null;$('#wpanel').innerHTML=`<p>${t().failed}: ${esc(e.message)}</p>`;return;}
    if(Number.isFinite(year)&&year)set(year);else if(Y==null)set(YEARS.find(y=>y>=1590)||YEARS[0]);else render();},
  hide(){if(root)root.hidden=true;}, render, gaps:()=>S.filter(s=>s.carry).map(s=>[s.id,s.y2,s.carry.id,s.carry.y]), isOpen:()=>!!root&&!root.hidden, set
};
})();
