global.window={ATLAS_DATA:{}};const fs=require('fs');const D='/mnt/project-files/atlas-template/data/';const Y={};
for(const id of ['rome','franks','vikings','crusades','hundred','early','napoleon']){require(D+id+'.js');for(const e of window.ATLAS_DATA[id].events){if(!e.date||e.date.y==null)continue;(Y[e.date.y]=Y[e.date.y]||[]).push(id)}}
const rng=(a,b)=>{const m=[];let s=null;for(let y=a;y<=b+1;y++){if(y===0)continue;const miss=y<=b&&!Y[y];if(miss&&s===null)s=y;if(!miss&&s!==null){m.push(s===y-1?''+s:s+'–'+(y-1));s=null}}return m};
for(const [a,b] of [[-264,-1],[1,476],[477,999],[1000,1452],[1453,1788],[1789,1815]]){const n=rng(a,b);let c=0,t=0;for(let y=a;y<=b;y++)if(y){t++;if(Y[y])c++}console.log(a,b,'covered',c,'/',t,'\n missing',n.join(' '))}
