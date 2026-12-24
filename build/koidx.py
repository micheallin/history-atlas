import glob,os,sys;sys.path.insert(0,'/root/w')
from q import norm
G={'三国史记':'三國史記_','三国遗事':'三國遺事_','高丽史':'高麗史_','惩毖录':'懲毖錄','乱中日记':'亂中日記','训民正音':'訓民正音','朝鲜实录':'朝鮮王朝實錄_','李忠武公全书':'李忠武公'}
for k,p in G.items():
    fs=sorted(glob.glob(f'/root/w/ko/{p}*'))
    open(f'/root/w/norm/{k}.txt','w').write(''.join('\x01'+os.path.basename(f)+'\x02'+norm(open(f).read()) for f in fs));print(k,len(fs))
