"""python3 -I view.py from to [n] : candidate European events of years that have no story scene"""
import sys,re,json,subprocess,os
a,b=int(sys.argv[1]),int(sys.argv[2]); n=int(sys.argv[3]) if len(sys.argv)>3 else 7
cov=set(json.load(open('/tmp/w/cov.json')))
bad=re.compile(r'\b(Ming|Qing|Japan|Korea|Joseon|China|Chinese|Mughal|India|Sultanate of|Inca|Aztec|Mexico|Peru|Brazil|Virginia|Massachusetts|Boston|New York|Carolina|Connecticut|Burma|Siam|Vietnam|Dai Viet|Ethiopia|Kongo|Ashikaga|Edo|Shogun|Safavid|Timurid|Bengal|Maryland|Philippin|Jamaica|Canada|Quebec|Pennsylvania|Florida|Caribbean|Chile|Java|Ceylon|Persia|Taiwan|Hawaii|Australia|Congress|Georgia|Kentucky|Ohio|Texas|California|asteroid|comet)',re.I)
good=re.compile(r'(Battle|Treaty|Peace|King|Queen|Emperor|Pope|war|siege|crown|elected|founded|university|first|publish|earthquake|plague|Parliament|revolt|Tsar|Sultan|Doge|executed|opera|theatre|Academy|Cathedral|premiere)')
for y in range(a,b+1):
    if y in cov: continue
    f=f'/tmp/w/yr/{y}.txt'
    if not os.path.exists(f): print('##',y,'(no page)'); continue
    L=[l.strip() for l in open(f) if l.strip() and not l.startswith('##') and 40<len(l)]
    L=[l for l in L if not bad.search(l[:260])]
    S=sorted(range(len(L)),key=lambda i:(-len(set(good.findall(L[i][:250]))),i))[:n]
    print('##',y)
    for i in sorted(S): print('-',L[i][:230])
