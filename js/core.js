// Núcleo: datas, lua, armazenamento, utilidades.
'use strict';

const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS = ['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const DIAS_CURTOS = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parse = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const addDays = (k, n) => { const d = parse(k); d.setDate(d.getDate() + n); return ymd(d); };
const todayKey = () => ymd(new Date());
const weekday = (k) => parse(k).getDay();
const mondayOf = (k) => { const wd = weekday(k); return addDays(k, wd === 0 ? -6 : 1 - wd); };
const isoWeek = (k) => {
  const d = parse(k); d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const w1 = new Date(d.getFullYear(), 0, 4, 12);
  return { year: d.getFullYear(), week: 1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7) };
};
const weekId = (k) => { const w = isoWeek(k); return w.year + '-S' + pad(w.week); };
const longDate = (k) => { const d = parse(k); return DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()]; };
const shortDate = (k) => { const d = parse(k); return d.getDate() + ' ' + MESES[d.getMonth()].slice(0, 3); };
const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Lua: datas das fases pelo algoritmo de Jean Meeus (Astronomical Algorithms, cap. 49).
const SYN = 29.530588853, REF = Date.UTC(2000, 0, 6, 18, 14);
const rad = (x) => x * Math.PI / 180;
const faseMeeus = (k) => {
  const q = Math.round((k - Math.floor(k)) * 4) / 4, T = k / 1236.85;
  let jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T - 0.00000015 * T ** 3 + 0.00000000073 * T ** 4;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M = rad(2.5534 + 29.1053567 * k - 0.0000014 * T * T - 0.00000011 * T ** 3);
  const Mp = rad(201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3 - 0.000000058 * T ** 4);
  const F = rad(160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3 + 0.000000011 * T ** 4);
  const Om = rad(124.7746 - 1.56375588 * k + 0.0020672 * T * T + 0.00000215 * T ** 3);
  const s = Math.sin;
  if (q === 0 || q === 0.5) {
    const n = q === 0;
    jde += (n ? -0.4072 : -0.40614) * s(Mp) + (n ? 0.17241 : 0.17302) * E * s(M) + (n ? 0.01608 : 0.01614) * s(2 * Mp) + (n ? 0.01039 : 0.01043) * s(2 * F)
      + (n ? 0.00739 : 0.00734) * E * s(Mp - M) - (n ? 0.00514 : 0.00515) * E * s(Mp + M) + (n ? 0.00208 : 0.00209) * E * E * s(2 * M)
      - 0.00111 * s(Mp - 2 * F) - 0.00057 * s(Mp + 2 * F) + 0.00056 * E * s(2 * Mp + M) - 0.00042 * s(3 * Mp) + 0.00042 * E * s(M + 2 * F)
      + 0.00038 * E * s(M - 2 * F) - 0.00024 * E * s(2 * Mp - M) - 0.00017 * s(Om);
  } else {
    jde += -0.62801 * s(Mp) + 0.17172 * E * s(M) - 0.01183 * E * s(Mp + M) + 0.00862 * s(2 * Mp) + 0.00804 * s(2 * F) + 0.00454 * E * s(Mp - M)
      + 0.00204 * E * E * s(2 * M) - 0.0018 * s(Mp - 2 * F) - 0.0007 * s(Mp + 2 * F) - 0.0004 * s(3 * Mp) - 0.00034 * E * s(2 * Mp - M)
      + 0.00032 * E * s(M + 2 * F) + 0.00032 * E * s(M - 2 * F) - 0.00028 * E * E * s(Mp + 2 * M) + 0.00027 * E * s(2 * Mp + M) - 0.00017 * s(Om);
    const W = 0.00306 - 0.00038 * E * Math.cos(M) + 0.00026 * Math.cos(Mp) - 0.00002 * Math.cos(Mp - M) + 0.00002 * Math.cos(Mp + M) + 0.00002 * Math.cos(2 * F);
    jde += q === 0.25 ? W : -W;
  }
  return (jde - 0.0008 - 2440587.5) * 864e5; // ms desde 1970 (TT aproximado para UT)
};
const NOMES_FASE = { 0: 'Lua nova', 0.25: 'Quarto crescente', 0.5: 'Lua cheia', 0.75: 'Quarto minguante' };
// Fases principais entre dois instantes (ms).
const fasesEntre = (t0, t1) => {
  const out = [], k0 = Math.floor((t0 - 946728000000) / (SYN * 864e5)) - 1;
  for (let k = k0; ; k += 0.25) {
    const t = faseMeeus(k);
    if (t > t1) break;
    if (t >= t0) out.push({ t, q: Math.round((k - Math.floor(k)) * 4) / 4 });
  }
  return out;
};
// Idade da lua ao meio-dia local, interpolada entre as duas fases principais em volta.
const moonAge = (k) => {
  const t = parse(k).getTime();
  const fs = fasesEntre(t - 10 * 864e5, t + 10 * 864e5);
  let a = fs[0], b = fs[fs.length - 1];
  for (let i = 0; i < fs.length - 1; i++) if (fs[i].t <= t && fs[i + 1].t > t) { a = fs[i]; b = fs[i + 1]; }
  return (a.q + 0.25 * (t - a.t) / (b.t - a.t)) * SYN % SYN;
};
const moonIllum = (a) => Math.round((1 - Math.cos(2 * Math.PI * a / SYN)) / 2 * 100);
const moonName = (a) => { const q = SYN / 4; return a < 1 ? 'Lua nova' : a < q - 1 ? 'Lua crescente' : a < q + 1 ? 'Quarto crescente' : a < 2 * q - 1 ? 'Crescente gibosa' : a < 2 * q + 1 ? 'Lua cheia' : a < 3 * q - 1 ? 'Minguante gibosa' : a < 3 * q + 1 ? 'Quarto minguante' : a < SYN - 1 ? 'Lua minguante' : 'Lua nova'; };
// Desenho para o hemisfério sul: a lua crescente se ilumina pela esquerda.
const moonPath = (a, c, r) => {
  const k = Math.cos(2 * Math.PI * a / SYN);
  const litRight = a >= SYN / 2;
  const rx = Math.max(Math.abs(k) * r, 0.01);
  const term = k > 0 ? (litRight ? 0 : 1) : (litRight ? 1 : 0);
  return 'M' + c + ',' + (c - r) + ' A' + r + ',' + r + ' 0 0 ' + (litRight ? 1 : 0) + ' ' + c + ',' + (c + r) + ' A' + rx.toFixed(2) + ',' + r + ' 0 0 ' + term + ' ' + c + ',' + (c - r) + 'Z';
};
const moonSvg = (k, size, label) => {
  const a = moonAge(k), c = size / 2, r = size / 2 - 1.5;
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" ' + (label ? 'role="img" aria-label="' + esc(moonName(a) + ', ' + moonIllum(a) + '% iluminada') + '"' : 'aria-hidden="true"') + '><circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="var(--moon-dark)" stroke="var(--gold)" stroke-width="1"/><path d="' + moonPath(a, c, r) + '" fill="var(--moon-lit)"/></svg>';
};
// Dias de lua cheia num mês (pela hora local do aparelho).
const fullMoonDays = (y, m) => fasesEntre(new Date(y, m, 1).getTime(), new Date(y, m + 1, 1).getTime()).filter((f) => f.q === 0.5).map((f) => new Date(f.t).getDate());

const CRIATURAS = ['raven', 'beetle', 'bee', 'skull', 'skeleton', 'duality'];
const CRIATURA_NOME = { raven: 'corvo', beetle: 'besouro', bee: 'abelha', skull: 'caveira', skeleton: 'esqueleto', duality: 'vida e morte' };
// Planta e criatura do mês: a planta vem do calendário floral (js/flores.js).
const plantaDoMes = (m) => PLANTAS[DESTAQUE_MES[m]];
const criaturaDoMes = (m) => CRIATURAS[(m + 1) % CRIATURAS.length];
const florDoDia = (k) => { const mmdd = k.slice(5), i = CAL_CHAVES.indexOf(mmdd); const id = CAL_DIAS[i]; return Object.assign({ id: id, nota: CAL_NOTAS[mmdd] || '', santo: DUMONT_SANTO[i] }, PLANTAS[id]); };

// Espécimes do gabinete.
const ESPECIMES = [
  { key: 'skull', nome: 'Crânio vitoriano', raro: false },
  { key: 'beetle', nome: 'Besouro', raro: false },
  { key: 'raven', nome: 'Corvo', raro: false },
  { key: 'bee', nome: 'Abelha', raro: false },
  { key: 'scissors', nome: 'Tesoura de bordar', raro: false },
  { key: 'rosette', nome: 'Rosácea', raro: false },
  { key: 'acanthus', nome: 'Folha de acanto', raro: false },
  { key: 'skeleton', nome: 'Esqueleto', raro: true },
  { key: 'duality', nome: 'Vida e morte', raro: true }
];

// Armazenamento: IndexedDB, com localStorage de reserva.
const DB = {
  db: null,
  open() {
    return new Promise((res) => {
      if (!('indexedDB' in window)) return res(null);
      const rq = indexedDB.open('planejador', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('kv');
      rq.onsuccess = () => { DB.db = rq.result; res(DB.db); };
      rq.onerror = () => res(null);
    });
  },
  get(key) {
    return new Promise((res) => {
      if (!DB.db) { try { res(JSON.parse(localStorage.getItem('pl-' + key))); } catch (e) { res(null); } return; }
      const rq = DB.db.transaction('kv').objectStore('kv').get(key);
      rq.onsuccess = () => res(rq.result || null);
      rq.onerror = () => res(null);
    });
  },
  put(key, val) {
    return new Promise((res) => {
      if (!DB.db) { try { localStorage.setItem('pl-' + key, JSON.stringify(val)); } catch (e) {} res(); return; }
      const tx = DB.db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(val, key);
      tx.oncomplete = () => res();
      tx.onerror = () => res();
    });
  }
};

const VAZIO = () => ({
  versao: 1,
  criadoEm: todayKey(),
  ajustes: { tema: 'claro', metaLeitura: 'p50', ocultarPeso: false, pausarPeso: false, ultimoBackup: null, lugar: 'Cascavel' },
  tarefas: [], livros: [], leituras: [], pesos: [], medidas: [],
  cardapio: {}, refeicoes: {}, diario: {}, sonhos: {}, cartas: {}, prioridadesSemana: {}, preguica: {},
  filmes: [], recortes: [], especimes: [], reparos: {}, trechos: []
});

// ---------- TRECHOS IMPORTADOS (relógio literário) ----------
// Trechos que a pessoa importa de um CSV (planilha "horas final"). Ficam só no aparelho, nunca no site.
function lerCSV(txt) {
  const linhas = []; let campo = '', linha = [], aspas = false;
  txt = txt.replace(/^\uFEFF/, '');
  for (let i = 0; i < txt.length; i++) {
    const ch = txt[i];
    if (aspas) {
      if (ch === '"') { if (txt[i + 1] === '"') { campo += '"'; i++; } else aspas = false; }
      else campo += ch;
    } else if (ch === '"') aspas = true;
    else if (ch === ',' || ch === ';' || ch === '\t') { linha.push(campo); campo = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && txt[i + 1] === '\n') i++; linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
    else campo += ch;
  }
  if (campo !== '' || linha.length) { linha.push(campo); linhas.push(linha); }
  return linhas;
}
const semAcento = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
// Converte as linhas do CSV em trechos: {h, autor, obra, ano, t, orig}
function trechosDoCSV(linhas) {
  if (!linhas.length) return [];
  const cab = linhas[0].map(semAcento);
  const col = (nomes) => cab.findIndex((x) => nomes.some((n) => x.startsWith(n)));
  const iH = col(['hora']), iT = col(['trecho']), iTr = col(['traducao']), iO = col(['obra']), iA = col(['autor']);
  if (iH < 0 || iT < 0) throw new Error('cabecalho');
  const out = [];
  for (const l of linhas.slice(1)) {
    const m = String(l[iH] || '').match(/(\d{1,2}):(\d{2})/);
    const orig = String(l[iT] || '').trim(), tr = iTr >= 0 ? String(l[iTr] || '').trim() : '';
    if (!m || !orig || orig.startsWith('[')) continue;  // linhas vazias e resumos não contam
    const obraCel = iO >= 0 ? String(l[iO] || '').trim() : '';
    const a = obraCel.match(/^(.*?)\s*\((\d{3,4})\)\s*$/);
    out.push({ h: m[1].padStart(2, '0') + ':' + m[2], autor: iA >= 0 ? String(l[iA] || '').trim() : '', obra: a ? a[1] : obraCel, ano: a ? +a[2] : '', t: tr || orig, orig: tr ? orig : '' });
  }
  return out;
}
// Junta as citações do app com os trechos importados. Um trecho importado substitui o resumo da mesma hora e do mesmo autor;
// se não houver resumo correspondente e o texto ainda não estiver no app, entra como citação a mais naquela hora.
function citacoesComTrechos() {
  const lista = CITACOES_HORA.map((c) => Object.assign({}, c));
  const norm = (s) => semAcento(s).replace(/[^a-z0-9]/g, '').slice(0, 40);
  const jaTem = new Set(lista.map((c) => norm(c.t)));
  for (const x of (S && S.trechos) || []) {
    const alvo = lista.find((c) => c.r && !c.proprio && c.h === x.h && semAcento(OBRAS_HORA[c.o].autor) === semAcento(x.autor));
    if (alvo) Object.assign(alvo, { t: x.t, orig: x.orig, proprio: 1, d: '' });
    else if (!jaTem.has(norm(x.t))) lista.push({ h: x.h, t: x.t, orig: x.orig, d: '', proprio: 1, extra: { autor: x.autor, obra: x.obra, ano: x.ano } });
  }
  return lista.sort((a, b) => a.h < b.h ? -1 : a.h > b.h ? 1 : 0);
}
