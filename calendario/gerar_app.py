# Gera js/flores.js a partir de calendario/agenda.json (rodar agenda.py antes). Uso: python3 calendario/gerar_app.py
import json,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
A=json.load(open('antigo.json')); G=json.load(open('agenda.json'))
P={p['id']:p for p in G['plantas']}; res=G['res']; dias=A['CAL_CHAVES']
usadas=sorted(set(res.values()),key=lambda k:dias.index(min(d for d in dias if res[d]==k)))
PL={}
for k in usadas:
  p=P[k]; PL[k]={'nome':p['nome'],'cien':p['cien'],'sentido':p['sentido'],'origem':p['origem'],'img':p.get('img','')}
src=open('../js/flores.js').read().split('\n')
def linha(nome,val): return f'const {nome} = '+json.dumps(val,ensure_ascii=False)+';'
out=['// Calendário floral do Paraná e do Brasil: 366 plantas, uma por dia (gerado por calendario/gerar_app.py; ver planilha "Calendário floral").',
'// Floração pelo clima do hemisfério sul; sentidos de Kate Greenaway (1884), Henrietta Dumont (1851), da tradição brasileira ou criados por nós.',
linha('PLANTAS',PL),linha('CAL_DIAS',[res[d] for d in dias])]
for l in src:
  if l.startswith('const ') and not l.startswith(('const PLANTAS','const CAL_DIAS')): out.append(l)
open('../js/flores.js','w').write('\n'.join(out)+'\n')
print(len(PL),'plantas;',sum(1 for v in PL.values() if v['img']),'com imagem')
