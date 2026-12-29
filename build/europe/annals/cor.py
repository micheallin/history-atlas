import sys,re,glob
for y in sys.argv[1:]:
    print('#####',y); k=0
    for f in sorted(glob.glob('/tmp/w/wiki/*.txt')):
        x=open(f).read()
        x=x[:x.find('References[edit]')] if 'References[edit]' in x else x
        for m in re.finditer(r'(?<![\d–/,.])'+y+r'(?![\d–/,])(?: AD)?',x):
            c=x[max(0,m.start()-130):m.end()+120].replace('\n',' / ')
            if re.search(r'\b(in|of|by|year|AD|January|February|March|April|May|June|July|August|September|October|November|December|early|late|since|and|from|until)\s*$',x[max(0,m.start()-12):m.start()]) and not re.search('ISBN|doi|pp?\.',c):
                print('-',f[12:-4],':',c); k+=1; break
        if k>13: break
