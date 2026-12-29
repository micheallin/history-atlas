/* Splits the full Americas annals into north / central / south.
   node build/annals-americas/split.js <full annals-americas.js> <output folder>
   The full file stays the source: edit it, run this, then publish the three results.
   An entry goes by its map point; an entry whose point is in Europe or near a border is listed in PART. */
const fs=require('fs'),path=require('path');global.window=global;
const [,,src,out]=process.argv;require(path.resolve(src));const A=ANNALS.americas;
const PART={central:['1506 哥倫布去世','1512 《布爾戈斯法》','1547 科爾特斯去世','1550 巴亞多利德辯論','1552 拉斯‧卡薩斯出版《述略》','1566 拉斯‧卡薩斯去世','1794 法國廢除奴隸制','1898 西班牙失去美洲最後殖民地',
  '1492 哥倫布登陸巴哈馬','1523 加拉伊在帕努科受挫','1589 哈瓦那莫羅城堡','1591 特拉斯卡拉人移居北方','1592 建立聖路易斯波托西','1593 烏馬尼亞遠征','1601 阿卡塞起事','1616 特佩瓦起事','1628 白銀船隊遭擄','1659 建立北帕索','1748 哈瓦那海戰','1751 皮馬起事','1762 英軍攻占哈瓦那','1898 緬因號爆炸','1910 墨西哥革命爆發','1923 比利亞遇刺'],
 south:['1494 《托德西利亞斯條約》','1507 「亞美利加」得名','1750 《馬德里條約》'],
 north:['1347 來自格陵蘭的船','1606 維吉尼亞特許狀','1621 荷蘭西印度公司','1632 魁北克歸還法國','1651 《航海法》','1667 《布雷達條約》','1674 紐約終歸英格蘭','1713 《烏特勒支和約》','1766 印花稅法廢除','1767 湯森稅法','1795 《平克尼條約》','1931 《西敏法令》']};
const fixed=new Map(Object.entries(PART).flatMap(([p,l])=>l.map(k=>[k,p])));
const used=new Set();
function part(e){
  const k=e.date.y+' '+e.t[1];if(fixed.has(k)){used.add(k);return fixed.get(k);}
  const [a,o]=e.ll||[];if(a==null)throw new Error('no map point, add to PART: '+k);
  if(o>-34&&o<=180||a>75)throw new Error('outside the Americas, add to PART: '+k);
  if(o<-140)return 'north';                       // Hawaii, Alaska
  if(a<12.8&&o>-77.3||a<7)return a>10&&a<10.9&&o>-62&&e.date.y>1500?'central':'south'; // Trinidad after 1500 goes with the Caribbean
  if(a<=22&&o<-100&&o<-105.8)return 'south';      // Easter Island
  return a<=22?'central':'north';
}
const P={north:[],central:[],south:[]};A.items.forEach(e=>P[part(e)].push(e));
const lost=[...fixed.keys()].filter(k=>!used.has(k));if(lost.length)throw new Error('PART names entries that do not exist: '+lost);
const early={north:['North of Mexico, no writing with year dates survives from before the Europeans came. Tree rings and archaeology date only a few things.','歐洲人抵達以前，墨西哥以北沒有留下標明年份的文字紀錄，只有少數事物能靠樹木年輪和考古定出年代。'],
 south:['In South America, no writing with year dates survives from before the Europeans came. Archaeology gives only approximate ages.','歐洲人抵達以前，南美沒有留下標明年份的文字紀錄，考古只能給出大約年代。']};
const next=y=>y===-1?1:y+1;
function none(p){
  const have=new Set();P[p].forEach(e=>{for(let y=e.date.y;y<=(e.date.y2||e.date.y);y=next(y))have.add(y);});
  const why=new Map();A.none.forEach(n=>{for(let y=n.y;y<=(n.y2||n.y);y=next(y))why.set(y,n.why);});
  const r=[];for(let y=-5400;y<=1945;y=next(y)){const w=have.has(y)?null:y<1492&&early[p]?early[p]:why.get(y);if(!w)continue;
    const l=r[r.length-1];if(l&&l.why[1]===w[1]&&next(l.y2)===y)l.y2=y;else r.push({y,y2:y,why:w});}
  return r;
}
for(const p in P){const key='americas-'+p;
  fs.writeFileSync(path.join(out,`annals-${key}.js`),`/* Made by build/annals-americas/split.js from the full Americas file. Format: see data/annals.js */\nwindow.ANNALS=window.ANNALS||{};\nANNALS['${key}']={\n  sources:${JSON.stringify(A.sources||{})},\n  items:[\n${P[p].map(e=>'    '+JSON.stringify(e)).join(',\n')}\n  ],\n  none:[\n${none(p).map(e=>'    '+JSON.stringify(e)).join(',\n')}\n  ]\n};\n`);
  console.log(key,P[p].length);}
