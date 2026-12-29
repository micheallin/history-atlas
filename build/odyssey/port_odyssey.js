// Converts the original Odyssey atlas data.js into the template format.
const fs=require('fs');
const src=fs.readFileSync(process.argv[2],'utf8');
const D=new Function(src+';return {PHASES,PLACES,WHEN,EVENTS,POEMS,DATES};')();
const SRCURL={Cypria:'Cypria',Iliad:'Iliad',Aethiopis:'Aethiopis','Little Iliad':'Little_Iliad','Iliou Persis':'Iliou_persis',Nostoi:'Nostoi',Odyssey:'Odyssey',Telegony:'Telegony','Trojan War':'Trojan_War',Aeneid:'Aeneid'};
const ZH={Cypria:'《塞普里亞》',Iliad:'《伊利亞德》',Aethiopis:'《衣索比亞人》','Little Iliad':'《小伊利亞德》','Iliou Persis':'《特洛伊的陷落》',Nostoi:'《返鄉記》',Odyssey:'《奧德賽》',Telegony:'《特勒哥諾斯記》','Trojan War':'綜合傳說（Trojan War）',Aeneid:'《艾尼亞斯紀》'};
const places={};
for(const [k,p] of Object.entries(D.PLACES)){ places[k]={ll:[p[0],p[1]],k:k==='troy'?'city':'city',n:[p[2],p[3]]}; if(!p[4]){places[k].cert=0;places[k].note=['A place from the Odyssey\'s mythical wanderings; the pin is a traditional guess only.','《奧德賽》神話漂泊中的地點，標記只是傳統推測。'];} }
const sources={}; Object.keys(SRCURL).forEach(s=>sources[s.replace(/\s/g,'_')]={n:[s,ZH[s]],url:'https://en.wikipedia.org/wiki/'+SRCURL[s]});
const events=D.EVENTS.map(e=>{const o={id:e.id,ph:e.ph,date:{label:D.WHEN[e.when]},at:e.at,t:e.t,d:e.d,src:[e.src.replace(/\s/g,'_')]};
  if(e.r) o.r=e.r.map(p=>e.dash?{p,g:1}:{p});
  if(e.bk) o.date.note=['Odyssey '+e.bk,'《奧德賽》'+e.bk];
  return o;});
const A={meta:{id:'odyssey',title:['Odyssey War Atlas','奧德賽戰爭地圖'],short:['Trojan War & Odyssey','特洛伊戰爭與奧德賽'],sub:['From the golden apple to Ithaca: the Trojan War and the Odyssey (ported to the template)','從金蘋果到伊薩卡：特洛伊戰爭與《奧德賽》（已轉為範本格式）'],accent:'#9a5a1c'},
 map:{geo:'med',bbox:[28.5,46.5,-6,37.5],gridStep:4,focusSpan:[4.6,6.4],
  views:{aegean:{n:['Aegean','愛琴海'],bbox:[34.2,41.8,19.2,30.6]},all:{n:['Mediterranean','地中海'],bbox:[29.5,45.5,-4,36.5]},west:{n:['West','西方'],bbox:[33.0,42.8,7.0,20.5]}},
  labels:[{ll:[38.0,25.0],n:['Aegean Sea','愛琴海'],k:'sea'},{ll:[38.6,18.2],n:['Ionian Sea','愛奧尼亞海'],k:'sea'},{ll:[34.0,22.0],n:['Mediterranean Sea','地中海'],k:'sea'},{ll:[39.8,12.0],n:['Tyrrhenian Sea','第勒尼安海'],k:'sea'},{ll:[39.0,31.5],n:['Anatolia','小亞細亞'],k:'land'},{ll:[39.8,21.6],n:['Greece','希臘'],k:'land'},{ll:[42.8,12.6],n:['Italy','義大利'],k:'land'}]},
 traditions:{myth:{n:['Greek epic tradition','希臘史詩傳統'],short:['Epic','史詩'],c:'#9a5a1c',d:['Homer\'s Iliad and Odyssey and the fragmentary Epic Cycle. Each event names the poem it comes from; the poems often disagree.','荷馬的《伊利亞德》《奧德賽》與只剩殘篇的史詩集群。每個事件都標出出處，各部史詩說法常不一致。']}},
 phases:D.PHASES.map(p=>({id:p.id,c:p.c,n:[p.en,p.zh]})),
 factions:{}, people:{}, places, sources, events,
 intro:[['This is the original Odyssey atlas converted automatically into the template format, to show the same renderer can read it. People and factions have not been filled in yet.','這是把原本的奧德賽地圖自動轉換成範本格式的版本，證明同一個畫面可以讀取它。人物與陣營資料尚未補上。']],
 caveats:[['The original site\'s extra tabs (dating chart, epic list, "as the poem tells it" order) are not part of the generic template yet.','原網站的額外分頁（年代圖、史詩列表、「依史詩敘述順序」）目前還不在通用範本裡。']]};
// Optional overlay (factions, people, kingdoms, who/side/set per event) from odyssey_overlay.json
if(process.argv[4]){
  const O=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));
  A.factions=O.factions; A.people=O.people;
  Object.assign(A.places,O.regions,O.newpl);
  A.map.control0=O.control0; A.intro=O.intro; A.caveats=O.caveats;
  A.events.forEach(e=>{const x=O.events[e.id]; if(!x) return; Object.assign(e,x);
    if(e.r&&e.side&&e.side.length) e.r.forEach(r=>{ if(!r.f) r.f=e.side[0]; });});
  const i=A.events.findIndex(e=>e.id===O.newev.after); A.events.splice(i+1,0,O.newev.ev);
}
fs.writeFileSync(process.argv[3],'/* Auto-converted from the original Odyssey atlas data.js by port_odyssey.js */\nwindow.ATLAS_DATA=window.ATLAS_DATA||{};\nwindow.ATLAS_DATA[\'odyssey\']='+JSON.stringify(A)+';\n');
console.log(events.length,'events');
