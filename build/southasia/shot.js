// usage: node shot.js <story> <lang> <id,id,...|check>
const {chromium}=require('/opt/node-tools/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root='/tmp/w/site';const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':p.endsWith('.js')?'text/javascript':'text/html; charset=utf-8'});r.end(d)})}).listen(0);
const port=srv.address().port;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1360,height:820}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='warning')errs.push(m.text())});
let [,,id,lang,evs]=process.argv;await pg.addInitScript(l=>{try{localStorage.setItem('atlas-lang',l)}catch(e){}},lang);
await pg.goto(`http://localhost:${port}/#${id}`,{waitUntil:'domcontentloaded'});await pg.waitForTimeout(1500);
if(evs==='all')evs=(await pg.evaluate(()=>atlasDebug.list())).join(',');
for(const v of evs.split(',')){await pg.evaluate(x=>window.atlasDebug&&atlasDebug.go(x),v);await pg.waitForTimeout(800);await pg.screenshot({path:`/tmp/w/shots/${id}-${v}.jpg`,type:'jpeg',quality:70});}
console.log('errors',errs);await b.close();srv.close()})();
