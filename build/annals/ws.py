import sys,time,os,urllib.request,urllib.parse
import os;os.chdir('/root/w/ann')
def raw(t,host='zh.wikisource.org'):
    p='ws/'+t.replace('/','_')+('' if 'source' in host else '@'+host[:2])
    if os.path.exists(p):return open(p).read()
    for a in range(4):
        try:
            x=urllib.request.urlopen(urllib.request.Request(f'https://{host}/w/index.php?'+urllib.parse.urlencode({'title':t,'action':'raw'}),headers={'User-Agent':'atlas-check/1.0'}),timeout=25).read().decode();open(p,'w').write(x);time.sleep(1);return x
        except urllib.error.HTTPError as e:
            if e.code==404:return ''
            time.sleep(8)
        except Exception:time.sleep(5)
    return ''
if __name__=='__main__':
    for t in sys.argv[1:]:x=raw(t);print(t,len(x),x[:80].replace('\n','⏎'))
