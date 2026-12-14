// Telas. Cada função devolve HTML; os eventos ficam em app.js (data-a = ação).
'use strict';

const IC = {
  hoje: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  mes: '<path d="M4 21V9a8 8 0 0 1 16 0v12z"/><path d="M8 14h8M8 17h8"/>',
  acervo: '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
  saude: '<path d="M5 19C5 11 11 5 19 5c0 8-6 14-14 14zM5 19l7-7"/>',
  gabinete: '<path d="M12 10C9 4 4 4 3 7c-1 4 4 5 7 5-3 1-5 4-3 6 2 1 4-2 5-5 1 3 3 6 5 5 2-2 0-5-3-6 3 0 8-1 7-5-1-3-6-3-9 3z"/>'
};
const svgIc = (p, s) => '<svg width="' + (s || 24) + '" height="' + (s || 24) + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
const TAB_DE = { hoje: 'hoje', semana: 'mes', mes: 'mes', livros: 'acervo', filmes: 'acervo', noticias: 'acervo', saude: 'saude', gabinete: 'gabinete', diario: 'hoje', arquivo: 'hoje' };

function nav(rota) {
  const ab = [['hoje', 'Hoje'], ['mes', 'Mês'], ['livros', 'Acervo'], ['saude', 'Saúde'], ['gabinete', 'Gabinete']];
  const atual = TAB_DE[rota];
  return '<nav class="tabs" aria-label="Seções">' + ab.map(([r, n]) => {
    const key = r === 'livros' ? 'acervo' : r;
    return '<a href="#' + r + '"' + (atual === key ? ' aria-current="page"' : '') + '>' + svgIc(IC[key]) + n + '</a>';
  }).join('') + '</nav>';
}
function topo(rotulo) {
  const escuro = S.ajustes.tema === 'escuro';
  return '<div class="topbar"><p class="label">' + rotulo + '</p><div class="row">' +
    '<a class="iconbtn" href="#arquivo" aria-label="Arquivo: backup, exportar e importar">' + svgIc('<path d="M4 7h16v13H4zM3 4h18v3H3zM10 11h4"/>', 22) + '</a>' +
    '<button class="themebtn" data-a="tema" aria-pressed="' + escuro + '" aria-label="Alternar tema: claro (Eros) ou escuro (Tânatos)">' +
    (escuro ? svgIc('<path d="M15 3a9 9 0 1 0 6 13A7.5 7.5 0 0 1 15 3z"/>', 20) + 'Tânatos' : svgIc(IC.hoje, 20) + 'Eros') + '</button></div></div>';
}
function faixaAcervo(at) {
  return '<nav class="strip" aria-label="Acervo">' + [['livros', 'Livros'], ['filmes', 'Filmes e séries'], ['noticias', 'Notícias']].map(([r, n]) =>
    '<a href="#' + r + '"' + (r === at ? ' aria-current="page"' : '') + '>' + n + '</a>').join('') + '</nav>';
}
const opts = (obj, sel) => Object.entries(obj).map(([v, n]) => '<option value="' + v + '"' + (v === sel ? ' selected' : '') + '>' + esc(n) + '</option>').join('');

// ---------- HOJE ----------
function vHoje() {
  const k = todayKey(), ts = tarefasDe(k), d = parse(k);
  const escuro = S.ajustes.tema === 'escuro';
  const flor = florDoDia(k), feitas = ts.filter((t) => feita(t, k)).length;
  const prog = ts.map((t, i) => {
    const on = feita(t, k);
    return escuro
      ? '<svg width="18" height="28" viewBox="0 0 18 28" aria-hidden="true"><rect x="5" y="10" width="8" height="17" rx="1" fill="' + (on ? 'var(--ink)' : 'none') + '" stroke="var(--gold)"/>' + (on ? '<path d="M9 2c3 3 2 6 0 7-2-1-3-4 0-7z" fill="var(--accent)"/>' : '') + '</svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">' + (on ? '<g fill="var(--accent)"><circle cx="12" cy="6" r="4.5"/><circle cx="18" cy="12" r="4.5"/><circle cx="12" cy="18" r="4.5"/><circle cx="6" cy="12" r="4.5"/></g><circle cx="12" cy="12" r="2.6" fill="var(--ink)"/>' : '<circle cx="12" cy="12" r="5" fill="none" stroke="var(--label)" stroke-width="1.4"/>') + '</svg>';
  }).join('');
  const hoje = S.especimes.find((e) => e.data === k);
  const esp = hoje && ESPECIMES.find((e) => e.key === hoje.key);
  const pmeta = progressoMeta(k);
  const grupos = HORAS.map((h) => {
    const lista = ts.filter((t) => (t.hora || 'laudes') === h.key);
    if (!lista.length) return '';
    return '<div class="hour"><span class="fell">' + h.nome + '</span><span class="small muted it">' + h.quando + (RELOGIO[h.key] ? ' · ' + RELOGIO[h.key].nome.toLowerCase() : '') + '</span></div>' + lista.map((t) => {
      const on = feita(t, k);
      return '<div class="task' + (on ? ' done' : '') + '"><button class="check" data-a="marcar" data-id="' + t.id + '" data-d="' + k + '" aria-pressed="' + on + '" aria-label="' + esc((on ? 'Desmarcar: ' : 'Marcar como feita: ') + t.titulo) + '">' + (on ? '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7l3 3 7-7" stroke="#F2EADB" stroke-width="2" fill="none"/></svg>' : '') + '</button>' +
        '<span class="t">' + (t.prioridade ? '<span class="rub" aria-label="prioridade">✠</span>' : '') + esc(t.titulo) + (t.repete && t.repete !== 'nao' ? ' <span class="small muted">· ' + REPETE[t.repete].toLowerCase() + '</span>' : '') + '</span>' +
        '<button class="x" data-a="apagar-tarefa" data-id="' + t.id + '" aria-label="Apagar: ' + esc(t.titulo) + '">×</button></div>';
    }).join('');
  }).join('');
  return topo('Livro de Horas') +
    '<header class="arch"><span class="mk m-acanthus corner" style="left:10px" aria-hidden="true"></span><span class="mk m-acanthus corner" style="right:10px;transform:scaleX(-1)" aria-hidden="true"></span>' +
    moonSvg(k, 46, true) +
    '<p class="label" style="margin-top:6px">' + esc(longDate(k).replace(/^./, (c) => c.toUpperCase())) + '</p>' +
    '<h1 class="goth dayname">Hoje</h1>' +
    '<p class="small muted">' + esc(moonName(moonAge(k))) + ' · ' + moonIllum(moonAge(k)) + '% iluminada</p>' +
    '<div class="progress" role="img" aria-label="' + feitas + ' de ' + ts.length + ' tarefas feitas">' + prog + '</div></header>' +
    '<section class="card" id="hora-citacao" aria-live="off">' + blocoHora() + '</section>' +
    (ehPreguica(k) ? '<p class="card it">Hoje é o seu dia do direito à preguiça. As tarefas que se repetem não aparecem.</p>' : '') +
    '<section class="card" style="flex-direction:row;align-items:center">' + (flor.img ? '<img src="' + flor.img + '" alt="' + esc('Gravura: ' + flor.nome) + '" width="96" height="96" decoding="async" style="object-fit:contain;flex:none">' : '<span class="mk m-daisyband" style="width:64px;height:40px;background:var(--label);flex:none" aria-hidden="true"></span>') +
    '<div class="grow"><p class="label">Flor do dia</p><p class="fed" style="font-size:21px">' + esc(flor.nome) + '</p><p class="small muted it">' + esc(flor.cien) + '</p><p class="it">' + esc(flor.sentido) + '</p><p class="small muted">' + esc(flor.origem) + (flor.nota ? ' · ' + esc(flor.nota) : '') + '</p></div></section>' +
    '<section class="stack"><div class="rule"><h2>Horas do dia</h2></div>' + (grupos || '<p class="it muted">Nenhuma tarefa para hoje. Acrescente abaixo.</p>') +
    '<details class="add card"><summary class="btn ghost block">+ Nova tarefa</summary>' + formTarefa(k) + '</details></section>' +
    '<section class="card"><div class="row between"><h2>Leitura de hoje</h2><a href="#livros" class="small">Acervo</a></div>' +
    '<div class="row between"><span>' + pmeta.feito + ' de ' + pmeta.meta.alvo + ' ' + pmeta.meta.un + '</span><span class="muted">' + pmeta.pct + '%</span></div><div class="bar"><span style="width:' + pmeta.pct + '%"></span></div></section>' +
    '<section class="card" style="flex-direction:row;align-items:center;gap:14px">' +
    (esp ? '<span class="mk m-' + esp.key + '" style="width:64px;height:64px;flex:none;background:var(--gold)" aria-hidden="true"></span><div class="grow"><p class="label">Espécime de hoje</p><p class="fed" style="font-size:20px">' + esp.nome + '</p><a href="#gabinete" class="small">Ver o gabinete</a></div>'
      : '<span class="mk m-skull" style="width:56px;height:56px;flex:none;background:var(--track)" aria-hidden="true"></span><div class="grow"><p class="label">Gabinete</p><p>Feche as prioridades (✠) do dia para revelar um espécime.</p></div>') + '</section>' +
    '<a class="btn" href="#diario">Abrir o diário</a>' + nav('hoje');
}
function formTarefa(k, comDia) {
  return '<form data-f="tarefa" class="stack" style="margin-top:12px">' +
    '<label class="f">Tarefa<input type="text" name="titulo" required placeholder="O que fazer" autocomplete="off"></label>' +
    (comDia ? '<label class="f">Dia<select name="data">' + comDia + '</select></label>' : '<input type="hidden" name="data" value="' + k + '">') +
    '<div class="grid2"><label class="f">Hora<select name="hora">' + HORAS.map((h) => '<option value="' + h.key + '">' + h.nome + ' · ' + h.quando + '</option>').join('') + '</select></label>' +
    '<label class="f">Repete<select name="repete">' + opts(REPETE, 'nao') + '</select></label></div>' +
    '<div class="grid2"><label class="f">Horas de trabalho<input type="text" name="horas" inputmode="decimal" placeholder="opcional" autocomplete="off"></label>' +
    '<label class="row" style="align-self:end;min-height:44px"><input type="checkbox" name="prioridade" style="width:22px;height:22px"> <span>Prioridade ✠</span></label></div>' +
    '<button class="btn" type="submit">Acrescentar</button></form>';
}

// ---------- SEMANA ----------
function vSemana(seg) {
  const w = isoWeek(seg), dom = addDays(seg, 6), wid = weekId(seg);
  const pr = S.prioridadesSemana[wid] || ['', '', ''];
  const lazy = S.preguica[wid];
  let horas = 0;
  const cols = [];
  for (let i = 0; i < 7; i++) {
    const k = addDays(seg, i), ts = tarefasDe(k), wd = weekday(k);
    ts.forEach((t) => { if (t.horas) horas += Number(t.horas); });
    const hoje = k === todayKey();
    cols.push('<div class="col"><div class="row between"><span class="fell" style="font-size:15px;color:' + (hoje ? 'var(--accent)' : 'var(--label)') + '">' + DIAS_CURTOS[wd] + ', ' + parse(k).getDate() + (hoje ? ' · hoje' : '') + '</span>' + moonSvg(k, 16, true) + '</div>' +
      (lazy === wd ? '<p class="small it accent">Dia do direito à preguiça.</p>' : '') +
      ts.map((t) => '<button class="mini" data-a="marcar" data-id="' + t.id + '" data-d="' + k + '" aria-pressed="' + feita(t, k) + '"><span class="b" aria-hidden="true"></span><span>' + (t.prioridade ? '<span class="accent">✠ </span>' : '') + esc(t.titulo) + '</span></button>').join('') +
      (!ts.length && lazy !== wd ? '<p class="small muted it">Livre.</p>' : '') + '</div>');
  }
  const acordada = 7 * 16, pct = Math.min(100, Math.round(horas / acordada * 100));
  const diasSel = Array.from({ length: 7 }, (_, i) => { const k = addDays(seg, i); return '<option value="' + k + '"' + (k === todayKey() ? ' selected' : '') + '>' + DIAS_CURTOS[weekday(k)] + ', ' + parse(k).getDate() + '</option>'; }).join('');
  return topo('Semana') +
    '<header class="mast"><div class="top"><span>Ano I · Nº ' + w.week + '</span><span>' + esc(S.ajustes.lugar) + '</span><span>' + w.year + '</span></div>' +
    '<h1 class="fell" style="font-size:38px;line-height:1">Gazeta da Semana</h1>' +
    '<p class="it muted">' + parse(seg).getDate() + ' de ' + MESES[parse(seg).getMonth()] + ' a ' + parse(dom).getDate() + ' de ' + MESES[parse(dom).getMonth()] + '</p>' +
    '<div class="row" style="width:100%;justify-content:space-between"><button class="btn ghost small" data-a="semana" data-d="' + addDays(seg, -7) + '">‹ Anterior</button><button class="btn ghost small" data-a="semana" data-d="' + mondayOf(todayKey()) + '">Esta</button><button class="btn ghost small" data-a="semana" data-d="' + addDays(seg, 7) + '">Próxima ›</button></div></header>' +
    '<section class="stack" style="padding-bottom:14px;border-bottom:1px solid var(--ink)"><span class="label accent">Manchete e prioridades da semana</span>' +
    '<input class="typed" style="font-family:Federo,Georgia,serif;font-size:26px" data-campo="prio" data-w="' + wid + '" data-i="0" value="' + esc(pr[0]) + '" placeholder="A prioridade número um" aria-label="Prioridade 1 da semana">' +
    '<input class="typed" data-campo="prio" data-w="' + wid + '" data-i="1" value="' + esc(pr[1]) + '" placeholder="II." aria-label="Prioridade 2 da semana">' +
    '<input class="typed" data-campo="prio" data-w="' + wid + '" data-i="2" value="' + esc(pr[2]) + '" placeholder="III." aria-label="Prioridade 3 da semana"></section>' +
    '<section class="cols" aria-label="Dias da semana">' + cols.join('') + '</section>' +
    '<details class="add card"><summary class="btn ghost block">+ Tarefa na semana</summary>' + formTarefa(seg, diasSel) + '</details>' +
    '<section class="card"><h2>A jornada</h2><p class="it muted small">Horas de trabalho previstas nas tarefas, contra 16 horas acordada por dia.</p>' +
    '<div class="bar" style="height:14px" role="img" aria-label="' + horas + ' horas de trabalho, ' + (acordada - horas) + ' livres"><span style="width:' + pct + '%"></span></div>' +
    '<div class="row between"><span>Trabalho: ' + horas + ' h</span><span>Tempo livre: ' + (acordada - horas) + ' h</span></div>' +
    '<span class="label">Dia do direito à preguiça</span><div class="seg" role="radiogroup" style="grid-template-columns:repeat(7,minmax(0,1fr))">' +
    [1, 2, 3, 4, 5, 6, 0].map((wd) => '<button role="radio" aria-checked="' + (lazy === wd) + '" data-a="preguica" data-w="' + wid + '" data-wd="' + wd + '" aria-label="' + DIAS[wd] + '">' + DIAS_CURTOS[wd] + '</button>').join('') + '</div>' +
    '<p class="small muted">Nomes de <em>O capital</em> (Marx, 1867), cap. “A jornada de trabalho”, e de <em>O direito à preguiça</em> (Lafargue, 1880). No dia escolhido as tarefas que se repetem somem, e ele não conta contra a sequência.</p></section>' +
    '<section class="grid2" style="border-top:1px solid var(--ink);border-bottom:3px double var(--ink);padding:12px 0"><div><p class="label">Folhetim</p><p>' + (livroAtual() ? esc(livroAtual().titulo) : 'Nenhum livro em leitura') + '</p><p class="small muted">' + diasLidosSemana(seg) + ' de 7 dias com leitura' + (coroa(seg) ? ' · coroa ganha' : '') + '</p></div>' +
    '<div><p class="label">Céu da semana</p><p>' + ceuDaSemana(seg) + '</p></div></section>' +
    '<a class="btn ghost" href="#diario">Edição de domingo: revisão e carta</a>' +
    '<button class="btn" data-a="ics" data-d="' + seg + '">Levar a semana para o calendário (.ics)</button>' + nav('semana');
}
function ceuDaSemana(seg) {
  const ini = parse(seg); ini.setHours(0, 0, 0, 0);
  const ev = fasesEntre(ini.getTime(), ini.getTime() + 7 * 864e5).map((f) => { const d = new Date(f.t); return NOMES_FASE[f.q] + ' em ' + DIAS_CURTOS[d.getDay()].toLowerCase() + ', ' + d.getDate() + ', às ' + d.getHours() + 'h' + pad(d.getMinutes()); });
  return ev.length ? ev.join('; ') + '.' : moonName(moonAge(seg)) + ' toda a semana.';
}


// ---------- RELÓGIO LITERÁRIO ----------
function blocoHora() {
  const d = new Date(), c = citacaoAgora(d, citacoesComTrechos());
  const i = c.d ? c.t.indexOf(c.d) : -1;
  const txt = i < 0 ? esc(c.t) : esc(c.t.slice(0, i)) + '<strong class="accent">' + esc(c.d) + '</strong>' + esc(c.t.slice(i + c.d.length));
  return '<p class="label row between"><span>Que horas são</span><span class="fed" style="font-size:15px;letter-spacing:0">' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + '</span></p>' +
    (c.r && !c.proprio ? '<p style="margin:0;font-size:18px;line-height:1.4">' + txt + '</p>'
         : '<blockquote class="it" style="margin:0;font-size:18px;line-height:1.4">“' + txt + '”</blockquote>') +
    (c.proprio && c.orig ? '<p class="small it muted" style="margin:0">' + esc(c.orig) + '</p>' : '') +
    '<p class="small muted">' + esc(c.autor + ', ' + c.obra + ' (' + c.ano + ')') + (c.proprio ? ' · trecho importado por você' + (c.r ? ', obra protegida' : '') : c.r ? ' · resumo nosso, obra protegida' : c.tr ? ' · tradução nossa' : '') + '</p>';
}
// ---------- MÊS ----------
function vMes(ano, mes, sel) {
  const n = new Date(ano, mes + 1, 0).getDate(), first = new Date(ano, mes, 1).getDay();
  const cheias = fullMoonDays(ano, mes), hoje = todayKey(), planta = plantaDoMes(mes), cri = criaturaDoMes(mes);
  const kd = (d) => ano + '-' + pad(mes + 1) + '-' + pad(d);
  let cells = '';
  for (let i = 0; i < first; i++) cells += '<span></span>';
  let completos = 0, registrados = 0, lidos = 0;
  for (let d = 1; d <= n; d++) {
    const k = kd(d), comp = diaCompleto(k), ch = cheias.includes(d);
    if (comp) completos++; if (tarefasDe(k).length || leuEm(k)) registrados++; if (leuEm(k)) lidos++;
    cells += '<button class="' + (k === sel ? 'sel' : '') + (k === hoje ? ' today' : '') + '" data-a="dia" data-d="' + k + '" aria-label="' + esc(d + ' de ' + MESES[mes] + ', ' + moonName(moonAge(k)) + (comp ? ', dia completo' : '') + (k === hoje ? ', hoje' : '')) + '">' +
      '<span class="n">' + d + '</span>' + moonSvg(k, 18) + '<span class="dot" style="background:' + (ch ? 'var(--accent)' : comp ? 'var(--label)' : 'transparent') + '"></span></button>';
  }
  const ts = tarefasDe(sel), a = moonAge(sel), lido = lidoEm(sel);
  const especimesMes = S.especimes.filter((e) => e.data.startsWith(ano + '-' + pad(mes + 1))).length;
  let coroas = 0; for (let s = mondayOf(kd(1)); s <= kd(n); s = addDays(s, 7)) if (addDays(s, 6) <= hoje && coroa(s)) coroas++;
  const prevM = mes === 0 ? [ano - 1, 11] : [ano, mes - 1], nextM = mes === 11 ? [ano + 1, 0] : [ano, mes + 1];
  return topo('Lâmina do mês') +
    '<header class="card" style="position:relative;align-items:center;text-align:center;border:1.5px solid var(--gold);overflow:hidden">' +
    '<span class="mk m-acanthus" style="position:absolute;left:6px;top:8px;width:46px;height:62px;background:var(--gold)" aria-hidden="true"></span><span class="mk m-acanthus" style="position:absolute;right:6px;top:8px;width:46px;height:62px;background:var(--gold);transform:scaleX(-1)" aria-hidden="true"></span>' +
    '<span class="mk m-' + cri + '" style="width:84px;height:84px;background:var(--gold)" role="img" aria-label="Criatura do mês: ' + CRIATURA_NOME[cri] + '"></span>' +
    '<h1 class="goth" style="font-size:54px;line-height:1">' + MESES[mes].replace(/^./, (c) => c.toUpperCase()) + '</h1>' +
    '<p class="label">' + ano + ' · Criatura: ' + CRIATURA_NOME[cri] + ' · Planta: ' + planta.nome.toLowerCase() + ', “' + planta.sentido.replace('.', '').toLowerCase() + '”</p>' +
    '<div class="row"><button class="btn ghost small" data-a="mes" data-y="' + prevM[0] + '" data-m="' + prevM[1] + '">‹</button><a class="btn small" href="#semana">Gazeta da Semana</a><button class="btn ghost small" data-a="mes" data-y="' + nextM[0] + '" data-m="' + nextM[1] + '">›</button></div></header>' +
    '<section class="stack" style="gap:6px"><div class="cal">' + ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((x) => '<span class="wd">' + x + '</span>').join('') + '</div><div class="cal">' + cells + '</div>' +
    '<div class="row wrap small muted"><span class="row" style="gap:6px"><span class="dot" style="background:var(--label)"></span>dia completo</span><span class="row" style="gap:6px"><span class="dot" style="background:var(--accent)"></span>lua cheia: revisão</span></div></section>' +
    '<section class="card"><div class="row">' + moonSvg(sel, 60, true) + '<div class="grow"><p class="fed" style="font-size:21px">' + esc(longDate(sel)) + '</p><p class="it">' + moonName(a) + ' · ' + moonIllum(a) + '% iluminada</p><p class="small muted">Como se vê do hemisfério sul.</p></div></div>' +
    (ts.length ? ts.map((t) => '<button class="mini" data-a="marcar" data-id="' + t.id + '" data-d="' + sel + '" aria-pressed="' + feita(t, sel) + '"><span class="b" aria-hidden="true"></span><span>' + esc(t.titulo) + '</span></button>').join('') : '<p class="small muted it">Sem tarefas neste dia.</p>') +
    (lido.p || lido.m ? '<p class="small">Leitura: ' + lido.p + ' páginas, ' + lido.m + ' minutos.</p>' : '') + '</section>' +
    '<section class="paper"><div class="row between"><h2>Dossiê de ' + MESES[mes] + '</h2><span class="type small accent">CASO Nº ' + (mes + 1) + '</span></div>' +
    '<p class="it muted small">Como os papéis do Dr. Hesselius em <em>Carmilla</em>.</p>' +
    '<div class="grid2 type small"><span>Dias registrados: ' + registrados + '</span><span>Dias completos: ' + completos + '</span><span>Dias de leitura: ' + lidos + '</span><span>Espécimes: ' + especimesMes + '</span><span>Coroas: ' + coroas + '</span></div></section>' + nav('mes');
}

// ---------- LIVROS ----------
function vLivros() {
  const k = todayKey(), pm = progressoMeta(k), atual = livroAtual(), lidos = S.livros.filter((l) => l.status === 'lido').sort((a, b) => (b.terminado || '') < (a.terminado || '') ? -1 : 1);
  const seg = mondayOf(k), mes = k.slice(0, 7);
  let pagSem = 0; for (let i = 0; i < 7; i++) pagSem += lidoEm(addDays(seg, i)).p;
  const livrosMes = lidos.filter((l) => (l.terminado || '').startsWith(mes)).length;
  const d = parse(k), n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), first = new Date(d.getFullYear(), d.getMonth(), 1).getDay();
  let heat = ''; for (let i = 0; i < first; i++) heat += '<span style="border:0"></span>';
  for (let i = 1; i <= n; i++) { const kk = mes + '-' + pad(i), x = lidoEm(kk), bateu = progressoMeta(kk).pct >= 100; heat += '<span title="' + i + '" style="background:' + (bateu ? 'var(--accent)' : (x.p || x.m) ? 'var(--label)' : kk <= k ? 'var(--track)' : 'transparent') + '"></span>'; }
  const quero = S.livros.filter((l) => l.status === 'quero');
  return topo('Acervo') + faixaAcervo('livros') +
    '<header class="stack" style="gap:4px"><h1 class="fed" style="font-size:40px;line-height:1">Livros</h1><p class="it muted">Cada livro terminado ganha um ex libris com a data.</p></header>' +
    '<section class="card"><h2>Meta de hoje</h2><div class="seg" role="radiogroup" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
    Object.entries(METAS).map(([key, m]) => '<button role="radio" aria-checked="' + (S.ajustes.metaLeitura === key) + '" data-a="meta" data-v="' + key + '">' + m.rot + '</button>').join('') + '</div>' +
    '<div class="row between"><span>' + pm.feito + ' de ' + pm.meta.alvo + ' ' + pm.meta.un + '</span><span class="muted">' + pm.pct + '%</span></div><div class="bar"><span style="width:' + pm.pct + '%"></span></div>' +
    '<form data-f="leitura" class="grid2"><label class="f">Páginas lidas<input type="number" name="paginas" min="0" inputmode="numeric"></label><label class="f">Minutos<input type="number" name="minutos" min="0" inputmode="numeric"></label><button class="btn" type="submit" style="grid-column:1/-1">Anotar leitura de hoje</button></form>' +
    '<div class="row"><button class="btn ghost grow" data-a="cronometro">' + (window.__cron ? 'Parar sessão (' + Math.floor((Date.now() - window.__cron) / 60000) + ' min)' : 'Iniciar sessão') + '</button></div></section>' +
    (atual ? '<section class="row" style="padding:14px 16px;border:1px dashed var(--gold);border-radius:14px"><div style="flex:none;width:52px;height:76px;border-radius:3px;background:var(--seal);display:flex;align-items:center;justify-content:center"><span class="mk m-rosette" style="width:30px;height:30px;background:#EAE0CC" aria-hidden="true"></span></div>' +
      '<div class="grow"><p class="label">Lendo agora</p><p class="fed" style="font-size:21px">' + esc(atual.titulo) + '</p><p class="small muted">' + (atual.paginas ? 'Página ' + (atual.pagina || 0) + ' de ' + atual.paginas : esc(atual.autor || '')) + '</p></div>' +
      '<button class="btn small" data-a="terminei" data-id="' + atual.id + '">Terminei</button></section>' : '') +
    '<section class="stack"><div class="rule"><h2>Estante de ' + d.getFullYear() + '</h2></div><div class="shelf">' +
    lidos.map((l) => '<div class="exl"><span class="fell small accent" style="letter-spacing:.12em">EX LIBRIS</span><span class="mk m-' + (l.marca || 'rosette') + '" style="width:56px;height:56px" aria-hidden="true"></span><span class="fed" style="font-size:20px;line-height:1.1">' + esc(l.titulo) + '</span><span class="small it muted">' + esc([l.autor, l.ano].filter(Boolean).join(', ')) + '</span><span class="stamp">LIDO · ' + esc((l.terminado || '').slice(0, 4) || '—') + '</span></div>').join('') +
    '<div class="exl" style="border-style:dashed;justify-content:center;min-height:220px"><span class="it muted">O próximo ex libris</span></div></div></section>' +
    '<section class="card"><h2>Dias de leitura em ' + MESES[d.getMonth()] + '</h2><div class="heat">' + heat + '</div>' +
    '<div class="grid2"><span>Semana: ' + pagSem + ' páginas</span><span>Mês: ' + livrosMes + ' livros</span></div><p class="small muted">Um dia sem leitura é só um quadrado claro: nada zera.</p></section>' +
    '<details class="add card"><summary class="btn ghost block">+ Livro</summary><form data-f="livro" class="stack" style="margin-top:12px">' +
    '<label class="f">Título<input type="text" name="titulo" required></label><div class="grid2"><label class="f">Autor<input type="text" name="autor"></label><label class="f">Ano<input type="number" name="ano" inputmode="numeric"></label></div>' +
    '<div class="grid2"><label class="f">Páginas<input type="number" name="paginas" inputmode="numeric"></label><label class="f">Situação<select name="status"><option value="lendo">Lendo</option><option value="quero">Quero ler</option><option value="lido">Lido</option></select></label></div>' +
    '<label class="f">Marca do ex libris<select name="marca">' + ESPECIMES.map((e) => '<option value="' + e.key + '">' + e.nome + '</option>').join('') + '</select></label>' +
    '<button class="btn" type="submit">Guardar livro</button></form></details>' +
    (quero.length ? '<section class="card"><h2>Quero ler</h2>' + quero.map((l) => '<div class="row between" style="border-bottom:1px solid var(--row);padding:6px 0"><span>' + esc(l.titulo) + ' <span class="small muted">' + esc(l.autor || '') + '</span></span><button class="btn ghost small" data-a="comecar" data-id="' + l.id + '">Começar</button></div>').join('') + '</section>' : '') + nav('livros');
}

// ---------- FILMES ----------
function vFilmes(filtro) {
  const f = filtro || 'tudo';
  const ok = (x) => f === 'tudo' || (f === 'quero' ? x.status === 'quero' : x.tipo === f);
  const lista = S.filmes.filter(ok).slice().sort((a, b) => (b.num || 0) - (a.num || 0));
  const vendo = S.filmes.find((x) => x.tipo === 'serie' && x.status === 'vendo');
  const livro = (id) => S.livros.find((l) => l.id === id);
  const ST = { visto: 'Visto', vendo: 'Vendo', quero: 'Quero ver' };
  return topo('Acervo') + faixaAcervo('filmes') +
    '<header class="card" style="align-items:center;text-align:center;border:1.5px solid var(--gold);border-radius:6px"><p class="label accent">Sessões de ' + todayKey().slice(0, 4) + '</p><h1 class="fed" style="font-size:40px;line-height:1">Cinematógrafo</h1><p class="it muted">Cada filme visto vira um ingresso numerado.</p></header>' +
    (vendo ? '<section class="row" style="padding:14px 16px;border:1px dashed var(--gold);border-radius:12px"><div class="grow"><p class="label">Vendo agora</p><p class="fed" style="font-size:20px">' + esc(vendo.titulo) + '</p><p class="muted">Temporada ' + (vendo.temporada || 1) + ' · episódio ' + (vendo.episodio || 1) + '</p></div><button class="btn" data-a="ep" data-id="' + vendo.id + '" aria-label="Mais um episódio">+1</button></section>' : '') +
    '<div class="seg" role="tablist" style="grid-template-columns:repeat(4,minmax(0,1fr))">' + [['tudo', 'Tudo'], ['filme', 'Filmes'], ['serie', 'Séries'], ['quero', 'Quero ver']].map(([k, n]) => '<button role="tab" aria-selected="' + (k === f) + '" data-a="filtro-filme" data-v="' + k + '">' + n + '</button>').join('') + '</div>' +
    '<section class="stack">' + (lista.length ? lista.map((x) => {
      const lv = livro(x.livro);
      const cor = x.status === 'visto' ? 'var(--seal)' : x.status === 'vendo' ? 'var(--btn)' : 'var(--track)';
      return '<article class="ticket"><div class="stub" style="background:' + cor + ';' + (x.status === 'quero' ? 'color:var(--ink)' : '') + '"><span class="type small">Nº</span><span class="type" style="font-size:18px">' + (x.num ? pad(x.num).padStart(3, '0') : '—') + '</span><span class="fell" style="font-size:11px;text-align:center">' + ST[x.status] + '</span></div>' +
        '<div class="body"><span class="fed" style="font-size:21px;line-height:1.1">' + esc(x.titulo) + '</span><span class="it muted">' + esc([x.ano, x.direcao].filter(Boolean).join(' · ')) + (x.tipo === 'serie' ? ' · T' + (x.temporada || 1) + ' E' + (x.episodio || 1) : '') + '</span>' +
        (lv ? '<span class="tag" style="align-self:flex-start">Da estante: ' + esc(lv.titulo) + '</span>' : '') + (x.nota ? '<span>' + esc(x.nota) + '</span>' : '') +
        (x.estrelas ? '<span role="img" aria-label="Nota ' + x.estrelas + ' de 5" class="row" style="gap:3px">' + [1, 2, 3, 4, 5].map((i) => '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="' + (i <= x.estrelas ? 'var(--gold)' : 'none') + '" stroke="var(--gold)"/></svg>').join('') + '</span>' : '') +
        '<div class="row wrap" style="padding-top:4px">' + (x.status !== 'visto' ? '<button class="btn ghost small" data-a="visto" data-id="' + x.id + '">Marcar visto</button>' : '') + '<button class="btn ghost small" data-a="apagar-filme" data-id="' + x.id + '">Apagar</button></div></div></article>';
    }).join('') : '<p class="it muted">Nada aqui ainda.</p>') + '</section>' +
    '<details class="add card"><summary class="btn ghost block">+ Nova sessão</summary><form data-f="filme" class="stack" style="margin-top:12px">' +
    '<label class="f">Título<input type="text" name="titulo" required></label>' +
    '<div class="grid2"><label class="f">Tipo<select name="tipo"><option value="filme">Filme</option><option value="serie">Série</option></select></label><label class="f">Situação<select name="status"><option value="visto">Visto</option><option value="vendo">Vendo</option><option value="quero">Quero ver</option></select></label></div>' +
    '<div class="grid2"><label class="f">Ano<input type="number" name="ano" inputmode="numeric"></label><label class="f">Direção<input type="text" name="direcao"></label></div>' +
    '<div class="grid2"><label class="f">Temporada<input type="number" name="temporada" inputmode="numeric"></label><label class="f">Episódio<input type="number" name="episodio" inputmode="numeric"></label></div>' +
    '<div class="grid2"><label class="f">Nota (1 a 5)<input type="number" name="estrelas" min="1" max="5" inputmode="numeric"></label><label class="f">Onde vi<input type="text" name="onde"></label></div>' +
    '<label class="f">Livro da estante<select name="livro"><option value="">Nenhum</option>' + S.livros.map((l) => '<option value="' + l.id + '">' + esc(l.titulo) + '</option>').join('') + '</select></label>' +
    '<label class="f">Uma frase<input type="text" name="nota"></label><button class="btn" type="submit">Guardar</button></form></details>' +
    '<p class="small muted">Visto em ' + todayKey().slice(0, 4) + ': ' + S.filmes.filter((x) => x.status === 'visto' && (x.vistoEm || '').startsWith(todayKey().slice(0, 4))).length + ' · Na lista: ' + S.filmes.filter((x) => x.status === 'quero').length + '</p>' + nav('filmes');
}

// ---------- NOTÍCIAS ----------
function vNoticias() {
  const lista = S.recortes.slice().sort((a, b) => b.data < a.data ? -1 : 1);
  return topo('Acervo') + faixaAcervo('noticias') +
    '<header class="stack" style="gap:6px"><div class="row"><span class="mk m-scissors" style="width:44px;height:44px;background:var(--gold);flex:none" aria-hidden="true"></span><h1 class="fed" style="font-size:34px;line-height:1">Telégrafo e recortes</h1></div>' +
    '<blockquote style="margin:4px 0 0;padding-left:12px;border-left:2px solid var(--accent)"><p class="it">“Tudo que é sólido desmancha no ar.”</p><p class="fell small muted">Marx e Engels, <em>Manifesto Comunista</em>, 1848</p></blockquote></header>' +
    '<form data-f="recorte" class="card"><h2>Recortar uma notícia</h2>' +
    '<label class="f">Link da matéria<input type="url" name="url" inputmode="url" placeholder="https://"></label>' +
    '<button class="btn ghost small" type="button" data-a="colar">Colar link copiado</button>' +
    '<label class="f">Título<input type="text" name="titulo" required></label>' +
    '<div class="grid2"><label class="f">Fonte<input type="text" name="fonte" list="fontes"></label><label class="f">Etiquetas<input type="text" name="tags" placeholder="pauta, cultura"></label></div>' +
    '<datalist id="fontes"><option value="Agência Brasil"><option value="Folha"><option value="O Paraná"><option value="Brasil de Fato"></datalist>' +
    '<label class="f">Por que guardei<input class="typed" type="text" name="porque"></label><button class="btn" type="submit">Guardar recorte</button>' +
    '<p class="small muted">Copie o link no site ou no app do jornal e cole aqui. As manchetes automáticas entram na próxima fase.</p></form>' +
    '<section class="stack"><div class="rule"><h2>Recortes guardados</h2><span class="type small muted">' + lista.length + '</span></div>' +
    (lista.length ? lista.map((c) => '<article class="clip"><span class="type small accent">' + esc(c.fonte || 'Sem fonte') + ' · ' + shortDate(c.data) + '</span><span class="fed" style="font-size:20px;line-height:1.15">' + esc(c.titulo) + '</span>' +
      (c.tags && c.tags.length ? '<div class="row wrap" style="gap:6px">' + c.tags.map((t) => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' : '') +
      (c.porque ? '<p class="type small">' + esc(c.porque) + '</p>' : '') +
      '<div class="row wrap" style="gap:8px">' + (c.url ? '<a class="btn ghost small" href="' + esc(c.url) + '" target="_blank" rel="noopener">Abrir</a><button class="btn ghost small" data-a="arquivar" data-id="' + c.id + '">' + (c.arquivo ? 'Cópia pedida' : 'Guardar cópia arquivada') + '</button>' : '') +
      '<button class="btn ghost small" data-a="ao-diario" data-id="' + c.id + '">Levar ao diário</button><button class="btn ghost small" data-a="md" data-id="' + c.id + '">Nota para o Obsidian</button><button class="btn ghost small" data-a="apagar-recorte" data-id="' + c.id + '">Apagar</button></div></article>').join('') : '<p class="it muted">Nenhum recorte ainda.</p>') + '</section>' + nav('noticias');
}

// ---------- SAÚDE ----------
function vSaude(diaMenu) {
  const k = todayKey(), aj = S.ajustes, ps = pesosOrd(), ult = ps[ps.length - 1], tr = tendencia(k), trAnt = tendencia(addDays(k, -7));
  const seta = tr != null && trAnt != null ? (tr < trAnt - 0.05 ? 'descendo' : tr > trAnt + 0.05 ? 'subindo' : 'estável') : '';
  const pts = ps.slice(-30);
  let graf = '<p class="small muted it">O gráfico aparece com dois registros ou mais.</p>';
  if (pts.length > 1) {
    const vals = pts.map((p) => p.kg), mn = Math.min(...vals) - 0.5, mx = Math.max(...vals) + 0.5, W = 340, H = 120;
    const x = (i) => 8 + i * (W - 16) / (pts.length - 1), y = (v) => H - 10 - (v - mn) / (mx - mn) * (H - 20);
    const trs = pts.map((p) => tendencia(p.data));
    graf = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Peso dos últimos ' + pts.length + ' registros, tendência ' + seta + '">' +
      (aj.ocultarPeso ? '' : pts.map((p, i) => '<circle cx="' + x(i) + '" cy="' + y(p.kg) + '" r="2.5" fill="var(--muted)"/>').join('')) +
      '<polyline fill="none" stroke="var(--label)" stroke-width="2.5" points="' + trs.map((v, i) => x(i) + ',' + y(v)).join(' ') + '"/></svg>';
  }
  const wd = diaMenu == null ? weekday(k) : diaMenu, SLOTS = ['Café', 'Almoço', 'Lanche', 'Jantar'];
  const menu = S.cardapio[wd] || {}, ref = S.refeicoes[k] || {}, menuHoje = S.cardapio[weekday(k)] || {};
  const ms = S.medidas.slice().sort((a, b) => b.data < a.data ? -1 : 1);
  return topo('Saúde') +
    '<header class="card row" style="flex-direction:row;align-items:center"><img src="img/azalea.webp" alt="" width="70" height="70" style="object-fit:contain;flex:none"><div class="grow"><h1 class="fed" style="font-size:34px;line-height:1">Saúde</h1><p class="it muted">Azaleia: “temperança”. Aqui não há pontos nem recompensas.</p></div></header>' +
    '<section class="card"><div class="row between"><h2>Peso</h2>' + (tr != null ? '<span class="small muted">tendência ' + seta + '</span>' : '') + '</div>' +
    (ult && !aj.ocultarPeso ? '<p><span class="fed" style="font-size:30px">' + ult.kg.toFixed(1).replace('.', ',') + ' kg</span> <span class="small muted">em ' + shortDate(ult.data) + (tr != null ? ' · média de 7 dias ' + tr.toFixed(1).replace('.', ',') : '') + '</span></p>' : '') +
    graf +
    (aj.pausarPeso ? '<p class="it muted">Registro de peso pausado.</p>' : '<form data-f="peso" class="row"><label class="f grow">Peso de hoje (kg)<input type="text" name="kg" inputmode="decimal" required autocomplete="off" placeholder="ex.: 68,4"></label><button class="btn" type="submit" style="align-self:end">Anotar</button></form>') +
    '<div class="row wrap"><button class="chip" data-a="ocultar-peso" aria-pressed="' + aj.ocultarPeso + '">Ocultar números</button><button class="chip" data-a="pausar-peso" aria-pressed="' + aj.pausarPeso + '">Pausar registro</button></div></section>' +
    '<section class="card"><h2>Medidas</h2><form data-f="medida" class="stack"><div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))"><label class="f">Cintura<input type="text" name="cintura" inputmode="decimal" autocomplete="off"></label><label class="f">Quadril<input type="text" name="quadril" inputmode="decimal" autocomplete="off"></label><label class="f">Braço<input type="text" name="braco" inputmode="decimal" autocomplete="off"></label></div><button class="btn ghost" type="submit">Anotar medidas (cm)</button></form>' +
    (ms.length && !aj.ocultarPeso ? ms.slice(0, 4).map((m) => '<div class="row between small" style="border-bottom:1px solid var(--row);padding:4px 0"><span>' + shortDate(m.data) + '</span><span>' + ['cintura', 'quadril', 'braco'].map((c) => m[c] ? m[c] + ' cm' : '—').join(' · ') + '</span></div>').join('') : '') + '</section>' +
    '<section class="card"><h2>Cardápio da semana</h2><div class="seg" role="tablist" style="grid-template-columns:repeat(7,minmax(0,1fr))">' + [1, 2, 3, 4, 5, 6, 0].map((d) => '<button role="tab" aria-selected="' + (d === wd) + '" data-a="dia-menu" data-v="' + d + '" aria-label="' + DIAS[d] + '">' + DIAS_CURTOS[d] + '</button>').join('') + '</div>' +
    SLOTS.map((s) => '<label class="f">' + s + '<input type="text" data-campo="menu" data-wd="' + wd + '" data-slot="' + s + '" value="' + esc(menu[s] || '') + '"></label>').join('') + '</section>' +
    '<section class="card"><h2>O que comi hoje</h2>' + SLOTS.map((s) => '<label class="f">' + s + (menuHoje[s] ? ' <span class="muted it" style="font-family:inherit">· previsto: ' + esc(menuHoje[s]) + '</span>' : '') + '<input type="text" data-campo="refeicao" data-d="' + k + '" data-slot="' + s + '" value="' + esc(ref[s] || '') + '"></label>').join('') + '</section>' + nav('saude');
}

// ---------- GABINETE ----------
function vGabinete(selKey) {
  const tem = {}; S.especimes.forEach((e) => { tem[e.key] = (tem[e.key] || 0) + 1; });
  const sel = ESPECIMES.find((e) => e.key === selKey && tem[e.key]) || ESPECIMES.find((e) => tem[e.key]);
  const seq = sequencia(), seg = mondayOf(todayKey());
  let coroas = []; for (let s = mondayOf(todayKey().slice(0, 8) + '01'); s <= todayKey(); s = addDays(s, 7)) if (addDays(s, 6) >= S.criadoEm) coroas.push({ s, ok: addDays(s, 6) <= todayKey() ? coroa(s) : null });
  const ontem = addDays(todayKey(), -1);
  return topo('Gabinete') +
    '<header class="card" style="align-items:center;text-align:center"><span class="mk m-banner" style="width:220px;height:70px;background:var(--gold)" aria-hidden="true"></span><h1 class="fed" style="font-size:34px">Gabinete de curiosidades</h1><p class="it muted">' + Object.keys(tem).length + ' de ' + ESPECIMES.length + ' espécimes. Um por dia em que as prioridades fecham.</p></header>' +
    '<section class="specs">' + ESPECIMES.map((e) => tem[e.key]
      ? '<button class="spec" data-a="espec" data-v="' + e.key + '" aria-pressed="' + (sel && sel.key === e.key) + '"><span class="mk m-' + e.key + '" style="background:' + (e.raro ? 'var(--accent)' : 'var(--engr)') + '" aria-hidden="true"></span><span class="fell small">' + e.nome + (tem[e.key] > 1 ? ' ×' + tem[e.key] : '') + '</span></button>'
      : '<div class="spec hidden" aria-label="Espécime oculto"><span class="fed" style="font-size:34px;color:var(--muted)">?</span></div>').join('') + '</section>' +
    (sel ? '<section class="card"><p class="label">' + (sel.raro ? 'Raro' : 'Espécime') + '</p><p class="fed" style="font-size:22px">' + sel.nome + '</p><p class="small muted">Primeira vez: ' + longDate(S.especimes.find((e) => e.key === sel.key).data) + '.</p></section>' : '') +
    '<section class="card"><h2>Coroas do mês</h2><p class="small muted">Uma coroa por semana com leitura em 5 dos 7 dias.</p><div class="row wrap">' + coroas.map((c) => '<span class="tag" style="' + (c.ok ? 'background:var(--gold);color:var(--btnink)' : '') + '">' + parse(c.s).getDate() + '/' + (parse(c.s).getMonth() + 1) + (c.ok === null ? ' · em curso (' + diasLidosSemana(c.s) + '/5)' : c.ok ? ' · coroa' : '') + '</span>').join('') + '</div></section>' +
    '<section class="card"><h2>Sequência</h2><p><span class="fed" style="font-size:28px">' + seq.dias + '</span> ' + (seq.dias === 1 ? 'dia seguido' : 'dias seguidos') + ' · ' + seq.coringas + (seq.coringas === 1 ? ' coringa' : ' coringas') + ' este mês</p><p class="small muted">' + (function (n) { return n + (n === 1 ? ' dia cumprido' : ' dias cumpridos'); })(diasCumpridosAno()) + ' no ano. Um dia conta quando você lê ou fecha as prioridades. Dois coringas por mês cobrem os dias perdidos.</p>' +
    (ontem >= S.criadoEm && !cumprido(ontem) && !ehPreguica(ontem) ? '<button class="btn ghost" data-a="reparar" data-d="' + ontem + '">Reparar ontem, sem custo</button>' : '') + '</section>' + nav('gabinete');
}

// ---------- DIÁRIO ----------
function vDiario() {
  const k = todayKey(), wid = weekId(k), carta = S.cartas[wid] || {}, son = S.sonhos[k] || {};
  const ant = Object.keys(S.diario).filter((d) => d !== k && S.diario[d] && S.diario[d].texto).sort().reverse().slice(0, 10);
  const domingo = addDays(mondayOf(k), 6), sb = diasSemBackup();
  return topo('Diário') +
    '<header class="stack" style="align-items:center;text-align:center;gap:6px"><span class="mk m-rosette" style="width:54px;height:54px;background:var(--gold)" aria-hidden="true"></span><h1 class="type" style="font-size:25px">Diário de Milena Griz</h1><p class="it muted">Datilografado, como o diário de Mina em <em>Drácula</em> (1897).</p></header>' +
    '<section class="paper" style="box-shadow:3px 3px 0 var(--line)"><p class="type small accent">' + esc(longDate(k).replace(/^(\S+), (.*)$/, '$2, $1')) + '. <input class="typed" style="display:inline;width:auto;min-height:0;padding:0;color:var(--accent);font-size:13px" data-campo="lugar" value="' + esc((S.diario[k] && S.diario[k].lugar) || S.ajustes.lugar) + '" aria-label="Lugar"></p>' +
    '<label class="label" for="entrada">Entrada de hoje</label><textarea id="entrada" class="typed" rows="7" data-campo="diario" data-d="' + k + '" placeholder="O que aconteceu hoje, o que li, o que pensei…">' + esc((S.diario[k] && S.diario[k].texto) || '') + '</textarea><p class="small muted">Guarda sozinho enquanto você escreve.</p></section>' +
    '<section class="card"><div class="row"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="var(--track)"/><path d="M26 6a14 14 0 1 0 8 22A11 11 0 0 1 26 6z" fill="var(--gold)"/></svg><div><h2>Livro dos sonhos</h2><p class="small it muted">Anote ao acordar, antes que o sonho se desfaça.</p></div></div>' +
    '<label class="label" for="sonho">O sonho desta noite</label><textarea id="sonho" class="typed" rows="3" data-campo="sonho" data-d="' + k + '" data-k="sonho">' + esc(son.sonho || '') + '</textarea>' +
    '<label class="label" for="restos">Restos do dia</label><textarea id="restos" class="typed" rows="2" data-campo="sonho" data-d="' + k + '" data-k="restos" placeholder="O que de ontem apareceu no sonho?">' + esc(son.restos || '') + '</textarea>' +
    '<p class="small muted">“Restos do dia” é o nome que Freud deu, em <em>A interpretação dos sonhos</em> (1899), às marcas da véspera que voltam no sonho.</p></section>' +
    '<section class="card" style="border-color:var(--gold);border-radius:6px"><p class="label">Revisão de domingo · ' + shortDate(domingo) + '</p><h2 class="type" style="font-size:19px">Carta para a Milena da próxima semana</h2><p class="type small">Querida Milena,</p>' +
    '<label class="it muted" for="c1">Nesta semana ficou feito…</label><textarea id="c1" class="typed" rows="2" data-campo="carta" data-w="' + wid + '" data-k="feito">' + esc(carta.feito || '') + '</textarea>' +
    '<label class="it muted" for="c2">Levo para a semana que vem…</label><textarea id="c2" class="typed" rows="2" data-campo="carta" data-w="' + wid + '" data-k="levo">' + esc(carta.levo || '') + '</textarea>' +
    '<span class="it muted">As três prioridades da próxima semana</span>' + [0, 1, 2].map((i) => '<input class="typed" data-campo="prio" data-w="' + weekId(addDays(k, 7)) + '" data-i="' + i + '" value="' + esc((S.prioridadesSemana[weekId(addDays(k, 7))] || [])[i] || '') + '" placeholder="' + ['I.', 'II.', 'III.'][i] + '" aria-label="Prioridade ' + (i + 1) + ' da próxima semana">').join('') +
    '<p class="type small">Com afeto, M.</p><div class="row" style="border-top:1px solid var(--line);padding-top:10px"><span class="grow">' + (sb == null ? 'Nenhum backup feito ainda.' : 'Último backup: ' + (sb === 0 ? 'hoje' : 'há ' + sb + ' dia' + (sb > 1 ? 's' : '')) + '.') + '</span><a class="btn small" href="#arquivo">Exportar tudo</a></div></section>' +
    (ant.length ? '<section class="stack"><div class="rule"><h2>Entradas anteriores</h2></div>' + ant.map((d) => '<div style="border-bottom:1px solid var(--row);padding:8px 0"><p class="type small accent">' + esc(longDate(d)) + '</p><p style="white-space:pre-wrap">' + esc(S.diario[d].texto) + '</p></div>').join('') + '</section>' : '') +
    '<a class="btn ghost" href="#mes">Ver o dossiê do mês</a>' + nav('diario');
}

// ---------- ARQUIVO ----------
function vArquivo(persistiu) {
  const sb = diasSemBackup();
  return topo('Arquivo') +
    '<header class="stack" style="gap:4px"><h1 class="fed" style="font-size:36px">Arquivo</h1><p class="it muted">Seus dados ficam só neste aparelho. O backup é o que os protege.</p></header>' +
    '<section class="card"><h2>Backup</h2><p>' + (sb == null ? 'Nenhum backup ainda.' : 'Último backup: ' + (sb === 0 ? 'hoje' : 'há ' + sb + ' dias') + '.') + (sb != null && sb >= 14 ? ' <span class="accent">Está na hora de outro.</span>' : '') + '</p>' +
    '<button class="btn" data-a="exportar">Exportar tudo (JSON)</button><p class="small muted">No iPhone, escolha “Salvar em Arquivos” e guarde no iCloud Drive.</p>' +
    '<label class="btn ghost" style="position:relative">Importar um backup<input type="file" accept="application/json,.json" data-a="importar" style="position:absolute;inset:0;opacity:0"></label><p class="small muted">Importar substitui tudo o que está no app pelo conteúdo do arquivo.</p></section>' +
    '<section class="card"><h2>Relógio literário: seus trechos</h2><p>' + ((S.trechos || []).length ? (S.trechos.length + ' trecho' + (S.trechos.length > 1 ? 's' : '') + ' importado' + (S.trechos.length > 1 ? 's' : '') + '.') : 'Nenhum trecho importado.') + '</p>' +
    '<label class="btn ghost" style="position:relative">Importar trechos (CSV)<input type="file" accept=".csv,text/csv,text/plain" data-a="importar-trechos" style="position:absolute;inset:0;opacity:0"></label>' +
    '<p class="small muted">Baixe a planilha “horas final” em CSV e cole o trecho original na coluna TRECHO (e, se quiser, a tradução na coluna TRADUÇÃO). Onde houver um trecho seu, o relógio mostra o trecho no lugar do resumo. Os trechos ficam só neste aparelho e não vão para o site; entram no backup.</p>' +
    ((S.trechos || []).length ? '<button class="btn ghost" data-a="apagar-trechos">Apagar os trechos importados</button>' : '') + '</section>' +
    '<section class="card"><h2>Planilhas</h2><button class="btn ghost" data-a="csv-peso">Peso (CSV)</button><button class="btn ghost" data-a="csv-leitura">Leitura (CSV)</button><p class="small muted">Abrem no LibreOffice do Linux.</p></section>' +
    '<section class="card"><h2>Armazenamento</h2><p>' + (persistiu === true ? 'O navegador marcou os dados como persistentes.' : persistiu === false ? 'O navegador não confirmou o armazenamento persistente. Faça backups com frequência.' : 'Verificando…') + '</p>' +
    '<label class="f">Cidade do diário<input type="text" data-campo="cidade" value="' + esc(S.ajustes.lugar) + '"></label></section>' +
    '<section class="card"><h2>Créditos</h2><p class="small">Fontes: Federo, Grenze Gotisch, Cormorant Garamond e IM Fell English SC (SIL Open Font License); Special Elite (Apache 2.0). Gravuras de domínio público (CC0) via Rawpixel. Ilustrações do calendário floral geradas no Gemini (Google) para este app. Significados das flores: Kate Greenaway, <em>Language of Flowers</em> (1884). Fases da lua calculadas no aparelho.</p><p class="small muted">Planejador Eros e Tânatos · versão 1.0</p></section>' +
    '<button class="btn ghost" data-a="apagar-tudo">Apagar todos os dados</button>' + nav('arquivo');
}
