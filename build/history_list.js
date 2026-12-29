/* Writes doc/history-list.md from the site's own data: a period-by-period comparison, every story by region, and the year-by-year files.
   Usage: node build/history_list.js        Run it again after adding or changing a story or an annals file. */
const fs=require('fs'),vm=require('vm'),path=require('path');
process.chdir(path.join(__dirname,'..'));
const w={};w.window=w;vm.createContext(w);const run=f=>vm.runInContext(fs.readFileSync(f,'utf8'),w,{filename:f});
const html=fs.readFileSync('index.html','utf8'),s=html.slice(html.indexOf('window.ATLAS_REGIONS=['));
vm.runInContext(s.slice(0,s.indexOf('</script>')),w);
run('data/world.js');run('data/annals.js');
const Y=y=>y<0?`前 ${-y}`:`${y}`,span=(a,b)=>`${Y(a)}–${Y(b)}`,num=n=>n.toLocaleString('en-US');
const lab=(r,c)=>{const R=w.ATLAS_REGIONS.find(x=>x.id===r),C=c&&(R.countries||[]).find(x=>x.id===c);return R.label.zh+(C?`・${C.label.zh}`:'');};
const S=w.ATLASES.map(a=>{run(a.data);const D=w.ATLAS_DATA[a.id],d=D.events.map(e=>e.date).filter(x=>x&&x.y!=null),sp=(w.WORLD.spans||{})[a.id];
  return {...a,zh:a.label.zh,n:D.events.length,legend:!d.length,y:d.length?Math.min(...d.map(x=>x.y)):sp.y,y2:d.length?Math.max(...d.map(x=>x.y2??x.y)):sp.y2};}).sort((a,b)=>a.y-b.y||a.y2-b.y2);
const F=w.ANNALS_FILES.map(f=>{run(f.src);const A=w.ANNALS[f.src.replace(/^data\/annals-|\.js$/g,'')],it=A.items.map(i=>i.date);
  return {...f,n:it.length,y:Math.min(...it.map(d=>d.y)),y2:Math.max(...it.map(d=>d.y2??d.y))};});
const link=x=>`[${x.zh}](https://micheallin.github.io/history-atlas/#${x.id})`;
/* Periods: wide steps where little is dated, centuries from 500 BC on, shorter ones from 1801. */
const P=[[-5400,-3001],[-3000,-2001],[-2000,-1001],[-1000,-501]];
for(let y=-500;y<0;y+=100)P.push([y,y+99]);
for(let y=1;y<1800;y+=100)P.push([y,y+99]);
P.push([1801,1850],[1851,1900],[1901,1945],[1946,2000],[2001,Math.max(...S.map(x=>x.y2))]);
if(S[0].y<P[0][0])throw Error('a story starts before the first period: add one to P');
const R=w.ATLAS_REGIONS,o=[];
o.push('# 歷史清單（按年份對照）','','> 這份檔案由 `node build/history_list.js` 從網站資料產生，請不要手動修改。新增或修改故事後重跑一次就會更新。','',
`目前共有 **${S.length} 個故事、${num(S.reduce((n,x)=>n+x.n,0))} 幕**，另有 **${F.length} 個逐年條目檔、${num(F.reduce((n,x)=>n+x.n,0))} 條**，分成 ${R.length} 區。`,'',
'- 年份取自各故事第一幕到最後一幕，西元前寫成「前 221」。','- 點故事名稱會打開公開網站上的那個故事。',
`- 「已審閱」是網站主人看過內容的標記，目前只有：${S.filter(x=>x.reviewed).map(x=>x.zh).join('、')||'無'}。其餘故事在網站上都標「內容尚未經人工審閱」。`,'',
'目錄：[同一時期各區對照](#同一時期各區對照)｜[各區故事](#各區故事)｜[依起始年排列](#依起始年排列)｜[逐年條目](#逐年條目)','',
'## 同一時期各區對照','','橫著看，就是同一段時間各區有哪些故事。故事只要有一部分落在這段時間就會列出。「—」表示網站上沒有涵蓋這段時間的故事，不代表當時沒有歷史。','',
'| 時期 | '+R.map(r=>r.label.zh).join(' | ')+' |','| --- '.repeat(R.length+1)+'|');
for(const [a,b] of P)o.push(`| **${span(a,b)}** | `+R.map(r=>S.filter(x=>x.region===r.id&&x.y<=b&&x.y2>=a).map(x=>x.zh).join('<br>')||'—').join(' | ')+' |');
o.push('','## 各區故事','');
for(const r of R){const l=S.filter(x=>x.region===r.id);o.push(`### ${r.label.zh}（${l.length} 個）`,'');
  for(const c of r.countries||[null]){const m=c?l.filter(x=>x.country===c.id):l;if(!m.length)continue;if(c)o.push(`**${c.label.zh}**`,'');
    o.push('| 年代 | 故事 | 幕數 | 代號 |','| --- | --- | ---: | --- |',...m.map(x=>`| ${span(x.y,x.y2)}${x.legend?'（傳說推算）':''} | ${link(x)}${x.reviewed?'（已審閱）':''} | ${x.n} | \`${x.id}\` |`),'');}}
o.push('## 依起始年排列','','| 起 | 迄 | 地區 | 故事 |','| ---: | ---: | --- | --- |',...S.map(x=>`| ${Y(x.y)} | ${Y(x.y2)} | ${lab(x.region,x.country)} | ${x.zh} |`),'',
'## 逐年條目','','世界編年史頁上一年一條的短條目，補故事沒寫到的年份。下表的年代是檔案裡最早與最晚的條目，中間不一定每年都有。','',
'| 地區 | 年代 | 條數 | 檔案 |','| --- | --- | ---: | --- |');
const G=R.flatMap(r=>(r.countries||[null]).map(c=>({k:c?r.id+'/'+c.id:r.id,n:lab(r.id,c&&c.id)})));
for(const g of G)F.filter(f=>f.group===g.k).sort((a,b)=>a.y-b.y).forEach(f=>o.push(`| ${g.n} | ${span(f.y,f.y2)} | ${num(f.n)} | \`${f.src}\` |`));
const none=G.filter(g=>!F.some(f=>f.group===g.k)).map(g=>g.n);
if(none.length)o.push('',`沒有逐年條目的分組：${none.join('、')}。`);
fs.mkdirSync('doc',{recursive:true});fs.writeFileSync('doc/history-list.md',o.join('\n')+'\n');console.log(S.length,'stories,',F.length,'annals files');
