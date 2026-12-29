// writes ann/src/none.json: only gaps in periods where no year-dated record is expected
const {execSync}=require('child_process');
const why=[[-1000,-37,['No writing with year dates survives from the Americas this early. Archaeology gives only approximate ages.','這麼早的美洲沒有留下可定年份的文字，考古只能給出大約年代。']],
[-35,291,['Only a handful of dated stones survive from these centuries, and none was found for these years.','這幾個世紀只留下寥寥幾塊紀年石刻，查過的資料中沒有這些年份的紀錄。']],
[292,909,['No event dated to this year was found in the public sources checked: English Wikipedia’s Maya city and ruler pages, Mesoweb papers, FAMSI dynasty tables and site reports, and published lists of dated monuments. Museum catalogues and printed books were not checked.','查過的公開資料中沒有這一年的紀錄：英文維基的馬雅城邦與國王條目、Mesoweb 論文、FAMSI 王朝表與遺址報告、已發表的紀年碑清單。未查博物館目錄與紙本專書。']],
[910,1200,['The Maya stopped carving Long Count dates after 909. Other sites are dated only roughly, and no record naming these years was found.','909 年後馬雅人不再刻長曆日期，其他遺址多半只有大約年代，查過的資料中沒有這些年份的紀錄。']],
[1201,1491,['Events are known mainly from traditions written down after the Spanish conquest, and no source checked gives one for these years.','這段歷史多半靠西班牙征服後才寫下的傳說，查過的資料中沒有這些年份的紀錄。']]];
const o=[];for(const [a,b,w] of why){const m=execSync(`node /tmp/w/src/miss.js ${a} ${b}`).toString().trim().split(' ').slice(1).map(Number).filter(y=>y!==0);
let s=null,p=null;for(const y of m){if(s===null)s=y;else if(y!==p+1&&!(p===-1&&y===1)){o.push({y:s,y2:p,why:w});s=y}p=y}if(s!==null)o.push({y:s,y2:p,why:w})}
require('fs').writeFileSync('/tmp/w/ann/src/none.json',JSON.stringify(o));console.log(o.map(e=>e.y+'..'+e.y2).join(' '))
