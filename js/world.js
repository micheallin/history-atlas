/* World chronicle page: one map, one year, every story. Opened by index.html through window.WorldView.
   It reads each story's data file and compares events by date.y (negative = BCE, no year 0).
   With a region id (address #world/asia) it becomes that region's page: its own stories, years and entries,
   while the map still shades the neighbours. Needs js/ground.js. */
(function(){
'use strict';
const C=window.AtlasCore, Gr=window.Ground, NS='http://www.w3.org/2000/svg';
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
const T={
 en:{title:'World chronicle',sub:'One map, one year: what was happening in different places at the same time',prev:'Previous year with an event',next:'Next year with an event',year:'Year',range:'Include events within',yrs:n=>n?`± ${n} years`:'this year only',
  sizeH:'Map height: drag, or use the arrow keys. Double-click to reset.',sizeW:'Map width: drag, or use the arrow keys. Double-click to reset.',openAll:'Open all',shutAll:'Close all',nStories:n=>`${n} stories`,
  terr:'Who holds what',all:'World',loading:'Opening the map…',more:(a,b)=>`Loading more stories: ${a} of ${b}`,
  open:'Open in story',openStory:'Open this story',legend:'Shading = territory that year, simplified. Dot = event.',
  over:'Stories that share the same years',world:'World events',
  empty:'Reserved: no entries yet',failed:'Could not load',undated:n=>`${n} events in this story have no calendar year and are not shown.`,other:'Other',bc:y=>y<0?`${-y} BC`:`AD ${y}`,
  regT:r=>`${r}: the whole region`,regS:r=>`Every story of the region on one map, year by year. Shading of neighbouring areas is shown too.`,zone:'Area shown',
  cap:'capital or seat of power',capLeg:'★ = capital or seat of power',realLeg:'Countries follow today’s real borders (Natural Earth); disputed ground is coloured by who holds it in the stories',who:n=>`On the map (${n})`,
  stLeg:'Whole country = no story for this year, today’s border',stTip:'today’s border, no story for this year',
  carryH:'Carried over, not recorded for this year',carry:'No data for these places in this year. The map keeps the last territory of an earlier story (pale, dashed); later changes are not recorded here yet: ',
  earlyTip:'approximate, before the story begins',earlyLeg:'Before a story begins its ground is shown roughly: it changes colour in the year a town was founded, a treaty signed or a state began or ended, and distant parts often followed later or never',
  carryLeg:'Pale, dashed = last territory of an earlier story',carryTip:y=>`carried over from ${y}`,
  unrev:'Not yet reviewed by a person: ',noneH:'Looked for, no datable record',missH:'Not collected yet for this year',missP:'This atlas has nothing for these places in this year. It does not mean nothing happened.',
  src:'Source',annLoad:'Loading the year-by-year entries…',annals:'Year-by-year entries',minus:'One year earlier',plus:'One year later',sep:', '},
 zh:{title:'世界編年史對照',sub:'同一張地圖、同一個年份，看各地同時發生什麼事',prev:'上一個有事件的年份',next:'下一個有事件的年份',year:'年份',range:'納入前後',yrs:n=>n?`${n} 年內的事件`:'只看當年',
  sizeH:'上下拖拉調整地圖高度（也可用方向鍵），點兩下還原',sizeW:'左右拖拉調整地圖寬度（也可用方向鍵），點兩下還原',openAll:'全部展開',shutAll:'全部收合',nStories:n=>`${n} 個故事`,
  terr:'勢力範圍',all:'全世界',loading:'地圖開啟中…',more:(a,b)=>`其他故事載入中：${a}／${b}`,
  open:'在故事中查看',openStory:'開啟這個故事',legend:'色塊＝當年勢力範圍（已簡化）　圓點＝事件',
  over:'年代重疊的故事',world:'世界大事',
  empty:'預留，尚未填入',failed:'無法載入',undated:n=>`這個故事有 ${n} 個事件沒有可對照的年份，未列出。`,other:'其他',bc:y=>y<0?`西元前 ${-y} 年`:`西元 ${y} 年`,
  regT:r=>`${r}整區`,regS:r=>`把這一區所有故事放在同一張地圖，逐年一起看；鄰近區域的版圖也會畫出來`,zone:'顯示範圍',
  cap:'首都或統治中心',capLeg:'★＝首都或統治中心',realLeg:'國家輪廓＝今日實際國界（Natural Earth）；爭議地區依故事裡的實際控制者上色',who:n=>`畫面上的勢力（${n}）`,
  stLeg:'整塊國家＝當年沒有故事，畫今日國界',stTip:'以今日國界示意，當年還沒有故事',
  carryH:'沿用前一段的版圖，不是當年的紀錄',carry:'這些故事已經結束，之後的資料還沒有收錄。地圖先畫它們最後的版圖（淡色虛線），其間的變化沒有反映：',
  earlyTip:'故事開始之前的概略範圍',earlyLeg:'故事開始以前的地方只畫概略範圍，換色年份取城鎮建立、條約簽訂或政權起訖的那年；偏遠地方往往更晚才被控制，或始終自主',
  carryLeg:'淡色虛線＝沿用前段故事的版圖',carryTip:y=>`沿用${y}的版圖`,
  unrev:'內容尚未經人工審閱：',noneH:'查過，無可考紀錄',missH:'這一年尚未收錄',missP:'本圖還沒有這些地區當年的資料，不代表當時沒有事情發生。',
  src:'出處',annLoad:'逐年條目載入中…',annals:'逐年條目',minus:'前一年',plus:'後一年',sep:'、'}
};
const t=()=>T[C.lang()], tx=C.tx, esc=C.esc;
const css=`
#world{grid-template-columns:minmax(0,1.7fr) minmax(330px,1fr)}
#world.setw{grid-template-columns:minmax(0,1fr) var(--rw)}
#world .right{position:relative}
#world .mapwrap{min-height:180px}
#world.seth .mapwrap{flex:0 1 var(--mh);height:auto}
#world.seth .lanes{flex:1 1 90px;max-height:none;min-height:90px}
#world .grip{touch-action:none;display:flex;align-items:center;justify-content:center;background:none}
#world .grip::before{content:'';border-radius:3px;background:var(--muted);opacity:.55}
#world .grip:hover::before,#world .grip:focus-visible::before,#world .grip.on::before{background:var(--accent);opacity:1}
#world .gripy{flex:none;height:14px;margin:-7px 0 -6px;cursor:row-resize}
#world .gripy::before{width:56px;height:5px}
#world .gripx{position:absolute;left:0;top:0;bottom:0;width:12px;cursor:col-resize;z-index:3}
#world .gripx::before{width:5px;height:56px}
#world .lanes{max-height:34vh;overflow:auto;border:1px solid var(--line);border-radius:10px;background:var(--panel);padding:4px 0;flex:none}
#world .lane{display:grid;grid-template-columns:128px minmax(0,1fr);align-items:center;height:24px}
#world .lane>button{border:0;background:none;text-align:left;padding:0 8px;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#world .lgrp{display:grid;grid-template-columns:128px minmax(0,1fr);align-items:center;height:26px;font-size:12.5px;font-weight:700;border-top:1px solid var(--line);position:sticky;top:-4px;z-index:1;background:var(--panel)}
#world .lgrp>button,#world .all{border:0;background:none;text-align:left;padding:0 6px 0 8px;font-size:12.5px;font-weight:700;height:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#world .lgrp>button::before{content:'▸';display:inline-block;width:14px;color:var(--muted)}
#world .lgrp>button[aria-expanded="true"]::before{content:'▾'}
#world .lgrp>button:hover,#world .all:hover{color:var(--accent)}
#world .all{font-weight:500;color:var(--accent)}
#world .lgrp .trk i{top:6px;height:13px}
#world .trk b{position:absolute;top:10px;height:6px;background:var(--muted);opacity:.7}
#world .an{padding:4px 8px 8px;border-radius:8px}
#world .an.hit{background:color-mix(in srgb,var(--accent) 14%,transparent)}
#world .an p{margin:0;font-size:14.5px}
#world .an b{font-size:15px}
#world .yb{width:32px;height:32px;padding:0;border:1px solid var(--line);border-radius:6px;background:var(--panel);font-size:16px;line-height:1}
#world .gh{font-family:var(--display);font-size:19px;margin:18px 0 4px;padding-top:8px;border-top:1px solid var(--line)}
#world .trk{position:relative;height:100%;margin-right:14px;cursor:pointer}
#world .trk i{position:absolute;top:5px;height:14px;border-radius:3px;background:var(--c);opacity:.75;min-width:4px}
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
@media (max-width:1000px){#world .lanes{max-height:none}#world.seth .mapwrap{flex:none;height:var(--mh)}#world.seth .lanes{flex:none;min-height:0}#world .gripx{display:none}#world .gripy{height:28px;margin:-8px 0}#world .lgrp{height:40px}#world .lgrp .trk i{top:13px}#world .lgrp .trk b{top:17px}#world .lane,#world .lgrp{grid-template-columns:128px minmax(0,1fr)}#world .yb{width:40px;height:40px}}`;
let root,S=[],Y=null,win=5,terr=true,hit=null,ready=null,moved=false,failed=[],YEARS=[],scope=null,vkey='old',R0=-600,R1=1900;
const v={k:1,x:0,y:0};let W=800,H=500;
const K=Math.cos(35*Math.PI/180)*10, P=(la,lo)=>[(lo+180)*K,(85-la)*10];
const $=s=>root.querySelector(s);
const path=s=>'M'+s.split(' ').map(q=>{const [lo,la]=q.split(',').map(Number),p=P(la,lo);return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join('L')+'Z';
const lon=x=>x<-180?x+360:x>180?x-360:x;
/* The map runs on past the date line: everything is drawn once more one turn to the east (PW), so the Pacific can be seen whole. scr: place -> screen. */
const PW=360*K, scr=(la,lo)=>{const q=P(la,lon(lo));let x=q[0]*v.k+v.x;const e=x+PW*v.k;if(x<0&&e<W)x=e;return [x,q[1]*v.k+v.y];};
/* Years on a continuous axis: 1 BC (-1) and AD 1 are neighbours. */
const ax=y=>y<0?y+1:y, un=a=>a<=0?a-1:a;
const pct=y=>(ax(y)-ax(R0))/(ax(R1)-ax(R0))*100;
const near=(a,b,w)=>ax(b)>=ax(Y)-w&&ax(a)<=ax(Y)+w;

function build(){
  document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
  root=document.createElement('main'); root.id='world'; root.hidden=true;
  root.innerHTML=`<section class="left"><div class="mapwrap"><svg id="wmap" role="img"><g id="wvp"><g id="wland"></g><g id="wterr"></g><g id="wwrap" display="none"><use href="#wland"/><use href="#wterr"/></g></g><g id="wov"></g></svg>
   <div class="datebig" id="wbig"></div><div class="mapctl"><select id="wviews"></select><div class="zoom"><button id="wzin" aria-label="Zoom in">+</button><button id="wzout" aria-label="Zoom out">−</button></div></div><div class="maplegend"><button class="lgbtn" aria-expanded="true"></button><div id="wleg"></div></div></div>
   <div class="grip gripy" id="wgh" role="separator" aria-orientation="horizontal" tabindex="0"></div>
   <div class="transport"><button class="tbtn" id="wprev">◀</button><button class="tbtn" id="wnext">▶</button><input type="range" id="wslider" style="flex:1;min-width:80px;accent-color:var(--accent);height:28px"></div>
   <div class="bar"><span><label for="wyear" id="wly"></label> <button class="yb" id="wm1">−</button> <input class="yr" id="wyear" type="number" step="1"> <button class="yb" id="wp1">+</button></span><label><span id="wlr"></span> <select id="wwin"></select></label><label><input type="checkbox" id="wt" checked> <span id="wlt"></span></label></div>
   <div class="lanes" id="wlanes"></div></section><section class="right"><div class="grip gripx" id="wgw" role="separator" aria-orientation="vertical" tabindex="0"></div><div class="panel" id="wpanel" aria-live="polite"></div></section>`;
  document.querySelector('.app').appendChild(root); grips();
  const svg=$('#wmap');let d=null;
  svg.addEventListener('pointerdown',e=>{if(e.target.closest('.mk'))return;d=[e.clientX-v.x,e.clientY-v.y];svg.setPointerCapture(e.pointerId);});
  svg.addEventListener('pointermove',e=>{if(!d)return;moved=true;v.x=e.clientX-d[0];v.y=e.clientY-d[1];apply();});
  ['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>d=null));
  const zoom=(f,cx,cy)=>{moved=true;const k=Math.max(.1,Math.min(40,v.k*f)),r=k/v.k;v.x=cx-(cx-v.x)*r;v.y=cy-(cy-v.y)*r;v.k=k;apply();};
  svg.addEventListener('wheel',e=>{e.preventDefault();const r=svg.getBoundingClientRect();zoom(e.deltaY<0?1.25:.8,e.clientX-r.left,e.clientY-r.top);},{passive:false});
  $('#wzin').onclick=()=>zoom(1.4,W/2,H/2);$('#wzout').onclick=()=>zoom(1/1.4,W/2,H/2);
  let want=null;$('#wslider').oninput=e=>{if(want==null)requestAnimationFrame(()=>{const y=want;want=null;set(y);});want=un(+e.target.value);}; // one redraw per frame while dragging
  $('#wyear').onchange=e=>{const n=Math.round(+e.target.value);if(n)set(n);else e.target.value=Y;};
  const step=n=>{if(Y!=null)set(un(ax(Y)+n));};$('#wm1').onclick=()=>step(-1);$('#wp1').onclick=()=>step(1);
  document.addEventListener('keydown',e=>{if(root.hidden||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
    if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1);});
  $('#wprev').onclick=()=>{const l=YEARS.filter(y=>y<Y);if(l.length)set(l[l.length-1]);};
  $('#wnext').onclick=()=>{const l=YEARS.find(y=>y>Y);if(l!=null)set(l);};
  $('#wwin').onchange=e=>{win=+e.target.value;render();};
  $('#wt').onchange=e=>{terr=e.target.checked;render();};
  
  new ResizeObserver(()=>{if(root.hidden)return;const r=svg.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;if(moved)apply();else fit(...VIEW[vkey]);}).observe($('.mapwrap'));
}
/* ---------- map size: two grips, remembered in localStorage 'atlas-world-size' as {h: map height, w: width of the text column} ---------- */
function grips(){
  let z={};try{z=JSON.parse(localStorage.getItem('atlas-world-size'))||{};}catch(e){}
  const box=$('.left'),wide=()=>window.innerWidth>1000;
  const put=()=>{
    if(z.h)z.h=Math.round(Math.max(180,Math.min(wide()&&box.clientHeight?box.clientHeight-215:window.innerHeight*.9,z.h)));
    if(z.w&&root.clientWidth)z.w=Math.round(Math.max(280,Math.min(root.clientWidth-420,z.w)));
    root.classList.toggle('seth',!!z.h);root.classList.toggle('setw',!!z.w&&wide());
    root.style.setProperty('--mh',(z.h||0)+'px');root.style.setProperty('--rw',(z.w||0)+'px');};
  const keep=()=>{try{localStorage.setItem('atlas-world-size',JSON.stringify(z));}catch(e){}};
  const wire=(id,key,size,sign,axis,less,more)=>{const g=$(id);let d=null;
    g.onpointerdown=e=>{d={at:e[axis],n:size()};g.setPointerCapture(e.pointerId);g.classList.add('on');e.preventDefault();g.focus({preventScroll:true});};
    g.onpointermove=e=>{if(!d||e[axis]===d.at&&!z[key])return;z[key]=d.n+sign*(e[axis]-d.at);put();};
    g.onpointerup=g.onpointercancel=()=>{if(!d)return;d=null;g.classList.remove('on');keep();};
    g.ondblclick=()=>{delete z[key];put();keep();};
    g.onkeydown=e=>{const n=e.key===less?-24:e.key===more?24:0;if(!n)return;e.preventDefault();e.stopPropagation();z[key]=size()+sign*n;put();keep();};};
  wire('#wgh','h',()=>$('.mapwrap').offsetHeight,1,'clientY','ArrowUp','ArrowDown');
  wire('#wgw','w',()=>$('.right').offsetWidth,-1,'clientX','ArrowLeft','ArrowRight');
  put();
}
const VIEW={all:[-56,78,-170,180],old:[2,60,-12,150]};(window.ATLAS_REGIONS||[]).forEach(q=>{if(q.view)VIEW[q.id]=q.view;});
function fit(a,b,c,e){const p=P(b,c),q=P(a,e),k=Math.min((W-20)/(q[0]-p[0]),(H-20)/(q[1]-p[1]));v.k=k;v.x=W/2-k*(p[0]+q[0])/2;v.y=H/2-k*(p[1]+q[1])/2;apply();}

/* ---------- loading ----------
   The page opens at once and fills in: first this region's stories, those nearest the year on screen before others,
   then the rest in the background. Outlines are fetched and measured only for the years looked at, in short steps, so the page never freezes. */
async function base(){
  await Promise.all([C.load('geo/countries.js').catch(()=>{}),C.load('data/states.js').catch(()=>{}),C.load('geo/world.js'),C.load('data/world.js'),C.load('data/annals.js').catch(()=>{}),C.load('data/before.js').catch(()=>{}),C.load('data/capitals.js').catch(()=>{})]);
  AF=(window.ANNALS_FILES||[]).map(f=>Object.assign({},f));
  const we=(WORLD.events||[]).filter(e=>e.date&&e.date.y);
  if(we.length)S.push({id:null,n:[T.en.world,T.zh.world],c:'#5d6b73',evs:we,reg:[],undated:0,A:null,y:Math.min(...we.map(e=>e.date.y)),y2:Math.max(...we.map(e=>e.date.y2||e.date.y))});
  $('#wland').innerHTML=`<path class="land" fill-rule="evenodd" d="${GEO.world.land.map(path).join('')}"/>`;
}
const got=new Set(); // ids asked for
let done=0;
const allIn=()=>done>=ATLASES.length;
async function fill(){
  const far=a=>{const d=before(a.id)?0:ax(Y)-ax(a.from??1);return (scope&&a.region!==scope?1e6:0)+(d>=0?d:5e4-d);};
  for(;;){
    const a=ATLASES.filter(x=>!got.has(x.id)).sort((x,y)=>far(x)-far(y))[0];if(!a)return;
    got.add(a.id);
    try{await C.load(a.data);addStory(a);}catch(e){failed.push(a);}
    done++;later();
  }
}
function addStory(a){
  const A=ATLAS_DATA[a.id],evs=A.events.filter(e=>e.date&&Number.isFinite(e.date.y)&&e.date.y!==0),sp=(WORLD.spans||{})[a.id];
  const s={id:a.id,ix:ATLASES.indexOf(a),src:a.regions,reviewed:!!a.reviewed,group:groupOf(a),n:a.label,c:(A.meta||{}).accent||'#777',A,evs,undated:A.events.length-evs.length,leg:!evs.length&&sp?sp:null,reg:[]};
  if(evs.length){s.y=Math.min(...evs.map(e=>e.date.y));s.y2=Math.max(...evs.map(e=>e.date.y2||e.date.y));}
  else if(sp){s.y=sp.y;s.y2=sp.y2;}else return;
  S.push(s);S.sort((x,y)=>!x.id-!y.id||rank(x.group)-rank(y.group)||x.y-y.y||x.ix-y.ix);span();
}
/* data/before.js: who held a story's ground in the years before its first event. Returns {region: power} for the year on screen, or null. */
const before=id=>{const b=(window.GROUND_BEFORE||{})[id],a=b&&ATLASES.find(x=>x.id===id);return b&&ax(Y)>=ax(b.from)&&ax(Y)<ax(a.from)?b:null;};
function heldBefore(b){const c={};b.set.forEach(([y,h])=>{if(y<=Y)for(const f in h)h[f].forEach(k=>{if(!b.only||b.only.includes(k))c[k]=f;});});return c;}
/* Outlines of the stories whose ground can show in the year on screen. */
let line=Promise.resolve();
function needGround(){
  S.filter(s=>s.src&&!s.asked&&s.evs.length&&(before(s.id)||Y>=s.y&&ax(Y)-ax(s.y2)<=CARRY_MAX)).forEach(s=>{s.asked=true;
    C.load(s.src).then(()=>{line=line.then(async()=>{const out=[];let t0=performance.now();
      for(const o of Gr.outlinesOf(s.id)){const q=Gr.measure(o);if(s.y2>=1946&&window.STATE_EXACT)Gr.fitOf(q);out.push([q.k,q.p,q.polys.map(path).join(''),q.cells,q.home,q.fit]);
        if(performance.now()-t0>12){await new Promise(k=>setTimeout(k));t0=performance.now();}}
      s.reg=out;s.ok=true;later();}).catch(()=>{s.ok=true;});},()=>{s.ok=true;});});
}
/* Redraw soon, once for everything that arrived meanwhile. */
let due=null;
function later(){if(due==null)due=setTimeout(()=>{due=null;render();},allIn()?60:350);}
/* The years on the slider and the timeline: from the first story shown to the last year that has anything in it, never beyond. */
function span(){
  const ys=[...mine().flatMap(s=>s.y==null?[]:[s.y,s.y2]),...ATLASES.filter(a=>Number.isFinite(a.from)&&(!scope||a.region===scope)).map(a=>a.from),...AF.filter(f=>f.y!=null&&inScope(f.group)).map(f=>f.y)];if(!ys.length)return;
  R0=un(Math.floor((ax(Math.min(...ys))-20)/50)*50);R1=Math.max(...S.flatMap(s=>s.y==null?[]:[s.y2]),allIn()?-1e9:new Date().getFullYear());
  YEARS=[...new Set([...mine().flatMap(s=>s.evs.map(e=>e.date.y)),...ann()])].sort((a,b)=>a-b);
  const sl=$('#wslider');sl.min=ax(R0);sl.max=ax(R1);lanesFor='';OV=null;
}
const ann=()=>[...AIDX].flatMap(([k,g])=>inScope(k)?g.start:[]);
/* ---------- groups: a region, or a country where the region is split (ATLAS_REGIONS) ---------- */
const GROUPS=Gr.GROUPS, groupOf=Gr.groupOf;
const inScope=k=>!scope||GROUPS.some(g=>g.key===k&&g.rid===scope);
const shownGroups=()=>GROUPS.filter(g=>!scope||g.rid===scope);
/* The stories this page is about: all of them, or the chosen region's. */
const mine=()=>scope?S.filter(s=>s.id&&inScope(s.group)):S;
const rank=k=>{const i=GROUPS.findIndex(g=>g.key===k);return i<0?GROUPS.length:i;};
const groupName=k=>{const g=GROUPS.find(x=>x.key===k);return !g?t().other:g.region?tx(g.region)+(C.lang()==='zh'?'・':' · ')+tx(g.label):tx(g.label);};
/* ---------- when a story ends ----------
   Its ground keeps the last known territory, pale and dashed, until another story covers it, up to CARRY_MAX years.
   From the modern age on, data/states.js names the country instead (js/ground.js statesAt). */
const CARRY_MAX=165;
const active=s=>s.evs.length>0&&Y>=s.y&&Y<=s.y2;
let REAL=false; // real borders in use for the year on screen (drawTerr, step 4)
let OLD=[],BASE=false,EARLY=false,HOLD=new Map(); // filled by drawTerr: ended stories still on the map, whether present-day outlines are used, and holder names
/* ---------- year-by-year annals (data/annals.js lists the files; format is described there) ---------- */
let AF=[],AIDX=new Map(),lanesFor='';   // AIDX: group -> {by: Map(year -> entries), none: [ranges]}
const inFile=(f,y)=>f.y==null||(ax(y)>=ax(f.y)&&ax(y)<=ax(f.y2));
function addAnnals(f){
  const A=(window.ANNALS||{})[f.src.replace(/^.*annals-|\.js$/g,'')];if(!A)return;
  const g=AIDX.get(f.group)||{by:new Map(),none:[],start:[]};AIDX.set(f.group,g);
  (A.items||[]).forEach(e=>{const d=e.date;if(!d||!d.y||!e.t)return;
    e.links=[].concat(e.src||[]).map(k=>(A.sources||{})[k]||{u:k}).filter(x=>/^https:/.test(x.u||''));
    for(let a=ax(d.y);a<=ax(d.y2||d.y);a++){const y=un(a);if(!g.by.has(y))g.by.set(y,[]);g.by.get(y).push(e);}});
  g.none.push(...(A.none||[]));
  g.start.push(...(A.items||[]).map(e=>e.date&&e.date.y).filter(Boolean));
  span();
}
/* Load only the files that cover the year on screen; draw again when they arrive. */
function needAnnals(){
  const l=AF.filter(f=>!f.state&&inFile(f,Y));if(!l.length)return;
  l.forEach(f=>f.state='loading');
  Promise.all(l.map(f=>C.load(f.src).then(()=>{f.state='ok';addAnnals(f);},()=>{f.state='bad';}))).then(later);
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
const control=(s,y)=>Gr.control(s.A,y);
function drawTerr(){
  const g=$('#wterr');g.textContent='';OLD=[];BASE=EARLY=false;HOLD=new Map();if(!terr||Y==null)return;
  const L=S.filter(s=>s.A&&active(s)),now=new Set(),painted=new Set(),base=new Set();
  const paint=(d,c,title,o)=>{const e=el('path',{d,'fill-rule':'evenodd','vector-effect':'non-scaling-stroke','stroke-width':.8,'stroke-opacity':.7,'fill-opacity':.38,...o},g);
    e.style.fill=e.style.stroke=c;el('title',{},e).textContent=title;};
  const top=new Map(),hold=(id,n,c,cells)=>cells.forEach(q=>top.set(q,{id,n,c})); // whoever is drawn last on a spot is the one the map names
  /* What each country's own stories draw on its own ground this year. A neighbour's outline gives way only where that covers it, so no hole opens. */
  const told=new Map();
  L.forEach(s=>{const c=s.ctl=control(s,Y),m=told.get(s.group)||told.set(s.group,new Set()).get(s.group);
    s.reg.forEach(([k,,,cells,home])=>{if(k in c)cells.forEach(q=>now.add(q)); // a place this story has spoken of, held or not
      if(!s.A.factions[c[k]])return;cells.forEach(q=>painted.add(q));if(!home||home===s.group)cells.forEach(q=>m.add(q));});});
  const toldBy=(k,cells)=>cells.size>0&&Gr.count(cells,told.get(k))>=cells.size/2; // outlines too small to measure (Hong Kong, Dalian) stay, drawn on top
  /* 1. countries that exist this year but have no story on (part of) their ground */
  const now2=Gr.statesAt(Y),EX=now2.filter(s=>s.exact),exCells=new Set();EX.forEach(s=>s.parts.forEach(p=>p.cells.forEach(q=>exCells.add(q))));REAL=EX.length>0;
  now2.filter(s=>!s.exact).forEach(s=>{let all=0,open=0;s.parts.forEach(p=>{all+=p.cells.size;open+=p.cells.size-Gr.count(p.cells,painted);});
    const need=p=>{const n=p.cells.size,o=n-Gr.count(p.cells,painted);return n?o>=n*.3||o>=40:open>=all*.5;};
    const l=s.parts.filter(need);if(!l.length)return;BASE=true;
    paint(l.flatMap(p=>p.rings.map(path)).join(''),s.c,tx(s.n)+' · '+t().stTip);
    l.forEach(p=>{p.cells.forEach(q=>base.add(q));hold(tx(s.n),s.n,s.c,p.cells);});});
  /* 1b. stories that have not begun yet: who held their ground until then (data/before.js). It lies under everything else, and not on ground step 1 has drawn. */
  S.forEach(s=>{const b=s.A&&before(s.id);if(!b)return;const c=heldBefore(b);EARLY=true;
    s.reg.forEach(([k,p,d,cells])=>{const f=s.A.factions[c[k]]||(b.powers||{})[c[k]];if(!f||cells.size&&Gr.count(cells,base)>=cells.size/2)return;
      paint(d,f.c,tx(p.n)+' · '+tx(f.short||f.n)+' · '+t().earlyTip);hold(tx(f.short||f.n),f.short||f.n,f.c,cells);cells.forEach(q=>now.add(q));});});
  /* 2. the last territory of ended stories, newest first, where nothing else is known */
  const seen=new Set([...now,...base,...exCells]);
  S.filter(s=>s.A&&s.evs.length&&Y>s.y2&&ax(Y)-ax(s.y2)<=CARRY_MAX).sort((a,b)=>b.y2-a.y2).forEach(s=>{const c=control(s,s.y2),add=[];
    s.reg.forEach(([k,p,d,cells])=>{const f=s.A.factions[c[k]];if(!f||!cells.size||Gr.count(cells,seen)>cells.size*.5)return;
      paint(d,f.c,tx(p.n)+' · '+tx(f.n)+' · '+t().carryTip(t().bc(s.y2)),{'stroke-width':1.2,'stroke-opacity':.8,'fill-opacity':.16,'stroke-dasharray':'5 4',class:'carried'});add.push(cells);hold(tx(f.short||f.n),f.short||f.n,f.c,cells);});
    if(add.length){OLD.push(s);add.forEach(q=>q.forEach(z=>seen.add(z)));}});
  /* 3. the stories that cover this year. Where two overlap the upper one replaces the lower instead of mixing colours:
        later-starting stories lie above earlier ones, a country's own ground above that, tiny places on top. */
  /* map.over:[story ids] = this story tells the same ground in more detail; those outlines are left out where it covers half of them */
  const above=id=>L.filter(s=>((s.A.map||{}).over||[]).includes(id)).map(s=>{const u=new Set();s.reg.forEach(([k,,,cells])=>{if(s.A.factions[s.ctl[k]])cells.forEach(q=>u.add(q));});return u;});
  const jobs=[];L.slice().sort((a,b)=>a.y-b.y).forEach((s,i)=>{const up=above(s.id);s.reg.forEach(([k,p,d,cells,home,fit])=>{const f=s.A.factions[s.ctl[k]];if(!f)return;
    if(cells.size&&up.some(u=>Gr.count(cells,u)>=cells.size/2))return;
    if(home&&home!==s.group&&told.has(home)&&toldBy(home,cells)&&!L.some(q=>q.group===home&&((s.A.map||{}).over||[]).includes(q.id)))return; // that country's own story draws it, unless this one was written to replace that outline
    if(home&&home!==s.group&&cells.size&&Gr.count(cells,base)>=cells.size/2)return; // nor does a neighbour's sketch cover the country's present-day outline
    jobs.push({p,d,cells,f,sid:s.id,fit:fit||{},z:(cells.size?home===s.group?1e3:0:2e3)+i});});});
  jobs.sort((a,b)=>a.z-b.z).forEach(({p,d,cells,f,fit})=>{
    if(EX.length&&EX.reduce((n,s)=>n+(fit[s.id]?fit[s.id].share:0),0)>=.6)return; // it lies in countries whose real border is known: step 4
    if(cells.size?[...cells].some(q=>top.has(q)):BASE||EARLY)el('path',{d,'fill-rule':'evenodd',class:'land',style:'stroke:none'},g);
    paint(d,f.c,tx(p.n)+' · '+tx(f.n));hold(tx(f.short||f.n),f.short||f.n,f.c,cells);});
  /* 4. countries with their real border. The story area that covers most of one gives it its colour; whoever else holds ground inside it is drawn on top, cut at the border. */
  const lead=new Map(),dom=EX.map(s=>{const pts=Gr.exactShape(s.id).pts,on=new Array(pts.length).fill(null),l=jobs.filter(j=>j.fit[s.id]&&j.fit[s.id].share>=.25),n=new Map();
    l.forEach(j=>j.fit[s.id].pts.forEach(i=>on[i]=j.f));on.forEach(f=>f&&n.set(f.n[1],{f,n:(n.get(f.n[1])||{n:0}).n+1}));
    const b=[...n.values()].sort((x,y)=>y.n-x.n)[0],f=b&&b.n>=pts.length*.35?b.f:null;if(f)lead.set(f.n[1],(lead.get(f.n[1])||0)+1);return {s,l,f};});
  exCells.forEach(q=>top.delete(q));const names=EX.map(s=>s.n[1].replace(/（.*/,'')).filter(n=>n.length>1);
  const defs=EX.length?el('defs',{},g):null,own=(f,s)=>lead.get(f.n[1])<2||tx(f.short||f.n)===tx(s.n)||f.n.concat(f.short||[]).some(x=>x===s.n[0]||x===s.n[1]);
  dom.sort((a,b)=>Gr.exactShape(b.s.id).area-Gr.exactShape(a.s.id).area).forEach(({s,l,f})=>{
    const h=f&&own(f,s)?f:null,d=s.parts.flatMap(p=>p.rings.map(path)).join(''),nm=tx(s.n),hn=f?tx(f.n):'';
    el('path',{d,'fill-rule':'evenodd',class:'land',style:'stroke:none'},g);
    paint(d,h?h.c:s.c,nm+(hn&&!hn.includes(nm)?' · '+hn:hn?' · '+hn:''),{class:'real','stroke-width':1,'stroke-opacity':.85});
    const sh=Gr.exactShape(s.id),mx=sh.pts.reduce((n,p)=>n+p[0],0)/sh.pts.length,my=sh.pts.reduce((n,p)=>n+p[1],0)/sh.pts.length,at=sh.pts.reduce((a,b)=>(b[0]-mx)**2+(b[1]-my)**2<(a[0]-mx)**2+(a[1]-my)**2?b:a),was=HOLD.get(nm);
    if(!was||was.size<sh.area)HOLD.set(nm,{n:s.n,c:h?h.c:s.c,cells:s.parts.flatMap(p=>[...p.cells]),size:sh.area,at,real:true});
    /* within each story: whoever is not that story's main holder of this country. Another country's area must lie inside almost entirely, or it is only a rough edge. */
    const rest=[];new Set(l.map(j=>j.sid)).forEach(id=>{const m=l.filter(j=>j.sid===id),n=new Map();m.forEach(j=>n.set(j.f,(n.get(j.f)||0)+j.fit[s.id].pts.length));const b=[...n].sort((x,y)=>y[1]-x[1])[0],main=b[1]>=sh.pts.length*.35?b[0]:null;
      m.forEach(j=>{const f=j.f,z=f.n[1]+(f.short||['',''])[1];if(/其他|獨立國家|鄰國|各地|諸國|地方勢力|盟友/.test(z)||f===main&&h||h&&f.n[1]===h.n[1]||z.includes(s.n[1])||j.fit[s.id].share<(names.some(q=>z.includes(q))?.85:.55))return;rest.push(j);});});
    if(!rest.length)return;
    const cp=el('clipPath',{id:'wx-'+s.id},defs);el('path',{d,'clip-rule':'evenodd'},cp);const box=el('g',{'clip-path':`url(#wx-${s.id})`},g);
    rest.forEach(j=>{el('path',{d:j.d,'fill-rule':'evenodd',class:'land',style:'stroke:none'},box);const e=el('path',{d:j.d,'fill-rule':'evenodd','vector-effect':'non-scaling-stroke','stroke-width':1,'stroke-opacity':.8,'fill-opacity':.45},box);e.style.fill=e.style.stroke=j.f.c;
      el('title',{},e).textContent=tx(j.p.n)+' · '+tx(j.f.n);const k=tx(j.f.short||j.f.n),q=[...j.cells],o=HOLD.get(k);if(!o)HOLD.set(k,{n:j.f.short||j.f.n,c:j.f.c,cells:q,size:Math.max(q.length,.3),at:j.p.ll?[lon(j.p.ll[1]),j.p.ll[0]]:at,real:true});});});
  top.forEach(({id,n,c},q)=>{if((HOLD.get(id)||{}).real)return;(HOLD.get(id)||HOLD.set(id,{n,c,cells:[]}).get(id)).cells.push(q);});
  HOLD.forEach(h=>{if(h.real)return;let x=0,y=0;const q=h.cells.map(z=>z.split(',').map(Number));q.forEach(z=>{x+=z[0];y+=z[1];});x/=q.length;y/=q.length;
    h.size=q.length;h.at=q.reduce((a,b)=>(b[0]-x)**2+(b[1]-y)**2<(a[0]-x)**2+(a[1]-y)**2?b:a);});
}
const where=(s,e)=>s.A?s.A.places[e.at]:(e.ll?{ll:e.ll,n:e.n||['','']}:null);
const found=()=>mine().map(s=>({s,l:s.evs.filter(e=>near(e.date.y,e.date.y2||e.date.y,win))})).filter(x=>x.l.length);
function apply(){$('#wvp').setAttribute('transform',`translate(${v.x} ${v.y}) scale(${v.k})`);
  const w=$('#wwrap');w.setAttribute('transform',`translate(${PW} 0)`);w.setAttribute('display',(W-v.x)/v.k>PW?'inline':'none');
  if(!busy){busy=true;requestAnimationFrame(()=>{busy=false;drawMarks();});}}
let busy=false; // names and markers are placed once per frame while the map moves
function drawMarks(){
  const g=$('#wov');g.textContent='';if(Y==null)return;const boxes=[],pts=new Map();
  drawnHolders();
  const ann=shownGroups().map(g=>({s:{id:'annals/'+g.key,c:'#5d6b73',A:null},l:annalsAt(g.key).filter(e=>e.ll)}));
  [...found(),...ann].forEach(({s,l})=>l.forEach((e,i)=>{const p=where(s,e);if(!p)return;const k=s.id+'|'+(e.at||e.id||i),o=pts.get(k),dist=Math.abs(ax(e.date.y)-ax(Y));if(!o||dist<o.dist)pts.set(k,{s,e,p,dist});}));
  const L=[...pts.values()].sort((a,b)=>a.dist-b.dist).map(o=>{[o.x,o.y]=scr(o.p.ll[0],o.p.ll[1]);return o;}).filter(o=>o.x>0&&o.y>0&&o.x<W&&o.y<H);
  L.forEach(o=>boxes.push([o.x-6,o.y-9,12]));
  L.forEach(({s,e,x,y})=>{
    const m=el('g',{class:'mk',transform:`translate(${x} ${y})`,tabindex:0,role:'button','aria-label':tx(e.t)},g);
    el('circle',{r:14,fill:'transparent'},m);const c=el('circle',{r:hit===e?7:5,stroke:'var(--panel)','stroke-width':1.5},m);c.style.fill=s.c;
    const pick=()=>{hit=e;drawMarks();panel();const h=$('.hit');if(h)h.scrollIntoView({block:'nearest'});};
    m.onclick=pick;m.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();pick();}};
    const txt=tx(e.t),w=[...txt].reduce((n,ch)=>n+(ch.charCodeAt(0)>255?13:6.8),0)+6;
    for(const bx of [x+9,x-9-w]){if(bx<0||bx+w>W||boxes.some(b=>bx<b[0]+b[2]&&bx+w>b[0]&&y-9<b[1]+18&&y+9>b[1]))continue;boxes.push([bx,y-9,w]);el('text',{x:bx,y:y+4,class:'lbl'},g).textContent=txt;break;}
  });
  /* names of the holders, biggest first, where there is room */
  [...HOLD.values()].sort((a,b)=>b.size-a.size).forEach(h=>{const [x,y]=scr(h.at[1],h.at[0]),txt=tx(h.n);
    const w=[...txt].reduce((n,ch)=>n+(ch.charCodeAt(0)>255?13:6.8),0)+6,bx=x-w/2;
    if(Math.sqrt(h.size)*10*v.k<w*.6||bx<0||bx+w>W||y<12||y>H-6||boxes.some(b=>bx<b[0]+b[2]&&bx+w>b[0]&&y-9<b[1]+18&&y+9>b[1]))return;
    boxes.push([bx,y-9,w]);el('text',{x,y:y+4,class:'lbl region-name','text-anchor':'middle',fill:h.c},g).textContent=txt;});
  if(!terr)return;
  /* capitals: a star, and the name where there is room */
  caps().forEach(c=>{const [x,y]=scr(c.ll[0],c.ll[1]);if(x<4||y<4||x>W-4||y>H-4)return;
    if(c.size&&Math.sqrt(c.size)*10*v.k<16)return; // too small a country at this zoom
    const m=C.star(el,g,x,y,c.c);el('title',{},m).textContent=`${tx(c.n)} · ${tx(c.of)} · ${t().cap}`;
    const txt=tx(c.n),w=[...txt].reduce((n,ch)=>n+(ch.charCodeAt(0)>255?11.5:6),0)+4;
    for(const bx of [x+7,x-7-w]){if(bx<0||bx+w>W||boxes.some(b=>bx<b[0]+b[2]&&bx+w>b[0]&&y-8<b[1]+18&&y+8>b[1]))continue;boxes.push([bx,y-9,w]);el('text',{x:bx,y:y+4,class:'lbl cap-name'},g).textContent=txt;break;}});
}
/* Capitals of the year on screen: data/states.js for countries with their real border, data/capitals.js for the powers of the stories. */
function caps(){
  if(CAPS.y===Y&&CAPS.h===HOLD)return CAPS.l;const l=[],put=c=>{if(!l.some(o=>Math.abs(o.ll[0]-c.ll[0])<.3&&Math.abs(lon(o.ll[1])-lon(c.ll[1]))<.4))l.push(c);},real=new Set();
  if(REAL)Gr.statesAt(Y).filter(s=>s.exact).forEach(s=>{s.parts.forEach(p=>p.cells.forEach(q=>real.add(q)));const c=((window.STATE_CAPITALS||{})[s.id]||[]).filter(x=>x[0]<=Y).pop();
    if(c)put({ll:[c[1],c[2]],n:[c[3],c[4]],of:s.n,c:'var(--ink)',size:Gr.exactShape(s.id).area});});
  S.filter(s=>s.A&&s.ctl&&active(s)).sort((a,b)=>b.y-a.y).forEach(s=>C.capitals(s.id,Y,s.ctl).forEach(c=>{const f=s.A.factions[c.f];if(!f||real.has((Math.floor(lon(c.ll[1]))+.5)+','+(Math.floor(c.ll[0])+.5)))return;put({ll:c.ll,n:c.n,of:f.short||f.n,c:'var(--ink)'});}));
  CAPS={y:Y,h:HOLD,l};return l;
}
let CAPS={};
/* The powers on screen, largest first, in the legend; follows the map as it moves. */
let hs=null;
function drawnHolders(){clearTimeout(hs);hs=setTimeout(()=>{const box=$('#wwho');if(!box||!terr)return;
  const on=(lo,la)=>{const [x,y]=scr(la,lo);return x>0&&y>0&&x<W&&y<H;};
  const l=[...HOLD.values()].filter(h=>h.at&&(on(h.at[0],h.at[1])||h.cells.some(z=>{const a=z.split(',');return on(+a[0],+a[1]);}))).sort((a,b)=>b.size-a.size);
  box.innerHTML=l.length?`<b>${t().who(l.length)}</b><div class="row">${l.map(h=>`<span><i style="--c:${esc(h.c)}"></i>${esc(tx(h.n))}</span>`).join('')}</div>`:'';},160);}
/* Countries (groups) whose stories are listed one by one; the others are folded into a single line. Remembered in localStorage 'atlas-world-open'. */
const unfolded=new Set((()=>{try{return JSON.parse(localStorage.getItem('atlas-world-open'))||[];}catch(e){return [];}})());
function refold(){try{localStorage.setItem('atlas-world-open',JSON.stringify([...unfolded]));}catch(e){} lanesFor='';lanes();}
function lanes(){
  const b=$('#wlanes'),want=C.lang();
  if(lanesFor===want){cursor();return;}
  const keep=b.scrollTop;lanesFor=want;b.textContent='';
  const span=ax(R1)-ax(R0),step=[25,50,100,200,250,500,1000].find(n=>span/n<=7)||1000;let tk='';
  for(let a=Math.ceil(ax(R0)/step)*step;a<=ax(R1);a+=step){const y=a===0?1:(a<0?a-1:a),p=pct(y);if(p<3||p>97)continue;const n=a<0?-a:y;tk+=`<span style="left:${p}%">${a<0?(C.lang()==='zh'?'前 '+n:n+' BC'):n}</span>`;}
  const jump=r=>{r.querySelector('.trk').onclick=e=>{const q=e.currentTarget.getBoundingClientRect();set(un(Math.round(ax(R0)+(e.clientX-q.left)/q.width*span)));};};
  const row=(h,cls)=>{const r=document.createElement('div');r.className='lane '+(cls||'');r.innerHTML=h;b.appendChild(r);
    jump(r);return r;};
  const L=mine(),keys=[...new Set(L.filter(s=>s.id).map(s=>s.group))],every=keys.every(k=>unfolded.has(k));
  const top=row(`<button class="all">${every?t().shutAll:t().openAll}</button><div class="trk">${tk}</div>`);
  top.firstChild.onclick=()=>{keys.forEach(k=>every?unfolded.delete(k):unfolded.add(k));refold();};
  let gk;
  L.forEach(s=>{if(s.id&&s.group!==gk){gk=s.group;const h=document.createElement('div');h.className='lgrp';
      /* closed: all its stories on one line; open: one line each, and this line shows the year-by-year entries */
      const l=L.filter(x=>x.group===gk&&x.y!=null),key=gk,open=unfolded.has(key);
      h.innerHTML=`<button aria-expanded="${open}" title="${esc(groupName(key))} · ${t().nStories(l.length)}">${esc(groupName(key))}</button><div class="trk ann" title="${open?t().annals:''}">${open?annalBars(key):l.map(x=>`<i class="${x.leg?'leg':''}" style="--c:${esc(x.c)};left:${pct(x.y)}%;width:${pct(x.y2)-pct(x.y)}%" title="${esc(tx(x.n))}"></i>`).join('')}<u></u></div>`;
      h.firstChild.onclick=()=>{open?unfolded.delete(key):unfolded.add(key);refold();const n=[...b.querySelectorAll('.lgrp>button')][keys.indexOf(key)];if(n){n.focus({preventScroll:true});if(!open)b.scrollTop+=n.getBoundingClientRect().top-b.getBoundingClientRect().top-4;}};
      jump(h);b.appendChild(h);}
    if(s.id&&!unfolded.has(s.group))return;
    const has=s.y!=null;
    const r=row(`<button title="${esc(tx(s.n))}">${esc(tx(s.n))}</button><div class="trk" style="--c:${esc(s.c)}">${has?`<i class="${s.leg?'leg':''}" style="left:${pct(s.y)}%;width:${pct(s.y2)-pct(s.y)}%"></i>`:`<em>${t().empty}</em>`}<u></u></div>`);r.dataset.a=has?ax(s.y):'';r.dataset.b=has?ax(s.y2):'';
    r.querySelector('button').onclick=()=>{if(has)set(s.y);};});
  cursor();b.scrollTop=keep;
}
function cursor(){const y=ax(Y),x=pct(Y)+'%';
  $('#wlanes').querySelectorAll('.lane[data-a]').forEach(r=>{r.classList.toggle('on',r.dataset.a!==''&&y>=+r.dataset.a&&y<=+r.dataset.b);r.querySelector('u').style.left=x;});
  $('#wlanes').querySelectorAll('.lgrp u').forEach(u=>u.style.left=x);}
/* Periods in which the largest set of stories runs side by side. */
let OV=null;
function overlaps(){return OV||(OV=findOverlaps());}
function findOverlaps(){
  const L=mine().filter(s=>s.y!=null&&s.id),cut=[...new Set(L.flatMap(s=>[ax(s.y),ax(s.y2)+1]))].sort((a,b)=>a-b),seg=[];
  for(let i=0;i<cut.length-1;i++){const on=L.filter(s=>ax(s.y)<=cut[i]&&ax(s.y2)>=cut[i+1]-1);seg.push({a:un(cut[i]),b:un(cut[i+1]-1),on});}
  const sub=(x,z)=>z&&z.on.length>x.on.length&&x.on.every(s=>z.on.includes(s));
  return seg.filter((x,i)=>x.on.length>1&&!sub(x,seg[i-1])&&!sub(x,seg[i+1]));
}
function panel(){
  const p=$('#wpanel'),f=found();
  let h=`<h2>${esc(t().bc(Y))}</h2>`;
  if(OLD.length)h+=`<div class="warn"><b>${t().carryH}</b><div>${esc(t().carry)}${OLD.map(s=>esc(`${tx(s.n)} (${t().bc(s.y2)})`)).join(t().sep)}</div></div>`;
  const evs=({s,l})=>{h+=`<div class="phase" style="--c:${esc(s.c)}"><i></i>${esc(tx(s.n))}</div>`;
    l.slice().sort((a,b)=>a.date.y-b.date.y).forEach(e=>{const w=where(s,e);h+=`<details class="wev${hit===e?' hit':''}"${hit===e?' open':''} style="--c:${esc(s.c)}"><summary><b>${esc(tx(e.t))}</b> <span class="muted small">${esc(C.dateLabel(e))}${w?' · '+esc(tx(w.n)):''}</span></summary><p>${esc(tx(e.d))}</p>${s.id?`<button class="linkbtn" data-s="${esc(s.id)}" data-e="${esc(e.id)}">${t().open}</button>`:(/^https?:/.test(e.src||'')?`<a href="${esc(e.src)}" target="_blank" rel="noopener">${esc(e.src)}</a>`:'')}</details>`;});
    if(s.undated)h+=`<p class="muted small">${t().undated(s.undated)}</p>`;};
  const entry=e=>{const d=e.date,more=d.m||d.y2||d.approx||d.label||d.note?C.dateLabel(e):'';
    return `<div class="an${hit===e?' hit':''}"><b>${esc(tx(e.t))}</b>${more?` <span class="muted small">${esc(more)}</span>`:''}<p>${esc(tx(e.d))}</p><span class="small">${e.links.map(x=>`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n?tx(x.n):t().src)}</a>`).join(' · ')}</span></div>`;};
  const none=[],miss=[],pending=AF.some(x=>x.state==='loading');
  shownGroups().forEach(g=>{const own=f.filter(x=>x.s.id&&x.s.group===g.key),an=annalsAt(g.key);
    if(!an.length&&!own.some(x=>x.l.some(exact))){const n=noneAt(g.key);if(n)none.push([g,n]);else if(!/\/(whole|early)$/.test(g.key)&&!AF.some(x=>x.group===g.key&&x.state==='loading'))miss.push(g);}
    if(!an.length&&!own.length)return;
    h+=`<h3 class="gh">${esc(groupName(g.key))}</h3>`+an.map(entry).join('');own.forEach(evs);});
  if(!scope)f.filter(x=>!GROUPS.some(g=>x.s.group===g.key)).forEach(evs);
  mine().filter(s=>s.leg&&near(s.y,s.y2,win)).forEach(s=>{h+=`<div class="phase" style="--c:${esc(s.c)}"><i></i>${esc(tx(s.n))}</div><div class="warn">${esc(tx(s.leg.note))}</div><p><button class="linkbtn" data-s="${esc(s.id)}">${t().openStory}</button></p>`;});
  if(pending)h+=`<p class="muted small">${t().annLoad}</p>`;
  if(none.length)h+=`<h3 class="gh">${t().noneH}</h3>`+none.map(([g,n])=>`<p class="small"><b>${esc(groupName(g.key))}</b> ${esc(tx(n.why))}</p>`).join('');
  if(miss.length)h+=`<h3 class="gh">${t().missH}</h3><p>${miss.map(g=>esc(groupName(g.key))).join(t().sep)}</p><p class="muted small">${t().missP}</p>`;
  /* Name what is on screen and has not been read by the site's owner (reviewed:true in ATLASES or ANNALS_FILES). */
  const raw=[...(AF.some(x=>!x.reviewed&&inScope(x.group)&&annalsAt(x.group).length)?[t().annals]:[]),...f.filter(x=>x.s.id&&!x.s.reviewed).map(x=>tx(x.s.n)),...mine().filter(s=>s.leg&&!s.reviewed&&near(s.y,s.y2,win)).map(s=>tx(s.n))];
  if(raw.length)h=h.replace('</h2>',()=>`</h2><p class="muted small">${t().unrev}${raw.map(esc).join(t().sep)}</p>`);
  const o=overlaps();
  if(o.length)h+=`<details class="wev"><summary>${t().over}</summary><div class="ovl">${o.map(x=>`<button class="chip" data-y="${x.a}" data-z="${x.b}">${esc(x.on.map(s=>tx(s.n)).join(' × '))} <span class="muted">${esc(t().bc(x.a))}${x.b!==x.a?'–'+esc(t().bc(x.b)):''}</span></button>`).join('')}</div></details>`;
  if(failed.length)h+=`<div class="warn">${t().failed}: ${failed.map(a=>esc(tx(a.label))).join(', ')}</div>`;
  /* Stories keep arriving while someone reads: keep the scroll position and whatever is open. */
  const at=p.dataset.y===String(Y)?p.scrollTop:0,open=new Set(at||p.dataset.y===String(Y)?[...p.querySelectorAll('details[open]')].map(d=>d.dataset.k):[]);
  p.innerHTML=h;p.dataset.y=Y;
  p.querySelectorAll('details').forEach(d=>{const b=d.querySelector('[data-e]');d.dataset.k=b?b.dataset.s+'/'+b.dataset.e:d.querySelector('summary').textContent;if(open.has(d.dataset.k))d.open=true;});
  p.scrollTop=at;
  p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>C.open(b.dataset.s,b.dataset.e));
  p.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{const a=+b.dataset.y,z=+b.dataset.z,mid=un(Math.round((ax(a)+ax(z))/2));
    const inn=YEARS.filter(y=>y>=a&&y<=z).sort((m,n)=>Math.abs(ax(m)-ax(mid))-Math.abs(ax(n)-ax(mid)));set(inn.length?inn[0]:mid);});
}
function set(y){Y=un(Math.max(ax(R0),Math.min(ax(R1),ax(y))));hit=null;render();$('#wpanel').scrollTop=0;}
function render(){
  if(!root||root.hidden)return;
  const rg=scope&&ATLAS_REGIONS.find(q=>q.id===scope),ttl=rg?t().regT(tx(rg.label)):t().title;
  document.querySelector('#h1').textContent=ttl;document.querySelector('#sub').textContent=rg?t().regS(tx(rg.label)):t().sub;document.title=C.pageTitle(ttl);
  $('#wmap').setAttribute('aria-label',t().title);
  $('#wly').textContent=t().year;$('#wlr').textContent=t().range;$('#wlt').textContent=t().terr;drawTerr();AtlasCore.legendButtons();$('#wleg').innerHTML='<div class="who"><div id="wwho"></div><div></div></div>';$('#wleg').firstChild.lastChild.textContent=[t().legend,terr?t().capLeg:'',REAL?t().realLeg:'',BASE?t().stLeg:'',EARLY?t().earlyLeg:'',OLD.length?t().carryLeg:'',Y!=null&&!allIn()?t().more(done,ATLASES.length):''].filter(Boolean).join('　');
  ['prev','next'].forEach(k=>{const b=$('#w'+k);b.title=t()[k];b.setAttribute('aria-label',t()[k]);});
  [['#wm1','minus'],['#wp1','plus']].forEach(([q,k])=>{$(q).title=t()[k];$(q).setAttribute('aria-label',t()[k]);});
  [['#wgh','sizeH'],['#wgw','sizeW']].forEach(([q,k])=>{$(q).title=t()[k];$(q).setAttribute('aria-label',t()[k]);});
  $('#wslider').setAttribute('aria-label',t().year);
  $('#wwin').innerHTML=[0,5,10,25,50].map(n=>`<option value="${n}">${t().yrs(n)}</option>`).join('');$('#wwin').value=win;
  {const vw=$('#wviews');vw.setAttribute('aria-label',t().zone);vw.innerHTML=[['old',{en:'Eurasia',zh:'歐亞'}],['all',{en:T.en.all,zh:T.zh.all}],...ATLAS_REGIONS.filter(q=>q.view).map(q=>[q.id,q.label])].map(([k,n])=>`<option value="${k}">${esc(tx(n))}</option>`).join('');vw.value=vkey;vw.onchange=()=>{vkey=vw.value;moved=false;fit(...VIEW[vkey]);};}
  if(Y==null){$('#wpanel').innerHTML=`<p>${t().loading}</p>`;return;}
  $('#wbig').textContent=t().bc(Y);$('#wslider').value=ax(Y);$('#wyear').value=Y;
  $('#wprev').disabled=!YEARS.some(y=>y<Y);$('#wnext').disabled=!YEARS.some(y=>y>Y);
  needAnnals();needGround();lanes();panel();drawMarks();
}
window.WorldView={
  /* region: an id from ATLAS_REGIONS for that region's page, or nothing for the whole world */
  async show(year,region){if(!root)build();root.hidden=false;
    const to=region&&VIEW[region]?region:null,go=to!==scope||!ready;scope=to;if(go){vkey=scope||'old';moved=false;if(W)fit(...VIEW[vkey]);}
    if(ready!==true){render();try{await(ready=ready||base());}catch(e){ready=null;$('#wpanel').innerHTML=`<p>${t().failed}: ${esc(e.message)}</p>`;return;}}
    span();set(Number.isFinite(year)&&year?year:Y==null?1590:Y);
    if(ready!==true){ready=true;for(let i=0;i<4;i++)fill();}},
  hide(){if(root)root.hidden=true;}, render, loaded:()=>allIn()&&S.every(s=>!s.asked||s.ok), isOpen:()=>!!root&&!root.hidden, scope:()=>scope, year:()=>Y, set,
  ground:()=>[...HOLD].flatMap(([k,h])=>h.cells.map(q=>[q,tx(h.n)])), holders:()=>[...HOLD.values()].map(h=>[tx(h.n),h.size])
};
})();
