const T=require('../npm/node_modules/topojson-client'),Z=require('../npm/node_modules/topojson-simplify'),fs=require('fs');
const raw=JSON.parse(fs.readFileSync('npm/node_modules/world-atlas/countries-50m.json'));const F0=T.feature(raw,raw.objects.countries).features;let t=JSON.parse(JSON.stringify(raw));t=Z.simplify(Z.presimplify(t),0.012);
const o=t.objects.countries,nb=T.neighbors(o.geometries);const F=T.feature(t,o).features;
fs.writeFileSync('b/c.json',JSON.stringify({f:F.map(f=>({n:f.properties.name,raw:F0.find(x=>x.properties.name===f.properties.name).geometry,p:f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates})),nb}));
global.window=global;require('../site/data/states.js');fs.writeFileSync('b/st.json',JSON.stringify({STATES,STATE_HOLDERS}));
