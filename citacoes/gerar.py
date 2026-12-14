# Gera js/horas.js a partir de dados.py. Uso: python3 citacoes/gerar.py
import json, os, re
aqui = os.path.dirname(os.path.abspath(__file__))
ns = {}; exec(open(os.path.join(aqui, 'dados.py'), encoding='utf-8').read(), ns)
OBRAS, C = ns['OBRAS'], ns['C']
erros = []
for h, o, t, d, orig in C:
    if not re.fullmatch(r'([01]\d|2[0-3]):[0-5]\d', h): erros.append('hora inválida: ' + h)
    if o not in OBRAS: erros.append('obra desconhecida: ' + o)
    if d not in t: erros.append('destaque fora do texto: %s %s' % (h, d))
if erros: raise SystemExit('\n'.join(erros))
C = sorted(C, key=lambda c: c[0])  # a busca da hora exige ordem crescente
obras = {k: {'autor': v[0], 'obra': v[1], 'ano': v[2]} for k, v in OBRAS.items()}
# Obras escritas em português: texto na grafia da edição; as demais são tradução nossa.
PT = {'bras', 'quincas', 'casmurro', 'esau', 'aires', 'semdata', 'serras', 'meianoite', 'cortico', 'policarpo', 'sintra', 'bernardo', 'luva'}
cit = [{'h': h, 'o': o, 't': t, 'd': d, 'tr': 0 if o in PT else 1} for h, o, t, d, orig in C]
js_path = os.path.join(aqui, '..', 'js', 'horas.js')
antigo = open(js_path, encoding='utf-8').read()
funcao = antigo[antigo.index('// Escolhe a citação da hora'):]
cab = ('// Relógio literário: a hora contada por citações de livros em domínio público.\n'
       '// Livros em português na grafia da edição consultada; os estrangeiros em tradução nossa.\n'
       '// Arquivo gerado por citacoes/gerar.py a partir de citacoes/dados.py: edite lá.\n')
open(js_path, 'w', encoding='utf-8').write(cab + 'const OBRAS_HORA = ' + json.dumps(obras, ensure_ascii=False) + ';\n'
    + 'const CITACOES_HORA = ' + json.dumps(cit, ensure_ascii=False) + ';\n' + funcao)
print(len(cit), 'citações,', len({c["h"] for c in cit}), 'horários,', sum(c['tr'] == 0 for c in cit), 'em português original')
