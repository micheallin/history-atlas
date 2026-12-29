import subprocess,time,re,html,os,sys
cn='一二三四五六七八九十'
def zh(n):
    if n<=10:return cn[n-1]
    if n<20:return '十'+cn[n-11]
    if n<100:return cn[n//10-1]+'十'+(cn[n%10-1] if n%10 else '')
    r=n%100;return '一百'+('' if not r else ('〇'+cn[r-1] if r<10 else ('一'+zh(r) if r<20 else zh(r))))
P=['懲毖錄','亂中日記','訓民正音']+[f'三國史記/卷{n:02d}' for n in (41,42,44,45,28,20,21,22,18,5,6,7,8,50,24,25,26,4,1,2,3,13,17,19,23,10,11,12,43,47,49)]+[f'三國遺事/卷第{c}' for c in cn[:5]]+[f'高麗史/卷{zh(n)}' for n in (2,94,103,104,113,1,128,129,137,95,116,117,23,96)]+['朝鮮王朝實錄/太祖實錄/總序','朝鮮王朝實錄/世宗實錄/二十八年','李忠武公全書/卷九']
for t in P:
    f='/root/w/ko/'+t.replace('/','_')+'.txt'
    if os.path.exists(f):continue
    r=subprocess.run(['curl','-s','-m','40','-A','atlas-check/1.0','-w','\n%{http_code}','-G','https://zh.wikisource.org/w/index.php','--data-urlencode','title='+t,'-d','action=render'],capture_output=True,text=True).stdout
    body,code=r.rsplit('\n',1)
    if code=='429':time.sleep(20);print('429',t,flush=True);continue
    x=html.unescape(re.sub(r'<(style|script).*?</\1>|<[^>]+>','',body,flags=re.S))
    if code=='200':open(f,'w').write(x)
    print(code,len(x),t,flush=True);time.sleep(1.5)
