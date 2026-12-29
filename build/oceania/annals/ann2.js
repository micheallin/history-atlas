const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:1100}});
const errs=[];p.on('response',r=>r.status()>399&&console.log(r.status(),r.url()));p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text().slice(0,150)));
await p.goto('http://localhost:8911/index.html#world/oceania');await p.waitForTimeout(9000);console.log(errs.slice(0,5),await p.evaluate(()=>typeof WorldView+document.body.innerText.slice(0,200)));
for(const y of [-3000,1000,1623,1700,1801,1836,1875,1896,1943,1998,2018,2026]){await p.evaluate(y=>WorldView.set(y),y);await p.waitForTimeout(1500);
const t=await p.evaluate(()=>{const i=document.body.innerText;return i});
const k=t.search(/逐年|尚未收錄|Not collected|查過/);console.log('=='+y,/尚未收錄/.test(t)?'MISS '+t.slice(t.indexOf('尚未收錄'),t.indexOf('尚未收錄')+60).replace(/\n/g,' '):'ok');
if(y===1875||y===1943){await p.screenshot({path:'/tmp/w'+y+'.png',fullPage:true});}}
console.log(errs.slice(0,5));await b.close()})()
