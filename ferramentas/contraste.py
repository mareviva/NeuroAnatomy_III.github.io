"""Mede o contraste das cores de css/novo.css (WCAG 2.2 AA: 4,5 para texto, 3 para controlos)."""
import re,os
s=open(os.path.join(os.path.dirname(__file__),'../css/novo.css')).read()
C={}
for k,a,b in re.findall(r'--([\w]+):light-dark\((#\w+),(#\w+)\)',s): C[k]=(a,b)
C['ouro']=('#f0b85a','#f0b85a');C['selTxt']=('#1a1206','#1a1206')
def L(h):
    v=[int(h[i:i+2],16)/255 for i in (1,3,5)];v=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v];return .2126*v[0]+.7152*v[1]+.0722*v[2]
def R(a,b):
    a,b=sorted((L(a),L(b)),reverse=True);return (a+.05)/(b+.05)
P=[(t,f,4.5) for t in ('ink','mut') for f in ('bg','soft','fundo','sel')]+[('azul',f,4.5) for f in ('bg','soft','sel','fundo')]+[('sobre','azul',4.5),('mal','malb',4.5),('mal','bg',4.5),('bom','bg',4.5),('ink','malb',4.5),('selTxt','ouro',4.5),('ctl','bg',3),('ctl','soft',3),('foco','bg',3),('foco','soft',3),('foco','sel',3),('foco','p2',3)]
mau=0
for t,f,m in P:
    r=[R(C[t][i],C[f][i]) for i in (0,1)];ok=min(r)>=m;mau+=not ok
    print(f"{t:7} sobre {f:6} claro {r[0]:5.2f}  escuro {r[1]:5.2f}  mínimo {m}  {'ok' if ok else 'FALHA'}")
print('falhas:',mau)
