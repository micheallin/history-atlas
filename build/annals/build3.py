_b=open('bq.py').read().replace('from build1 import c,H\n','');exec(_b)
def none_tj(y):return ['The Zizhi Tongjian entry for this year records no datable event suitable for this list.','查過《資治通鑑》，這一年沒有可單獨列出的記事。']
for f in [f'cn{i:02d}' for i in range(5,int(os.environ.get('LAST','18'))+1) if os.path.exists(f'src/cn{i:02d}.txt')]:
    for a in rd(f):
        y=int(a[0]);R=[(best(x,a[3],a[2]),v,h) for v,h,x in TJ.get(y,[])];R=[r for r in R if r[0]]
        if not R:print('MISS',f,a);continue
        (s,q),v,h=max(R,key=lambda r:r[0])
        h=re.sub(r'\s','',re.split('[（(|]',h)[0]);
        add(y,a[1],a[2],tjsrc(v),[['Zizhi Tongjian','Continuation of the Zizhi Tongjian','History of Ming','Draft History of Qing'][v//1000],['《資治通鑑》','《續資治通鑑》','《明史》','《清史稿》'][v//1000]+f'卷{v%1000}'],q)
