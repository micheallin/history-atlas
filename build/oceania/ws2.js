const {chromium}=require('/opt/node-tools/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root='/tmp/w/site';const T={'.js':'text/javascript','.html':'text/html'};const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(p)]||'x'});r.end(d)})}).listen(0);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1360,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>localStorage.setItem('atlas-lang','zh'));
await pg.goto('http://localhost:'+srv.address().port+'/#world/'+(process.argv[3]||'oceania')+'');await pg.waitForTimeout(7000);
for(const y of process.argv[2].split(',')){await pg.evaluate(y=>WorldView.set(+y),y);await pg.waitForTimeout(3000);await pg.screenshot({path:`/tmp/w/shots/${process.argv[3]}${y}.jpg`,type:'jpeg',quality:75});}
console.log('w',errs);await b.close();srv.close()})()
