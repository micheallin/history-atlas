// Shared helpers for the Europe stories (rome, vikings, hundred years war, napoleon).
const fs=require('fs');
const WK=t=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_')).replace(/%2C/g,',').replace(/%3A/g,':');
module.exports=()=>{
 const S={factions:{},people:{},places:{},control0:{},sources:{},events:[]};
 const n=(en,zh)=>[en,zh];
 S.n=n;
 S.fac=(k,c,txt,en,zh,sen,szh,svg)=>{S.factions[k]={n:[en,zh],short:[sen||en,szh||zh],c,em:svg?{svg}:{txt}}};
 S.per=(k,f,en,zh,life,ren,rzh)=>{S.people[k]={n:[en,zh],f,life,role:[ren,rzh]}};
 S.pl=(k,la,lo,en,zh,kind,x)=>{S.places[k]={ll:[la,lo],k:kind||'city',n:[en,zh],...(x||{})}};
 S.rg=(k,f,en,zh,seeds,reach)=>{S.places[k]={ll:seeds[0],k:'region',n:[en,zh],seeds,reach};S.control0[k]=f};
 S.spec={};S.pr=(k,f,en,zh,ll,...parts)=>{S.places[k]={ll,k:'region',n:[en,zh]};S.control0[k]=f;S.spec[k]=parts};
 S.src=(k,t,zh,u)=>{S.sources[k]={n:[t,`${t}（${zh}）`],url:u||WK(t)}};
 S.w=(en,zh,aen,azh,sen,szh,src,quote)=>({work:[en,zh],author:[aen,azh],says:[sen,szh],...(quote?{quote}:{}),src});
 S.r=(f,by,...p)=>({p,f,...(by?{by}:{})});
 S.g=o=>({...o,g:1});
 S.u=(f,la,lo,en,zh,x)=>({f,ll:[la,lo],n:[en,zh],...(x?{x:1}:{})});
 S.e=(id,ph,date,at,side,who,src,t,d,x)=>{const D=Array.isArray(date)?{y:date[0],...(date[1]?{m:date[1]}:{}),...(date[2]?{d:date[2]}:{})}:typeof date==='number'?{y:date}:date;
   S.events.push({id,...(x&&x.grp?{grp:x.grp}:{}),ph,date:D,at,side,who,src,t,d,...(x||{})})};
 // after-the-fact edits: add a sentence (and change region owners; null removes one), or insert events before another
 S.note=(id,en,zh,ch)=>{const e=S.events.find(x=>x.id===id);if(!e)throw new Error('no event '+id);if(en)e.d=[e.d[0]+' '+en,e.d[1]+zh];
   if(ch){e.set={...(e.set||{}),...ch};for(const k in ch)if(ch[k]===null)delete e.set[k];if(!Object.keys(e.set).length)delete e.set}};
 S.ins=(before,fn)=>{const i=S.events.findIndex(x=>x.id===before);if(i<0)throw new Error('no event '+before);const n0=S.events.length;fn();const add=S.events.splice(n0);S.events.splice(i,0,...add)};
 // add a source to a card; reuses an existing source with the same address
 S.cite=(id,t,zh,u)=>{const e=S.events.find(x=>x.id===id);if(!e)throw new Error('no event '+id);const url=u||WK(t);let k=Object.keys(S.sources).find(x=>S.sources[x].url===url);if(!k){k='c'+Object.keys(S.sources).length;S.src(k,t,zh,u)}e.src=e.src||[];if(!e.src.includes(k))e.src.push(k)};
 S.write=(id,A,out)=>{fs.writeFileSync('/tmp/w/'+id+'-spec.json',JSON.stringify(S.spec));
   const ok=new Set(S.events.flatMap(e=>(e.r||[]).map(r=>r.by).filter(b=>typeof b==='string')));ok.forEach(b=>{if(!S.people[b])console.log('no person',b)});
   const sorted=S.events.map((e,i)=>[e,i]);
   const key=d=>d.y*10000+(d.m||0)*100*(1)+(d.d||0);let prev=-1e9;S.events.forEach(e=>{const k=key(e.date);if(k<prev&&!(e.date.m===undefined))console.log('order?',e.id);prev=k});
   A.meta.id=id;A={...A,factions:S.factions,people:S.people,places:S.places,sources:S.sources,events:S.events};A.map.control0=S.control0;
   const used=new Set();S.events.forEach(e=>{(e.src||[]).forEach(s=>used.add(s));(e.works||[]).forEach(w=>used.add(w.src))});
   Object.keys(S.sources).forEach(k=>{if(!used.has(k))console.log('unused source',k)});
   const pu=new Set(S.events.flatMap(e=>e.who||[]));Object.keys(S.people).forEach(k=>{if(!pu.has(k))console.log('unused person',k)});
   const zh=JSON.stringify(A);const bad=zh.match(/[\u4e00-\u9fff][,;:?!][\u4e00-\u9fff]/g);if(bad)console.log('halfwidth',bad);
   fs.writeFileSync(out,"window.ATLAS_DATA=window.ATLAS_DATA||{};\nwindow.ATLAS_DATA['"+id+"']="+JSON.stringify(A)+';\n')};
 S.WK=WK;return S;
};
