import json,re,unicodedata,numpy as np
from scipy.optimize import linear_sum_assignment
exec(open('sentidos.py').read())
A=json.load(open('antigo.json'))
MES={'jan':1,'fev':2,'mar':3,'abr':4,'mai':5,'jun':6,'jul':7,'ago':8,'set':9,'out':10,'nov':11,'dez':12}
def meses(s):
  if s=='ano': return set(range(1,13))
  if not s: return None
  r=set()
  for part in s.split(','):
    a,_,b=part.partition('-'); a=MES[a]; b=MES[b] if b else a
    m=a
    while True:
      r.add(m)
      if m==b: break
      m=m%12+1
  return r
def slug(s):
  s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode()
  return re.sub(r'[^a-z0-9]','',s.lower())
dias=A['CAL_CHAVES']
plantas=[]
# antigas: meses = meses em que aparecem hoje
for k,p in A['PLANTAS'].items():
  ms={int(d[:2]) for d,i in zip(dias,A['CAL_DIAS']) if i==k}
  atuais=[d for d,i in zip(dias,A['CAL_DIAS']) if i==k]
  plantas.append(dict(id=k,velha=True,meses=ms,atuais=atuais,status='antiga',**p))
ids=set(A['PLANTAS'])
for l in open('novas.txt'):
  if l.startswith('#') or not l.strip(): continue
  n,nome,cien,fam,orig,ms,st,fontes,visual,sig,sf=l.rstrip('\n').split('|')
  n=int(n); m=meses(ms)
  if m is None: continue
  i=slug(nome)[:16]
  while i in ids: i+='2'
  ids.add(i)
  s,o=S[n]
  plantas.append(dict(id=i,n=n,velha=False,meses=m,atuais=[],nome=nome,cien=cien,familia=fam,orig=orig,mesestxt=ms,status=st,fontes=fontes,visual=visual,sentido=s,origem=o,img=''))
FIX={'07-26':'camomila','09-21':'araucaria','11-01':'cravodedefunto','11-02':'crisantemo','12-25':'natal'}
BIG=1e6
C=np.full((len(dias),len(plantas)),BIG)
for j,p in enumerate(plantas):
  ms=sorted(p['meses']); L=len(p['meses'])
  for i,d in enumerate(dias):
    mm=int(d[:2]); dd=int(d[3:])
    if mm not in p['meses']: continue
    c=1.0
    if p['velha']: c-=0.6 if d in p['atuais'] else 0.0
    # plantas de janela longa custam mais nos meses ricos (set-jan), para sobrar espaço
    rico=mm in (9,10,11,12,1)
    c+= (L/12)*(0.8 if rico else 0.0)
    # status fraco: leve penalidade (fica de fora quem for mais fraco)
    if p['status']=='?' and p.get('fontes','').startswith('NV'): c+=0.3
    C[i,j]=c
for d,k in FIX.items():
  i=dias.index(d); j=[p['id'] for p in plantas].index(k)
  C[i,:]=BIG; C[:,j]=BIG; C[i,j]=0
r,c=linear_sum_assignment(C)
assert C[r,c].max()<BIG, 'inviável'
res={dias[i]:plantas[j]['id'] for i,j in zip(r,c)}
fora=[p['nome'] for j,p in enumerate(plantas) if j not in set(c)]
print('fora:',fora)
json.dump(dict(res=res,plantas=[{**p,'meses':sorted(p['meses'])} for p in plantas]),open('agenda.json','w'),ensure_ascii=False)
from collections import Counter
print(len(set(res.values())), Counter(plantas[j]['velha'] for j in c))
