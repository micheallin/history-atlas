// node shot.js <story> <mobile|desk> ev1 ev2 ...
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');
const [,,story,mode,...ids]=process.argv;
(async()=>{const root='/tmp/w/prev';
const srv=http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(q.url.split(/[?#]/)[0]).replace(/\/$/,'/index.html'));fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':p.endsWith('.js')?'text/javascript':'text/html'});r.end(d||'')})}).listen(0);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await b.newPage({viewport:mode==='mobile'?{width:390,height:844}:{width:1360,height:860}});
pg.on('console',m=>{if(['error','warning'].includes(m.type())&&!/404|ERR_/.test(m.text()))console.log('C',m.text())});pg.on('pageerror',e=>console.log('E',e.message));
await pg.goto('http://localhost:'+srv.address().port+'/#'+story);await pg.waitForTimeout(1500);
for(const id of ids){await pg.evaluate(i=>{const n=window.ATLAS_DATA&&0;return window.atlasDebug.go(i)},id);await pg.waitForTimeout(900);await pg.screenshot({path:`/tmp/w/shots/${story}-${id}-${mode}.jpg`,type:'jpeg',quality:60});}
await b.close();srv.close();})();
