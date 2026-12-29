from opencc import OpenCC
_c=OpenCC('t2s').convert;_m={}
def c(s):return ''.join(_m.get(x) or _m.setdefault(x,(_c(x)+x)[0]) for x in s)
H=r'[^\u3400-\u9fff]'
