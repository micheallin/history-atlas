/* Expands a compact story source (src/<id>.js) into a plain data file. Usage: node build.js <id> */
const fs=require('fs'),path=require('path');const id=process.argv[2];
const A={places:{},people:{},sources:{},events:[],control0:{}};
const pair=s=>{const i=s.indexOf('|');return [s.slice(0,i).trim(),s.slice(i+1).trim()]};
const ctx={A,
 // F: 'id colour banner | en | zh [| short en | short zh]'
 F:t=>{A.factions={};t.trim().split('\n').forEach(l=>{const q=l.split('|').map(x=>x.trim());const [k,c,b]=q[0].split(/\s+/);const f={n:[q[1],q[2]]};if(q[3])f.short=[q[3],q[4]];f.c=c;if(b)f.em={txt:b};A.factions[k]=f;});},
 // WHO: 'id faction life | en | zh | role en | role zh'
 WHO:t=>t.trim().split('\n').forEach(l=>{const q=l.split('|').map(x=>x.trim());const [k,f,...life]=q[0].split(/\s+/);A.people[k]={n:[q[1],q[2]],f,life:life.join(' '),role:[q[3],q[4]]};}),
 // SITE: 'id lat lon city|battle [~] | en | zh | mod en | mod zh'   (~ = approximate)
 SITE:t=>t.trim().split('\n').forEach(l=>{const q=l.split('|').map(x=>x.trim());const [k,la,lo,kind,ap]=q[0].split(/[\s,]+/);const p={ll:[+la,+lo],k:kind,n:[q[1],q[2]]};if(ap){p.cert=0;p.note=['The exact site is uncertain or debated; the marker is approximate.','確切位置不明或有爭議，標記為大略位置。'];}if(q[3])p.mod=[q[3],q[4]];A.places[k]=p;}),
 // REG: 'id owner reach lat,lon lat,lon … | en | zh'   (first pair is the label point)
 REG:t=>t.trim().split('\n').forEach(l=>{const q=l.split('|').map(x=>x.trim());const [k,o,r,...s]=q[0].split(/\s+/);const S=s.map(x=>x.split(',').map(Number));A.places[k]={ll:S[0],k:'region',seeds:S,reach:+r,n:[q[1],q[2]]};A.control0[k]=o;}),
 // SRC: 'id English Wikipedia title | zh'   or 'id URL | en | zh'
 SRC:t=>t.trim().split('\n').forEach(l=>{const [a,zh,zh2]=l.split('|').map(x=>x.trim());const i=a.indexOf(' ');const k=a.slice(0,i),T=a.slice(i+1);if(/^https?:/.test(T)){A.sources[k]={n:[zh,zh2],url:T};return;}A.sources[k]={n:[T,T+'（'+zh+'）'],url:'https://en.wikipedia.org/wiki/'+encodeURI(T.replace(/ /g,'_')).replace(/'/g,'%27')};}),
 E:(k,ph,date,at,side,who,src,t,d,x={})=>{const e={id:k};if(x.grp)e.grp=x.grp;e.ph=ph;e.date=Array.isArray(date)?Object.assign({y:date[0]},date[1]?{y2:date[1]}:{}):typeof date==='number'?{y:date}:date;e.at=at;const sp=s=>s?s.split(' '):[];e.side=sp(side);if(who)e.who=sp(who);e.src=sp(src);e.t=t;e.d=d;const {grp,set,...rest}=x;Object.assign(e,rest);if(set){e.set={};sp(set).forEach(p=>{const [f,rs]=p.split(':');rs.split(',').forEach(r=>e.set[r]=f);});}A.events.push(e);},
 // R(faction, by, 'place lat,lon place', conjectural?)
 R:(f,by,p,g)=>{const r={p:p.split(' ').map(q=>/^-?\d/.test(q)?q.split(',').map(Number):q),f};if(by)r.by=by;if(g)r.g=1;return r;},
 // W(work, author, says, quote zh, quote en, src)
 W:(work,author,says,qz,qe,src)=>{const w={work,author,says};if(qz)w.quote=[qe,qz];if(src)w.src=src;return w;},
 // Special:Search opens the page when the title matches, and a result list when it does not
 ws:p=>'https://zh.wikisource.org/wiki/Special:Search/'+encodeURI(p.replace(/_/g,' '))
};
const code=fs.readFileSync(path.join(__dirname,'src',id+'.js'),'utf8');
new Function(...Object.keys(ctx),code)(...Object.values(ctx));
A.map.control0=A.control0;delete A.control0;
const J=JSON.stringify,sec=(o,ind='  ')=>'{\n'+Object.entries(o).map(([k,v])=>ind+J(k)+':'+J(v)).join(',\n')+'\n}';
const o=['/* '+A.meta.title[0]+' — data only, generated from build/src/'+id+'.js by build/build.js. Text pairs are [English, 繁體中文]. */','window.ATLAS_DATA=window.ATLAS_DATA||{};','window.ATLAS_DATA['+J(id)+']={'];
const body=['meta','map','groups','traditions','phases','intro','caveats','power'].filter(k=>A[k]).map(k=>k+':'+J(A[k]));
['factions','people','places','sources'].forEach(k=>body.push(k+':'+sec(A[k])));
body.push('events:[\n'+A.events.map(e=>J(e)).join(',\n')+'\n]');
fs.writeFileSync(path.join(__dirname,'data',id+'.js'),o.join('\n')+'\n'+body.join(',\n')+'\n};\n');
// checks
const bad=[];let py=-1e9;A.events.forEach(e=>{const s=e.date;if(!Number.isInteger(s.y)||!s.y)bad.push('date '+e.id);if(s.y2&&s.y2<=s.y)bad.push('y2 '+e.id);if(s.y<py)bad.push('order '+e.id+' '+s.y+'<'+py);py=s.y;[e.t,e.d,e.unc].filter(Boolean).forEach(q=>{if(q.length!==2||!q[0]||!/[一-鿿]/.test(q[1]))bad.push('pair '+e.id)});(e.works||[]).forEach(w=>{[w.work,w.author,w.says,w.quote].filter(Boolean).forEach(q=>{if(q.length!==2||!q[0]||!q[1])bad.push('work '+e.id)})});const b=e.r||[];b.forEach(r=>{[].concat(r.by||[]).forEach(x=>{if(!A.people[x]&&!Array.isArray(r.by))bad.push('by '+x)});});
 (e.r||[]).forEach(r=>{if(!A.factions[r.f])bad.push('rf '+e.id+' '+r.f)});if(e.at&&!A.places[e.at])bad.push('at '+e.at);});
const [a0,a1,o0,o1]=A.map.bbox;Object.entries(A.places).forEach(([k,p])=>{if(!p.ll.every(Number.isFinite)||!/^(city|battle|region)$/.test(p.k))bad.push('ll '+k)});Object.entries(A.places).forEach(([k,p])=>{if(p.ll[0]<a0||p.ll[0]>a1||p.ll[1]<o0||p.ll[1]>o1)bad.push('outside '+k)});
const used=new Set(A.events.flatMap(e=>e.who||[]));Object.keys(A.people).forEach(p=>{if(!used.has(p))bad.push('unused person '+p)});
const us=new Set(A.events.flatMap(e=>e.src||[]));Object.keys(A.sources).forEach(p=>{if(!us.has(p))bad.push('unused src '+p)});
console.log(id,A.events.length,'events',A.events.filter(e=>e.works).length,'with works',bad.length?bad:'checks OK');
