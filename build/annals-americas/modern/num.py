import re,sys,os
W={'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12,'Seventeen':17,'Nineteen':19,'Sixteen':16,'Eighty-five':85,'Seventy-six':76,'Seventy-four':74,'Forty-three':43,'Forty-seven':47,'Forty-nine':49,'Forty-five':45,'Thirty-three':33,'Twenty-one':21}
for f in sys.argv[1:]:
  for l in open(f):
    c=l.strip().split('|'); p='/tmp/w/wiki/'+c[8].split()[-1].replace('/','_')+'.txt'
    if not os.path.exists(p): print('NOFILE',c[8]);continue
    t=open(p).read().replace(' ',' ')
    for n in re.findall(r'\d[\d,.]*\d|\d',c[4]+' '+c[6]):
      if n not in t and n.replace(',','') not in t: print(c[0],c[8],'NUM',n,'::',c[6][:110])
    for w,v in W.items():
      if re.search(r'\b'+w+r'\b',c[4]+' '+c[6]) and not re.search(rf'\b({w}|{v})\b',t,re.I): print(c[0],c[8],'WORD',w,'::',c[6][:110])
