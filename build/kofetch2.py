import subprocess,time,re,html,os,sys
cn='一二三四五六七八九十'
def zh(n):
    if n<=10:return cn[n-1]
    if n<20:return '十'+cn[n-11]
    if n<100:return cn[n//10-1]+'十'+(cn[n%10-1] if n%10 else '')
    r=n%100;return '一百'+('' if not r else ('〇'+cn[r-1] if r<10 else ('一'+zh(r) if r<20 else zh(r))))
P=['懲毖錄/卷一', '懲毖錄/卷二', '懲毖錄/錄後雜記', '亂中日記/丁酉日記', '亂中日記/壬辰日記', '亂中日記/戊戌日記', '亂中日記/癸巳日記', '好太王碑', '廣開土王碑', '懲毖錄/序', '高麗史/卷一百三', '高麗史/卷一百四', '高麗史/卷一百二', '高麗史/卷一百十三', '高麗史/卷一百十六', '高麗史/卷一百十七', '高麗史/卷一百二十六', '高麗史/卷一百二十七', '高麗史/卷一百一', '高麗史/卷九十六', '高麗史/卷九十八', '高麗史/卷三十九', '朝鮮王朝實錄/太祖實錄', '朝鮮王朝實錄/世宗實錄', '三國史記/卷09', '三國史記/卷27']
for t in P:
    f='/root/w/ko/'+t.replace('/','_')+'.txt'
    if os.path.exists(f):continue
    r=subprocess.run(['curl','-s','-m','40','-A','atlas-check/1.0','-w','\n%{http_code}','-G','https://zh.wikisource.org/w/index.php','--data-urlencode','title='+t,'-d','action=render'],capture_output=True,text=True).stdout
    body,code=r.rsplit('\n',1)
    if code=='429':time.sleep(20);print('429',t,flush=True);continue
    x=html.unescape(re.sub(r'<(style|script).*?</\1>|<[^>]+>','',body,flags=re.S))
    if code=='200':open(f,'w').write(x)
    print(code,len(x),t,flush=True);time.sleep(3)
