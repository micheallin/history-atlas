// Compact writing helpers for the Africa stories, on top of lib.js. See any story file here for usage.
const L=require('./lib.js');const sp=x=>{const i=x.indexOf('|');if(i<0)throw new Error('no zh: '+x);return [x.slice(0,i).trim(),x.slice(i+1).trim()]};
module.exports=()=>{const S=L(),A={};let ns=0;const byT={};
 const src=t=>{ // 'Wiki title|中文' or 'Label|中文|https://…'; once given, 'Wiki title' alone is enough
   const p=t.split('|').map(q=>q.trim());if(byT[p[0]])return byT[p[0]];if(p.length<2)throw new Error('source without zh: '+t);
   const k='s'+(ns++);S.src(k,p[0],p[1],p[2]||S.WK(p[0].replace(/’/g,"'")));return byT[p[0]]=k};
 A.src=src;A.S=S;A.sp=sp;
 A.flag=(d,cs,extra)=>{const c=cs.split(' '),n=c.length;return '<g>'+c.map((q,i)=>d==='h'?`<rect x="4" y="${(16+68*i/n).toFixed(1)}" width="92" height="${(68/n).toFixed(1)}" fill="${q}"/>`:`<rect x="${(4+92*i/n).toFixed(1)}" y="16" width="${(92/n).toFixed(1)}" height="68" fill="${q}"/>`).join('')+(extra||'')+'</g>'};
 // factions: id|color|字 or flag|English name|中文|short|簡稱
 A.fac=(rows)=>rows.forEach(([k,c,em,name,short])=>{const n=sp(name),s=sp(short);S.fac(k,c,em[0]==='<'?undefined:em,n[0],n[1],s[0],s[1],em[0]==='<'?em:undefined)});
 A.per=rows=>rows.forEach(([k,f,name,life,role])=>{const n=sp(name),r=sp(role);S.per(k,f,n[0],n[1],life,r[0],r[1])});
 A.pl=rows=>rows.forEach(([k,la,lo,name,kind])=>{const n=sp(name);S.pl(k,la,lo,n[0],n[1],kind)});
 // regions: id, first owner, name, [lat,lon], parts…; owner prefixed with '-' = drawn in the story only, not on the world page
 A.rg=rows=>rows.forEach(([k,f,name,ll,...parts])=>{const n=sp(name),h=f[0]==='-';S.pr(k,h?f.slice(1):f,n[0],n[1],ll,...parts);if(h)S.places[k].world=false});
 const st=x=>{const o={};x.split(';').forEach(q=>{const [f,ks]=q.split(':');ks.trim().split(/\s+/).forEach(k=>o[k]=f.trim())});return o};
 A.r=(f,by,...p)=>S.r(f,typeof by==='string'&&by.includes('|')?sp(by):by,...p);
 A.u=(f,la,lo,name,x)=>{const n=sp(name);return S.u(f,la,lo,n[0],n[1],x)};
 A.w=(work,author,en,zh,source,quote)=>({work:sp(work),author:sp(author),says:[en,zh],...(quote?{quote:sp(quote)}:{}),src:'@'+source});
 A.e=(id,ph,date,at,side,who,srcs,title,en,zh,x)=>{x={...(x||{})};if(x.set)x.set=st(x.set);if(x.alt)x.alt={trad:'other',t:sp(x.alt[0]),d:[x.alt[1],x.alt[2]]};
   const i=en,sl=s=>s?s.split(/\s+/):[];S.e(id,ph,date,at,sl(side),sl(who),[...new Set(srcs.split(';').map(q=>src(q.trim())))],sp(title),[en,zh],x)};
 A.write=(id,o)=>{S.events.forEach(e=>(e.works||[]).forEach(w=>{if(w.src[0]==='@')w.src=src(w.src.slice(1))}));S.write(id,{meta:{title:sp(o.title),short:sp(o.short),sub:sp(o.sub),accent:o.accent},
   map:{geo:'africa',gridStep:10,regionReach:1,focusSpan:o.focus||[12,16],...(o.frame?{frame:o.frame}:{}),bbox:o.bbox,views:Object.fromEntries(o.views.map(([k,n,b])=>[k,{n:sp(n),bbox:b}])),labels:(o.labels||[]).map(([la,lo,n,k])=>({ll:[la,lo],n:sp(n),k:k||'land'}))},
   groups:Object.fromEntries((o.groups||[]).map(([k,n])=>[k,sp(n)])),
   traditions:{hist:{n:sp('What the records show|可考紀錄'),short:sp('Record|紀錄'),c:'#2f6f8f',d:sp('Mainly inscriptions, chronicles, archives and modern research, as summarised in the linked articles.|以銘文、史書、檔案與近人研究為主，依所附條目彙整。')},...(S.events.some(e=>e.alt)?{other:{n:sp('Another account|另一種說法'),short:sp('Other account|別說'),c:'#8a5a2b',d:sp('A legend, or what another side of the dispute says.|傳說，或爭議中另一方的說法。')}}:{})},
   phases:o.phases.map(([i,c,n,s])=>({id:i,c,n:sp(n),span:[s,s]})),intro:o.intro.map(sp),caveats:o.caveats.concat(['Regions are drawn with today’s provinces and borders, so their edges are approximate, above all before 1900. Many African states ruled people and routes more than lines on a map.|區域是用今日省界與國界拼成的大概範圍，1900 年以前尤其粗略。許多非洲國家統治的是人與商路，不是地圖上的一條線。','Chinese versions of English quotations are our own.|英文引文的中文為本圖自譯。']).map(sp),power:{title:sp(o.power[0]),body:o.power.slice(1).map(sp)}},process.argv[2])};
 return A};
