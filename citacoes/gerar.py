# Gera js/horas.js a partir de dados.py. Uso: python3 citacoes/gerar.py
import json, os, re
aqui = os.path.dirname(os.path.abspath(__file__))
ns = {}; exec(open(os.path.join(aqui, 'dados.py'), encoding='utf-8').read(), ns)
OBRAS, C, R = ns['OBRAS'], ns['C'], ns.get('R', [])
erros = []
for h, o, t, d, orig in C:
    if not re.fullmatch(r'([01]\d|2[0-3]):[0-5]\d', h): erros.append('hora inválida: ' + h)
    if o not in OBRAS: erros.append('obra desconhecida: ' + o)
    if d not in t: erros.append('destaque fora do texto: %s %s' % (h, d))
for h, o, t, d, st in R:
    if o not in OBRAS: erros.append('obra desconhecida: ' + o)
    if d not in t: erros.append('destaque fora do resumo: %s %s' % (h, d))
if erros: raise SystemExit('\n'.join(erros))
obras = {k: {'autor': v[0], 'obra': v[1], 'ano': v[2]} for k, v in OBRAS.items()}
# Obras escritas em português: texto na grafia da edição; as demais são tradução nossa.
PT = {'bras', 'quincas', 'casmurro', 'esau', 'aires', 'semdata', 'serras', 'meianoite', 'cortico', 'policarpo', 'sintra', 'bernardo', 'luva', 'maias', 'amaro', 'ateneu', 'reliquias', 'basilio', 'perdicao', 'barreto', 'semolhos', 'tragedia', 'foz', 'minas', 'cruelamor', 'mulherfatal', 'coracao', 'felicidade', 'lagrimas', 'pasquinadas', 'pescadores', 'presidente', 'diarioexercito', 'homemcelebre', 'asemana', 'genealogicas', 'papeis', 'falencia', 'intrusa', 'helena', 'iaia', 'alienista', 'medalhao', 'benedita', 'gazela', 'guarani', 'cincominutos', 'inocencia', 'histbras', 'isaura', 'capital_federal', 'ramires', 'anjo', 'cronicas_viagem'}
cit = [{'h': h, 'o': o, 't': t, 'd': d, 'tr': 0 if o in PT else 1} for h, o, t, d, orig in C]
# resumos de obras protegidas: r = 1 (o app mostra sem aspas, como resumo)
cit += [{'h': h, 'o': o, 't': t, 'd': d, 'tr': 0, 'r': 1} for h, o, t, d, st in R]
cit.sort(key=lambda c: c['h'])  # a busca da hora exige ordem crescente
js_path = os.path.join(aqui, '..', 'js', 'horas.js')
antigo = open(js_path, encoding='utf-8').read()
funcao = antigo[antigo.index('// Escolhe a citação da hora'):]
cab = ('// Relógio literário: a hora contada por citações de livros em domínio público.\n'
       '// Livros em português na grafia da edição consultada; os estrangeiros em tradução nossa.\n'
       '// Arquivo gerado por citacoes/gerar.py a partir de citacoes/dados.py: edite lá.\n')
open(js_path, 'w', encoding='utf-8').write(cab + 'const OBRAS_HORA = ' + json.dumps(obras, ensure_ascii=False) + ';\n'
    + 'const CITACOES_HORA = ' + json.dumps(cit, ensure_ascii=False) + ';\n' + funcao)
print(len(cit), 'citações (', len(R), 'resumos ),', len({c["h"] for c in cit}), 'horários,', sum(c['tr'] == 0 and not c.get('r') for c in cit), 'em português original')
