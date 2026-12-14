// Rotas, eventos, formulários e exportações.
'use strict';

const V = { rota: 'hoje', semana: null, mes: null, diaSel: null, filtroFilme: 'tudo', diaMenu: null, espec: null, persistiu: undefined };
const $app = () => document.getElementById('app');

function aplicarTema() {
  const escuro = S.ajustes.tema === 'escuro';
  document.documentElement.classList.toggle('tanatos', escuro);
  const m = document.querySelector('meta[name=theme-color]');
  if (m) m.setAttribute('content', escuro ? '#15110E' : '#F2EADB');
}

function render(manterRolagem) {
  const y = window.scrollY;
  const r = V.rota;
  let html;
  if (r === 'semana') html = vSemana(V.semana || mondayOf(todayKey()));
  else if (r === 'mes') { const t = parse(V.diaSel || todayKey()); html = vMes(V.mes ? V.mes[0] : t.getFullYear(), V.mes ? V.mes[1] : t.getMonth(), V.diaSel || todayKey()); }
  else if (r === 'livros') html = vLivros();
  else if (r === 'filmes') html = vFilmes(V.filtroFilme);
  else if (r === 'noticias') html = vNoticias();
  else if (r === 'saude') html = vSaude(V.diaMenu);
  else if (r === 'gabinete') html = vGabinete(V.espec);
  else if (r === 'diario') html = vDiario();
  else if (r === 'arquivo') html = vArquivo(V.persistiu);
  else html = vHoje();
  const i = html.lastIndexOf('<nav class="tabs"');
  $app().innerHTML = '<main id="conteudo">' + html.slice(0, i) + '</main>' + html.slice(i);
  if (manterRolagem) window.scrollTo(0, y); else window.scrollTo(0, 0);
}

function rotear() {
  const h = (location.hash || '#hoje').slice(1);
  V.rota = ['hoje', 'semana', 'mes', 'livros', 'filmes', 'noticias', 'saude', 'gabinete', 'diario', 'arquivo'].includes(h) ? h : 'hoje';
  render(false);
}

function aviso(txt) {
  document.querySelectorAll('.toast').forEach((x) => x.remove());
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = txt;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
function revelar(e) {
  const d = document.createElement('div');
  d.className = 'reveal';
  d.innerHTML = '<div class="card" role="dialog" aria-modal="true" aria-label="Novo espécime"><p class="label">' + (e.raro ? 'Espécime raro' : 'Novo espécime') + '</p><span class="mk m-' + e.key + '" style="width:120px;height:120px;background:' + (e.raro ? 'var(--accent)' : 'var(--gold)') + '" aria-hidden="true"></span><p class="fed" style="font-size:26px">' + e.nome + '</p><p class="it muted">As prioridades de hoje estão feitas. O espécime foi para o gabinete.</p><button class="btn">Guardar</button></div>';
  d.addEventListener('click', () => d.remove());
  document.body.appendChild(d);
  d.querySelector('button').focus();
}

// Arquivos: compartilha no iPhone quando possível; senão, baixa.
async function entregar(nome, conteudo, tipo) {
  const blob = new Blob([conteudo], { type: tipo });
  try {
    const f = new File([blob], nome, { type: tipo });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: nome }); return true; }
  } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nome;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return true;
}
const csv = (linhas) => linhas.map((l) => l.map((c) => /[;"\n]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c).join(';')).join('\n');
function icsSemana(seg) {
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Planejador Eros e Tanatos//PT-BR', 'CALSCALE:GREGORIAN'];
  const escI = (s) => String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
  for (let i = 0; i < 7; i++) {
    const k = addDays(seg, i), d = k.replace(/-/g, ''), d2 = addDays(k, 1).replace(/-/g, '');
    tarefasDe(k).forEach((t) => L.push('BEGIN:VEVENT', 'UID:' + t.id + '-' + d + '@planejador', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + d2, 'SUMMARY:' + escI((t.prioridade ? '✠ ' : '') + t.titulo), 'END:VEVENT'));
  }
  L.push('END:VCALENDAR');
  return L.join('\r\n');
}
function mdRecorte(c) {
  const fm = ['---', 'titulo: "' + c.titulo.replace(/"/g, "'") + '"', 'fonte: "' + (c.fonte || '') + '"', 'link: ' + (c.url || ''), 'link_arquivado: ' + (c.arquivo || ''), 'recortado_em: ' + c.data, 'etiquetas: [' + (c.tags || []).map((t) => '"' + t + '"').join(', ') + ']', '---', ''];
  return fm.join('\n') + '# ' + c.titulo + '\n\n' + (c.porque ? c.porque + '\n' : '');
}

// ---------- cliques ----------
document.addEventListener('click', async (ev) => {
  const el = ev.target.closest('[data-a]');
  if (!el || el.tagName === 'INPUT') return;
  const a = el.dataset.a, id = el.dataset.id, d = el.dataset.d;
  const achar = (lista) => S[lista].find((x) => x.id === id);
  switch (a) {
    case 'tema': S.ajustes.tema = S.ajustes.tema === 'escuro' ? 'claro' : 'escuro'; aplicarTema(); break;
    case 'marcar': {
      const t = S.tarefas.find((x) => x.id === id); if (!t) return;
      marcar(t, d);
      const e = feita(t, d) ? conferirEspecime(d) : null;
      salvar(true); render(true); if (e) revelar(e);
      return;
    }
    case 'apagar-tarefa': {
      const t = S.tarefas.find((x) => x.id === id); if (!t) return;
      if (t.repete && t.repete !== 'nao') {
        if (!confirm('“' + t.titulo + '” se repete. Parar de repetir a partir de hoje?')) return;
        t.fim = addDays(todayKey(), -1);
        if (t.fim < t.data) S.tarefas = S.tarefas.filter((x) => x !== t);
      } else S.tarefas = S.tarefas.filter((x) => x !== t);
      break;
    }
    case 'semana': V.semana = d; break;
    case 'preguica': { const w = el.dataset.w, wd = Number(el.dataset.wd); if (S.preguica[w] === wd) delete S.preguica[w]; else S.preguica[w] = wd; break; }
    case 'ics': salvar(); await entregar('semana-' + d + '.ics', icsSemana(d), 'text/calendar'); return;
    case 'mes': V.mes = [Number(el.dataset.y), Number(el.dataset.m)]; V.diaSel = el.dataset.y + '-' + pad(Number(el.dataset.m) + 1) + '-01'; break;
    case 'dia': V.diaSel = d; V.mes = [parse(d).getFullYear(), parse(d).getMonth()]; break;
    case 'meta': S.ajustes.metaLeitura = el.dataset.v; break;
    case 'cronometro': {
      if (window.__cron) {
        const min = Math.max(1, Math.round((Date.now() - window.__cron) / 60000));
        window.__cron = null; localStorage.removeItem('pl-cron');
        S.leituras.push({ data: todayKey(), minutos: min, paginas: 0, livro: (livroAtual() || {}).id });
        aviso(min + ' minutos de leitura anotados.');
      } else { window.__cron = Date.now(); localStorage.setItem('pl-cron', String(window.__cron)); aviso('Sessão iniciada. Volte aqui para parar.'); }
      break;
    }
    case 'terminei': { const l = achar('livros'); l.status = 'lido'; l.terminado = todayKey(); if (l.paginas) l.pagina = l.paginas; aviso('Ex libris de “' + l.titulo + '” carimbado.'); break; }
    case 'comecar': { S.livros.forEach((l) => { if (l.status === 'lendo') l.status = 'quero'; }); achar('livros').status = 'lendo'; break; }
    case 'filtro-filme': V.filtroFilme = el.dataset.v; break;
    case 'ep': { const f = achar('filmes'); f.episodio = (f.episodio || 1) + 1; break; }
    case 'visto': { const f = achar('filmes'); f.status = 'visto'; f.vistoEm = todayKey(); f.num = Math.max(0, ...S.filmes.map((x) => x.num || 0)) + 1; break; }
    case 'apagar-filme': if (!confirm('Apagar esta sessão?')) return; S.filmes = S.filmes.filter((x) => x.id !== id); break;
    case 'colar': {
      try { const t = await navigator.clipboard.readText(); const inp = el.form.querySelector('[name=url]'); inp.value = t.trim(); } catch (e) { aviso('Não deu para ler a área de transferência. Cole no campo com um toque longo.'); }
      return;
    }
    case 'arquivar': { const c = achar('recortes'); c.arquivo = 'https://web.archive.org/web/' + c.url; salvar(); window.open('https://web.archive.org/save/' + c.url, '_blank', 'noopener'); render(true); return; }
    case 'ao-diario': {
      const c = achar('recortes'), k = todayKey();
      S.diario[k] = S.diario[k] || { texto: '' };
      S.diario[k].texto = (S.diario[k].texto ? S.diario[k].texto + '\n\n' : '') + 'Recorte: ' + c.titulo + (c.fonte ? ' (' + c.fonte + ')' : '') + (c.url ? '\n' + c.url : '');
      aviso('Recorte anexado ao diário de hoje.'); break;
    }
    case 'md': { const c = achar('recortes'); await entregar(c.data + ' ' + c.titulo.replace(/[^\p{L}\p{N} _.-]/gu, '').slice(0, 60) + '.md', mdRecorte(c), 'text/markdown'); return; }
    case 'apagar-recorte': if (!confirm('Apagar este recorte?')) return; S.recortes = S.recortes.filter((x) => x.id !== id); break;
    case 'ocultar-peso': S.ajustes.ocultarPeso = !S.ajustes.ocultarPeso; break;
    case 'pausar-peso': S.ajustes.pausarPeso = !S.ajustes.pausarPeso; break;
    case 'dia-menu': V.diaMenu = Number(el.dataset.v); break;
    case 'espec': V.espec = el.dataset.v; break;
    case 'reparar': S.reparos[d] = true; aviso('Dia reparado. A sequência continua.'); break;
    case 'exportar': {
      S.ajustes.ultimoBackup = todayKey(); await salvar(true);
      const ok = await entregar('planejador-backup-' + todayKey() + '.json', JSON.stringify(S, null, 1), 'application/json');
      if (!ok) S.ajustes.ultimoBackup = null;
      break;
    }
    case 'apagar-trechos': if (!confirm('Apagar os trechos importados? O relógio volta a mostrar os resumos.')) return; S.trechos = []; aviso('Trechos apagados.'); break;
    case 'csv-peso': await entregar('peso.csv', csv([['data', 'kg', 'tendencia_7_dias']].concat(pesosOrd().map((p) => [p.data, String(p.kg).replace('.', ','), (tendencia(p.data) || 0).toFixed(2).replace('.', ',')]))), 'text/csv'); return;
    case 'csv-leitura': await entregar('leitura.csv', csv([['data', 'paginas', 'minutos', 'livro']].concat(S.leituras.map((l) => [l.data, l.paginas || 0, l.minutos || 0, ((S.livros.find((b) => b.id === l.livro) || {}).titulo) || '']))), 'text/csv'); return;
    case 'apagar-tudo':
      if (!confirm('Apagar todos os dados deste aparelho? Faça um backup antes.')) return;
      if (!confirm('Tem certeza? Não dá para desfazer.')) return;
      S = VAZIO(); S.ajustes.tema = document.documentElement.classList.contains('tanatos') ? 'escuro' : 'claro'; break;
    default: return;
  }
  salvar(true); render(true);
});

// ---------- formulários ----------
document.addEventListener('submit', (ev) => {
  const f = ev.target.closest('form[data-f]'); if (!f) return;
  ev.preventDefault();
  const v = Object.fromEntries(new FormData(f).entries());
  const num = (x) => x === '' || x == null ? null : Number(String(x).replace(',', '.'));
  const k = todayKey();
  switch (f.dataset.f) {
    case 'tarefa': {
      const nPrio = prioridadesDe(v.data).length;
      S.tarefas.push({ id: uid(), titulo: v.titulo.trim(), data: v.data, hora: v.hora, repete: v.repete, prioridade: !!v.prioridade, horas: num(v.horas) });
      if (v.prioridade && nPrio >= 3) aviso('Já são ' + (nPrio + 1) + ' prioridades nesse dia. Três costumam bastar.');
      break;
    }
    case 'leitura': {
      const p = num(v.paginas) || 0, m = num(v.minutos) || 0; if (!p && !m) return;
      const l = livroAtual();
      S.leituras.push({ data: k, paginas: p, minutos: m, livro: l ? l.id : null });
      if (l && p) { l.pagina = (l.pagina || 0) + p; if (l.paginas && l.pagina >= l.paginas) aviso('Chegou ao fim de “' + l.titulo + '”? Toque em Terminei.'); }
      break;
    }
    case 'livro': {
      if (v.status === 'lendo') S.livros.forEach((l) => { if (l.status === 'lendo') l.status = 'quero'; });
      S.livros.push({ id: uid(), titulo: v.titulo.trim(), autor: v.autor.trim(), ano: num(v.ano), paginas: num(v.paginas), pagina: 0, status: v.status, marca: v.marca, terminado: v.status === 'lido' ? k : null });
      break;
    }
    case 'filme': {
      const visto = v.status === 'visto';
      S.filmes.push({ id: uid(), titulo: v.titulo.trim(), tipo: v.tipo, status: v.status, ano: num(v.ano), direcao: v.direcao.trim(), temporada: num(v.temporada), episodio: num(v.episodio), estrelas: num(v.estrelas), onde: v.onde.trim(), livro: v.livro || null, nota: v.nota.trim(), vistoEm: visto ? k : null, num: visto ? Math.max(0, ...S.filmes.map((x) => x.num || 0)) + 1 : null });
      break;
    }
    case 'recorte': {
      S.recortes.push({ id: uid(), titulo: v.titulo.trim(), url: v.url.trim(), fonte: v.fonte.trim(), tags: v.tags.split(',').map((t) => t.trim()).filter(Boolean), porque: v.porque.trim(), data: k, arquivo: null });
      break;
    }
    case 'peso': { const kg = num(v.kg); if (!kg || kg < 20 || kg > 400) { aviso('Peso fora do esperado. Use vírgula ou ponto: 68,4.'); return; } S.pesos = S.pesos.filter((p) => p.data !== k); S.pesos.push({ data: k, kg }); break; }
    case 'medida': {
      const m = { data: k, cintura: num(v.cintura), quadril: num(v.quadril), braco: num(v.braco) };
      if (!m.cintura && !m.quadril && !m.braco) return;
      S.medidas = S.medidas.filter((x) => x.data !== k); S.medidas.push(m); break;
    }
    default: return;
  }
  salvar(true); render(true); if (!document.querySelector('.toast')) aviso('Guardado.');
});

// ---------- campos que guardam sozinhos ----------
document.addEventListener('input', (ev) => {
  const el = ev.target, c = el.dataset && el.dataset.campo; if (!c) return;
  const val = el.value;
  if (c === 'diario') { const d = el.dataset.d; S.diario[d] = S.diario[d] || {}; S.diario[d].texto = val; }
  else if (c === 'lugar') { const d = todayKey(); S.diario[d] = S.diario[d] || {}; S.diario[d].lugar = val; }
  else if (c === 'sonho') { const d = el.dataset.d; S.sonhos[d] = S.sonhos[d] || {}; S.sonhos[d][el.dataset.k] = val; }
  else if (c === 'carta') { const w = el.dataset.w; S.cartas[w] = S.cartas[w] || {}; S.cartas[w][el.dataset.k] = val; }
  else if (c === 'prio') { const w = el.dataset.w; S.prioridadesSemana[w] = S.prioridadesSemana[w] || ['', '', '']; S.prioridadesSemana[w][Number(el.dataset.i)] = val; }
  else if (c === 'menu') { const wd = el.dataset.wd; S.cardapio[wd] = S.cardapio[wd] || {}; S.cardapio[wd][el.dataset.slot] = val; }
  else if (c === 'refeicao') { const d = el.dataset.d; S.refeicoes[d] = S.refeicoes[d] || {}; S.refeicoes[d][el.dataset.slot] = val; }
  else if (c === 'cidade') { S.ajustes.lugar = val; }
  salvar();
});

document.addEventListener('change', async (ev) => {
  const el = ev.target;
  if (el.dataset && el.dataset.a === 'importar-trechos' && el.files && el.files[0]) {
    try {
      const novos = trechosDoCSV(lerCSV(await el.files[0].text()));
      if (!novos.length) { aviso('Nenhum trecho encontrado. Confira se a coluna TRECHO está preenchida.'); el.value = ''; return; }
      if ((S.trechos || []).length && !confirm('Substituir os ' + S.trechos.length + ' trechos já importados pelos ' + novos.length + ' deste arquivo?')) { el.value = ''; return; }
      S.trechos = novos; await salvar(true); render(true); ultimoMinuto = '';
      const subst = citacoesComTrechos().filter((c) => c.proprio && c.r).length;
      aviso(novos.length + ' trechos importados; ' + subst + ' no lugar de resumos.');
    } catch (e) { aviso('Não consegui ler esse arquivo. Use o CSV da planilha, com as colunas HORA e TRECHO.'); }
    el.value = ''; return;
  }
  if (el.dataset && el.dataset.a === 'importar' && el.files && el.files[0]) {
    try {
      const dados = JSON.parse(await el.files[0].text());
      if (!dados || dados.versao !== 1 || !Array.isArray(dados.tarefas)) throw new Error('formato');
      if (!confirm('Substituir tudo pelo backup de ' + (dados.ajustes && dados.ajustes.ultimoBackup ? dados.ajustes.ultimoBackup : 'data desconhecida') + '?')) return;
      S = Object.assign(VAZIO(), dados);
      await salvar(true); aplicarTema(); render(false); aviso('Backup importado.');
    } catch (e) { aviso('Esse arquivo não é um backup do planejador.'); }
  }
});

window.addEventListener('hashchange', rotear);
// Relógio literário: troca a citação quando o minuto muda.
let ultimoMinuto = '';
const atualizarHora = () => { const el = document.getElementById('hora-citacao'); const m = new Date().toTimeString().slice(0, 5); if (el && m !== ultimoMinuto) { ultimoMinuto = m; el.innerHTML = blocoHora(); } };
setInterval(atualizarHora, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') atualizarHora(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') salvar(true); });
window.addEventListener('pagehide', () => salvar(true));

(async function iniciar() {
  await DB.open();
  S = await DB.get('estado');
  if (!S) { S = VAZIO(); if (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) S.ajustes.tema = 'escuro'; await salvar(true); }
  S = Object.assign(VAZIO(), S); S.ajustes = Object.assign(VAZIO().ajustes, S.ajustes);
  const cron = Number(localStorage.getItem('pl-cron')); if (cron) window.__cron = cron;
  aplicarTema();
  rotear();
  if (navigator.storage && navigator.storage.persist) {
    try { V.persistiu = (await navigator.storage.persisted()) || (await navigator.storage.persist()); } catch (e) { V.persistiu = false; }
    if (V.rota === 'arquivo') render(true);
  } else V.persistiu = false;
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
  const sb = diasSemBackup();
  if ((sb != null && sb >= 14) || (sb == null && daysBetween(S.criadoEm, todayKey()) >= 7)) setTimeout(() => aviso('Faz tempo sem backup. Toque no ícone do arquivo, no alto.'), 1200);
})();
