import sys,re,os,html,urllib.request,urllib.parse,time;sys.path.insert(0,'/root/w/ann')
def ren(t,host='zh.wikisource.org'):
    p='/root/w/ann/ws/R_'+t.replace('/','_')
    if os.path.exists(p):return open(p).read()
    u=f'https://{host}/w/index.php?'+urllib.parse.urlencode({'title':t,'action':'render'})
    for a in range(4):
        try:
            x=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'atlas-check/1.0'}),timeout=60).read().decode();break
        except Exception as e:time.sleep(5);x=''
    x=re.sub(r'<(style|script|sup)[^>]*>.*?</\1>','',x,flags=re.S);x=re.sub(r'<br[^>]*>|</p>|</div>|</dd>|</li>|</h\d>','\n',x);x=html.unescape(re.sub('<[^>]*>','',x))
    if x:open(p,'w').write(x)
    return x
if __name__=='__main__':
    import concurrent.futures as cf
    T=[f'三國史記/卷{i:02d}' for i in range(1,29)]
    with cf.ThreadPoolExecutor(2) as e:
        for t,x in zip(T,e.map(ren,T)):print(t,len(x),len(re.findall(r'年',x)),end='; ')
