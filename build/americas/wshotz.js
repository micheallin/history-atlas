// node wshot.js <site dir> <view old|all> year...
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');
const [,,root,...ys]=process.argv;(async()=>{const srv=http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(q.url.split(/[?#]/)[0]).replace(/\/$/,'/index.html'));fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':p.endsWith('.js')?'text/javascript':'text/html'});r.end(d||'')})}).listen(0);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1360,height:860},deviceScaleFactor:4});pg.on('pageerror',e=>console.log('E',e.message));
await pg.goto('http://localhost:'+srv.address().port+'/#world');await pg.waitForTimeout(6000);await pg.evaluate(()=>document.querySelectorAll('#wviews button')[1].click());
for(const y of ys){await pg.evaluate(y=>WorldView.set(y),+y);await pg.waitForTimeout(1200);await pg.screenshot({path:`/tmp/w/shots/worldz-${y}.jpg`,type:'jpeg',quality:70});}
await b.close();srv.close();})();
