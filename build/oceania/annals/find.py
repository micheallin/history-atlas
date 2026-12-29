import sys,re,glob,os
y=sys.argv[1];pat=re.compile(sys.argv[2]);n=0
for f in sorted(glob.glob('/tmp/w/wiki/*.txt')):
    b=os.path.basename(f)[:-4]
    if re.search(r'\d{4}_in_(Aus|New)',b): continue
    x=re.sub(r'\s+',' ',open(f).read())
    for k in re.finditer(rf'(?<![\d–-]){y}(?!\d)',x):
        s=x[max(0,k.start()-160):k.end()+200]
        if pat.search(s) and not re.search('isbn|doi=|cite |\{\{sfn|\|year=',s): print('-',b,':',s);n+=1;break
    if n>9:break
