// Replaced 2026-12-27 by build/today/ (all countries, real borders). Kept for reference.
const T=require('/home/user/w3/npm/node_modules/topojson-client'),Z=require('/home/user/w3/npm/node_modules/topojson-simplify'),fs=require('fs');
global.window=global;require('/home/user/w3/new/data/states.js');
let topo=JSON.parse(fs.readFileSync('/home/user/w3/npm/node_modules/world-atlas/countries-50m.json'));
topo=Z.presimplify(topo);topo=Z.simplify(topo,0.012);
const N={usa:'United States of America',can:'Canada',grl:'Greenland',rus:'Russia',kaz:'Kazakhstan',uzb:'Uzbekistan',kgz:'Kyrgyzstan',tjk:'Tajikistan',tkm:'Turkmenistan',bra:'Brazil',arg:'Argentina',chl:'Chile',per:'Peru',bol:'Bolivia',col:'Colombia',ven:'Venezuela',ecu:'Ecuador',pry:'Paraguay',ury:'Uruguay',guy:'Guyana',sur:'Suriname',flk:'Falkland Is.',aus:'Australia',nzl:'New Zealand',fji:'Fiji',wsm:'Samoa',ncl:'New Caledonia',pyf:'Fr. Polynesia',vut:'Vanuatu',slb:'Solomon Is.',png:'Papua New Guinea',mus:'Mauritius',chn:'China',twn:'Taiwan',mng:'Mongolia',prk:'North Korea',kor:'South Korea',jpn:'Japan',vnm:'Vietnam',lao:'Laos',khm:'Cambodia',idn:'Indonesia',tls:'Timor-Leste',mys:'Malaysia',sgp:'Singapore',brn:'Brunei',ken:'Kenya',tza:'Tanzania',uga:'Uganda',mar:'Morocco',omn:'Oman'};
const F=T.feature(topo,topo.objects.countries).features,polys=n=>{const f=F.find(f=>f.properties.name===n);if(!f)throw n;return f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates};
const area=r=>{let s=0;for(let i=0;i<r.length-1;i++)s+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(s/2)};
/* rings that cross the date line are cut there, so they do not run across the whole map */
const half=(r,west)=>{const o=[],inn=x=>west?x<=180:x>=180;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];if(inn(a[0]))o.push(a);if(inn(a[0])!==inn(b[0]))o.push([180,a[1]+(b[1]-a[1])*(180-a[0])/(b[0]-a[0])]);}return o.length>2?[...o,o[0]].map(([x,y])=>[west?x:x-360,y]):null;};
const cutLine=p=>{const jump=r=>r.some((c,i)=>i&&Math.abs(c[0]-r[i-1][0])>180);if(!jump(p[0]))return [p];const u=p.map(r=>r.slice(0,-1).map(([x,y])=>[x<0?x+360:x,y]));return [true,false].map(w=>u.map(r=>half(r,w)).filter(Boolean)).filter(q=>q.length);};
const out={};const add=(id,p0)=>{const p=p0.flatMap(cutLine);const big=Math.max(...p.map(q=>area(q[0])));const min=Math.min(.03,big*.3);const l=p.filter(q=>area(q[0])>=min).map(q=>q.filter((r,i)=>r.length>3&&(!i||area(r)>.03)).map(r=>r.slice(0,-1).map(c=>c[0].toFixed(2)+','+c[1].toFixed(2)).join(' ')));if(!l.length)throw 'empty '+id;out[id]=l;};
for(const id in N){let p=polys(N[id]);
 if(id==='usa'){const al=q=>q[0][0][1]>50&&(q[0][0][0]<-125||q[0][0][0]>0),hi=q=>q[0][0][1]<30&&q[0][0][0]<-150;add('alaska',p.filter(al));add('hawaii',p.filter(hi));p=p.filter(q=>!al(q)&&!hi(q));}
 if(id==='chn')p=p.concat(polys('Hong Kong'),polys('Macao'));
 add(id,p);}
add('guf',polys('France').filter(q=>q[0][0][0]<-50&&q[0][0][1]<7));
for(const k in STATES)if(!out[k])throw 'no outline '+k;
const s='/* Outlines for data/states.js: today\'s countries, simplified from Natural Earth 1:50m (public domain). id -> polygons -> rings "lon,lat …" */\nwindow.COUNTRIES='+JSON.stringify(out)+';\n';
fs.writeFileSync('/home/user/w3/new/geo/countries.js',s);console.log(s.length,Object.keys(out).length);
