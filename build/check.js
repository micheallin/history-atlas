// node check.js <site dir | https base url>  — opens every story and the world page; exit 1 on any problem.
const {chromium}=require('playwright');const fs=require('fs'),http=require('http'),path=require('path');
(async()=>{
const arg=process.argv[2];let base=arg.replace(/\/?$/,'/'),srv,html;
if(!/^https?:/.test(arg)){const root=path.resolve(arg);
  srv=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]).replace(/^\/history-atlas\//,'');f=path.join(root,f||'index.html');
    if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
    r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'text/javascript; charset=utf-8'});fs.createReadStream(f).pipe(r);});
  await new Promise(k=>srv.listen(0,k));base=`http://localhost:${srv.address().port}/history-atlas/`;}
const b=await chromium.launch(),bad=[],titles=new Set();
const open=async h=>{const p=await b.newPage({viewport:{width:1400,height:850}});p.on('pageerror',x=>bad.push(h+': '+x.message));
  p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base)&&!/favicon|data\/annals-/.test(r.url()))bad.push(h+': '+r.status()+' '+r.url())});
  await p.goto(base+'#'+h,{waitUntil:'domcontentloaded'});return p;};
const each=async(l,fn)=>{const q=[...l];await Promise.all([1,2,3,4].map(async()=>{while(q.length)await fn(q.shift());}));};
let p=await open('three-kingdoms');const ids=await p.evaluate(()=>ATLASES.map(a=>a.id));await p.close();
const q=[...ids];
await Promise.all([1,2,3,4].map(async()=>{while(q.length){const i=q.shift(),p=await open(i);
  await p.waitForFunction(()=>window.ATLASES&&document.querySelectorAll('svg path').length>5,null,{timeout:20000}).catch(()=>bad.push(i+': no map'));
  await p.waitForTimeout(400);titles.add(await p.title());await p.close();}}));
if(titles.size!==ids.length)bad.push(`only ${titles.size} distinct titles for ${ids.length} stories`);
p=await open('world');await p.waitForTimeout(3000);await p.screenshot({path:'/tmp/world.png'});
const miss=await p.evaluate(()=>(window.ANNALS_FILES||[]).map(f=>f.src));
// a listed file may not exist yet only if its years are given and the page then says "not collected yet"
await each(miss,async s=>{const r=await p.request.get(base+s);if(r.ok())return;
  const f=await p.evaluate(s=>ANNALS_FILES.find(f=>f.src===s),s);
  if(f.y==null||f.y2==null){bad.push('annals missing '+s);return;}
  const w=await open('world');await w.waitForSelector('#wyear',{timeout:15000}).catch(()=>{});
  await w.evaluate(y=>WorldView.show(y),(f.y+f.y2)>>1).catch(e=>bad.push('WorldView.show: '+e.message));
  await w.waitForFunction(()=>document.body.innerText.includes('尚未收錄'),null,{timeout:6000}).then(()=>console.log('not there yet, page copes: '+s),()=>bad.push('annals missing, page does not say so: '+s));
  await w.close();});
// every annals file with entries must show its middle entry when the reader goes to that year
let shown=0;
await each(miss,async s=>{
  await p.evaluate(s=>new Promise((k,j)=>{const e=document.createElement('script');e.src=s;e.onload=k;e.onerror=j;document.head.append(e)}),s).catch(()=>{});
  const it=await p.evaluate(k=>{const a=window.ANNALS&&ANNALS[k];const i=a&&a.items[a.items.length>>1];return i?{y:i.date.y,t:i.t[1]}:null},s.replace(/^data\/annals-|\.js$/g,''));
  if(!it)return;
  const w=await open('world');await w.waitForSelector('input[type=number],input[inputmode]',{timeout:15000}).catch(()=>{});
  await w.evaluate(y=>WorldView.show(y),it.y).catch(e=>bad.push('WorldView.show: '+e.message));
  await w.waitForFunction(t=>document.body.innerText.includes(t),it.t,{timeout:6000}).then(()=>shown++,()=>bad.push(`${s}: "${it.t}" (${it.y}) not shown`));
  await w.close();});
console.log(shown+' annals files shown on the world page');
// GitHub Pages sometimes answers a single request with 5xx: ask again, and keep it as a problem only if it fails again
for(let i=bad.length-1;i>=0;i--){const m=/^\S+: 5\d\d (\S+)$/.exec(bad[i]);if(!m)continue;
  await p.waitForTimeout(2000);const r=await p.request.get(m[1]);if(r.ok()){console.log('passing server error, fine on retry: '+bad[i]);bad.splice(i,1);}}
console.log(ids.length+' stories,',miss.length+' annals files,',bad.length?bad:'no problems');
await b.close();srv&&srv.close();process.exit(bad.length?1:0);
})();
