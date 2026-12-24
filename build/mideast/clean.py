import re,sys
def clean(t):
    t=re.sub(r'<!--.*?-->','',t,flags=re.S); t=re.sub(r'<ref[^>/]*/>','',t); t=re.sub(r'<ref.*?</ref>','',t,flags=re.S)
    t=re.sub(r'\[\[(?:File|Image):[^\n]*','',t)
    t=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',t); t=re.sub(r"'''?",'',t); return t
if __name__=='__main__':
    n=int(sys.argv[1]); 
    for f in sys.argv[2:]:
        t=clean(open(f+'.txt').read()); 
        # drop infobox
        i=t.find('{{Infobox'); 
        if i>=0:
            d=0;j=i
            while j<len(t):
                if t[j:j+2]=='{{': d+=1;j+=2;continue
                if t[j:j+2]=='}}':
                    d-=1;j+=2
                    if d==0:break
                    continue
                j+=1
            t=t[:i]+t[j:]
        t=re.sub(r'\n\s*\n+','\n',t)
        print('#####',f); print(t[:n])
