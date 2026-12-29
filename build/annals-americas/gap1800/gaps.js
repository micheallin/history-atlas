const vm=require('vm'),fs=require('fs');
const html=fs.readFileSync('live/index.html','utf8');
const S=[...html.matchAll(/\{id:'(\w+)', region:'americas', country:'(\w+)'.*?data:'(.*?)'/g)].map(m=>[m[1],m[2],m[3]]);
console.log(S.map(s=>s[0]+':'+s[1]).join(' '));
const [,,A,B]=process.argv;
for(const c of ['north','central','south']){
 const an={},st={};
 for(const f of [`annals-americas-${c}.js`]){const x={window:{},console};x.window=x;vm.createContext(x);vm.runInContext(fs.readFileSync('live/data/'+f,'utf8'),x);for(const i of Object.values(x.ANNALS)[0].items){for(let y=i.date.y;y<=(i.date.y2??i.date.y);y++)(an[y]=an[y]||[]).push(i.t[1])}}
 for(const s of S.filter(s=>s[1]==c)){const x={console};x.window=x;vm.createContext(x);try{vm.runInContext(fs.readFileSync('live/'+s[2],'utf8'),x)}catch(e){console.log('ERR',s[0],e.message)}
  const seen=new Set();const walk=o=>{if(!o||typeof o!='object'||seen.has(o))return;seen.add(o);if(o.date&&typeof o.date.y=='number'&&o.t)(st[o.date.y]=st[o.date.y]||[]).push(Array.isArray(o.t)?o.t[1]:'');for(const k in o)walk(o[k])};for(const k of Object.keys(x))if(k!='window'&&k!='console')walk(x[k]);}
 const none=[],noan=[];for(let y=+A;y<=+B;y++){if(!an[y])noan.push(y);if(!an[y]&&!st[y])none.push(y)}
 console.log('=='+c,'no content',none.length,none.join(' '));console.log('  no annals entry',noan.length,noan.join(' '));
 if(process.argv[4])for(let y=+A;y<=+B;y++)console.log(y,'A:',(an[y]||[]).join('、'),'| S:',(st[y]||[]).join('、'));
}
