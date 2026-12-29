"""Real present-day outlines (Natural Earth 10m, public domain) for coldwar/neweurope, replacing the seed cells.
Usage: python3 -I shapes_pw.py <id> <data.js> <regions.js> <ne-dir>"""
import sys,json,subprocess,shapely
from shapely.geometry import shape,box,Polygon,MultiPoint,Point
from shapely.ops import unary_union as U
aid,datajs,out,ned=sys.argv[1:5]
A=json.loads(subprocess.check_output(['node','-e',"global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));console.log(JSON.stringify(window.ATLAS_DATA[process.argv[2]].places))",datajs,aid]))
C={f['properties']['ADM0_A3']:shape(f['geometry']).buffer(0) for f in json.load(open(ned+'/ne_10m_admin_0_countries.geojson'))['features']}
D={}
for f in json.load(open(ned+'/ne_10m_admin_1_states_provinces.geojson'))['features']:
    p=f['properties']
    if p['adm0_a3'] in('BIH','UKR','DEU','GBR','SVN','MDA','GEO','HRV','RUS','ITA'): D.setdefault(p['adm0_a3'],[]).append((p['name'],p.get('region'),p.get('geonunit'),shape(f['geometry']).buffer(0)))
a=lambda c,*n:U([g for m,r,u,g in D[c] if m in n])
reg=lambda c,i,v:U([x[3] for x in D[c] if x[i]==v])
poly=lambda *p:Polygon(p)
E=box(-32,34,61.9,72)            # Europe window (drops overseas parts)
bw=a('DEU','Baden-Württemberg'); ber=a('DEU','Berlin')
crim=a('RUS','Crimea','Sevastopol'); ukr=C['UKR'].union(crim)
bih=C['BIH']; hrv=C['HRV']; aze=C['AZE']
kara=poly((46.3,40.25),(46.6,40.32),(46.95,40.3),(47.15,39.95),(47.1,39.5),(46.75,39.42),(46.6,39.6),(46.45,39.75),(46.3,40))
kard=poly((45.5,39.4),(46.3,38.8),(47.3,39.2),(47.45,39.5),(47.3,39.95),(47.05,40.4),(46.5,40.42),(45.9,40.35),(45.4,40.2))
soss=poly((43.5,42.45),(43.55,42.3),(43.75,42.12),(44.1,42.1),(44.35,42.1),(44.55,42.3),(44.5,42.8),(43.4,42.9))
rs=reg('BIH',1,'Repuplika Srpska'); 
S={'fran':C['FRA'].intersection(E).union(C['MCO']),'belg':C['BEL'],'luxe':C['LUX'],'holl':C['NLD'].intersection(E),'swis':C['CHE'].union(C['LIE']),
'germ':C['DEU'],'brz':a('DEU','Schleswig-Holstein','Hamburg','Niedersachsen','Bremen','Nordrhein-Westfalen'),
'amz':a('DEU','Bayern','Hessen').union(bw.intersection(box(0,48.72,20,60))),'frz':a('DEU','Rheinland-Pfalz').union(bw.intersection(box(0,40,20,48.72))),
'saar':a('DEU','Saarland'),'wber':ber.intersection(poly((13,52.3),(13.42,52.3),(13.44,52.49),(13.38,52.52),(13.4,52.6),(13.4,52.7),(13,52.7))),
'aust':C['AUT'],'pola':C['POL'],'kali':a('RUS','Kaliningrad'),'czec':C['CZE'],'slvk':C['SVK'],'hung':C['HUN'],'roma':C['ROU'],'bulg':C['BGR'],'alba':C['ALB'],
'dode':C['GRC'].intersection(poly((26.15,36.75),(26.7,37.42),(27.4,37.2),(28.6,36.6),(28.3,35.7),(27.4,35.2),(26.8,35.2),(26.2,36.3))),
'gree':C['GRC'],'turk':C['TUR'],'cypn':C['CYN'],'cypr':U([C['CYP'],C['CNM'],C['ESB'],C['WSB']]),
'trst':U([g for m,r,u,g in D['ITA'] if m=='Trieste']).union(a('SVN','Koper','Izola','Piran')),'istr':a('HRV','Istarska'),
'slvn':C['SVN'],'kraj':hrv.intersection(bih.buffer(.36).intersection(box(15.45,43.9,17.25,45.6)).union(box(18.65,45,19.5,45.95))),'croa':hrv,
'bosr':rs,'bosf':bih,'bosn':bih,'mntn':C['MNE'],'koso':C['KOS'],'serb':C['SRB'],'mace':C['MKD'],'ital':C['ITA'].union(C['SMR']).union(C['VAT']),'malt':C['MLT'],
'spai':C['ESP'].intersection(E).union(C['AND']),'port':C['PRT'],'ulst':reg('GBR',2,'Northern Ireland'),'brit':C['GBR'],'irel':C['IRL'],
'denm':C['DNK'].union(C['FRO']),'norw':C['NOR'].intersection(E),'swed':C['SWE'],'finl':C['FIN'].union(C['ALD']),'icel':C['ISL'],
'esto':C['EST'],'latv':C['LVA'],'lith':C['LTU'],'belr':C['BLR'],'crim':crim,'trns':a('MDA','Transnistria','Stîngă Nistrului','Camenca','Grigoriopol','Bender'),'mold':C['MDA'],
'chec':a('RUS','Chechnya'),'sudz':C['RUS'].intersection(poly((34.85,51),(34.8,51.25),(35,51.38),(35.2,51.45),(35.45,51.33),(35.6,51.15),(35.5,50.9))),
'abkh':a('GEO','Abkhazia'),'soss':C['GEO'].intersection(soss),'geor':C['GEO'],'arme':C['ARM'],'kara':aze.intersection(kara),'kard':aze.intersection(kard),'azer':aze,
'russ':C['RUS'].intersection(E),'ukra':ukr}
S['gdr']=a('DEU','Brandenburg','Mecklenburg-Vorpommern','Sachsen','Sachsen-Anhalt','Thüringen','Berlin')
pre=next(k for k in A if A[k].get('k')=='region').split('_')[0]+'_'
keys=[k[len(pre):] for k in A if A[k].get('k')=='region']
UA=[k for k in keys if k in('ukrw','ukrn','ukrc','izum','donr','lugn','slov','pokr','bakh','azov','kher','odes')]
if UA:
    pts=[];own=[]
    for k in UA:
        for la,lo in A[pre+k].get('seeds',[A[pre+k]['ll']]): pts.append(Point(lo,la)); own.append(k)
    m=C['UKR'].difference(crim); T={}
    for c in shapely.voronoi_polygons(MultiPoint(pts),extend_to=box(20,40,45,55)).geoms:
        i=next(j for j,p in enumerate(pts) if c.covers(p)); T.setdefault(own[i],[]).append(c.intersection(m))
    for k in T: S[k]=U(T[k])
# small pieces first; larger ones lose what is already taken
order=['wber','saar','brz','amz','frz','gdr','germ','dode','trst','istr','kraj','bosr','kara','kard','sudz','chec','kali','crim','abkh','soss','trns','koso','ulst','cypn']
ks=sorted(keys,key=lambda k:order.index(k) if k in order else 99)
taken=[];G={}
for k in ks:
    g=S[k]
    near=[t for t in taken if t.intersects(g)]
    if near: g=g.difference(U(near))
    g=g.buffer(0); 
    if k in('trst','istr') and 'trst' not in ks: pass
    G[k]=g; taken.append(g)
names=list(G); arr=[]; idx=[]
for n in names:
    for p in getattr(G[n],'geoms',[G[n]]):
        if p.geom_type=='Polygon' and p.area>0.0004: arr.append(p); idx.append(n)
arr=[shapely.set_precision(p,0.0005) for p in arr]
sm=shapely.coverage_simplify(arr,0.03)
res={}
for n,g in zip(idx,sm):
    if g.is_empty: continue
    for p in getattr(g,'geoms',[g]):
        for r in [p.exterior,*p.interiors]:
            c=[f'{x:.3f},{y:.3f}' for x,y in r.coords]
            if len(c)>3: res.setdefault(pre+n,[]).append(' '.join(c))
miss=[k for k in keys if pre+k not in res]
open(out,'w').write('window.REGIONS=window.REGIONS||{};window.REGIONS['+json.dumps(aid)+']='+json.dumps(res,separators=(',',':'))+';')
print(aid,len(res),'regions',sum(map(len,res.values())),'rings',sum(len(x) for v in res.values() for x in v)//1000,'KB missing',miss)
