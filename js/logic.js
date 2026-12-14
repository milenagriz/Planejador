// Regras do planejador: tarefas, leitura, recompensas.
'use strict';

let S = null; // estado
let salvarTimer = null;
const salvar = (imediato) => {
  clearTimeout(salvarTimer);
  if (imediato) return DB.put('estado', S);
  salvarTimer = setTimeout(() => DB.put('estado', S), 300);
};

const HORAS = [
  { key: 'laudes', nome: 'Laudes', quando: 'manhã' },
  { key: 'sexta', nome: 'Sexta', quando: 'meio-dia' },
  { key: 'vesperas', nome: 'Vésperas', quando: 'tarde' },
  { key: 'completas', nome: 'Completas', quando: 'noite' }
];
const REPETE = { nao: 'Não repete', diaria: 'Todo dia', uteis: 'Dias úteis', semanal: 'Toda semana' };

// --- tarefas ---
const ocorreEm = (t, k) => {
  if (!t.repete || t.repete === 'nao') return t.data === k;
  if (k < t.data) return false;
  if (t.fim && k > t.fim) return false;
  const wd = weekday(k);
  if (t.repete === 'diaria') return true;
  if (t.repete === 'uteis') return wd >= 1 && wd <= 5;
  if (t.repete === 'semanal') return wd === weekday(t.data);
  return false;
};
const ehPreguica = (k) => S.preguica[weekId(k)] === weekday(k);
const tarefasDe = (k) => S.tarefas.filter((t) => ocorreEm(t, k) && !(ehPreguica(k) && t.repete && t.repete !== 'nao'));
const feita = (t, k) => (t.repete && t.repete !== 'nao') ? (t.feitas || []).includes(k) : !!t.feita;
const marcar = (t, k) => {
  if (t.repete && t.repete !== 'nao') {
    t.feitas = t.feitas || [];
    const i = t.feitas.indexOf(k);
    if (i >= 0) t.feitas.splice(i, 1); else t.feitas.push(k);
  } else t.feita = !t.feita;
};
const prioridadesDe = (k) => tarefasDe(k).filter((t) => t.prioridade);
const diaCompleto = (k) => { const ts = tarefasDe(k); return ts.length > 0 && ts.every((t) => feita(t, k)); };
const prioridadesFeitas = (k) => { const p = prioridadesDe(k); return p.length > 0 && p.every((t) => feita(t, k)); };

// --- leitura ---
const METAS = { p50: { rot: '50 páginas', alvo: 50, un: 'páginas' }, p100: { rot: '100 páginas', alvo: 100, un: 'páginas' }, h1: { rot: '1 hora', alvo: 60, un: 'minutos' } };
const lidoEm = (k) => S.leituras.filter((l) => l.data === k).reduce((s, l) => ({ p: s.p + (l.paginas || 0), m: s.m + (l.minutos || 0) }), { p: 0, m: 0 });
const leuEm = (k) => { const x = lidoEm(k); return x.p > 0 || x.m > 0; };
const progressoMeta = (k) => {
  const meta = METAS[S.ajustes.metaLeitura] || METAS.p50, x = lidoEm(k);
  const feito = meta.un === 'páginas' ? x.p : x.m;
  return { meta, feito, pct: Math.min(100, Math.round(feito / meta.alvo * 100)) };
};
const livroAtual = () => S.livros.find((l) => l.status === 'lendo');

// --- recompensas ---
const semente = (str) => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
const sortearEspecime = (k) => {
  const tem = new Set(S.especimes.map((e) => e.key));
  const novos = ESPECIMES.filter((e) => !tem.has(e.key));
  const pool = novos.length ? novos : ESPECIMES;
  const pesos = pool.map((e) => e.raro ? 1 : 3), tot = pesos.reduce((a, b) => a + b, 0);
  let r = semente(k) * tot;
  for (let i = 0; i < pool.length; i++) { r -= pesos[i]; if (r < 0) return pool[i]; }
  return pool[0];
};
// Chamado depois de marcar uma tarefa: se as prioridades do dia fecharam, revela um espécime (uma vez por dia).
const conferirEspecime = (k) => {
  if (!prioridadesFeitas(k)) return null;
  if (S.especimes.some((e) => e.data === k)) return null;
  const e = sortearEspecime(k);
  S.especimes.push({ key: e.key, data: k });
  return e;
};
// Coroa da semana: ler em pelo menos 5 dos 7 dias.
const diasLidosSemana = (seg) => { let n = 0; for (let i = 0; i < 7; i++) if (leuEm(addDays(seg, i))) n++; return n; };
const coroa = (seg) => diasLidosSemana(seg) >= 5;
// Dia "cumprido": leu ou fechou as prioridades. O dia da preguiça não conta contra.
const cumprido = (k) => leuEm(k) || prioridadesFeitas(k) || !!S.reparos[k];
// Sequência com 2 coringas por mês: dias perdidos usam um coringa do mês, enquanto houver.
const sequencia = () => {
  let k = todayKey();
  if (!cumprido(k)) k = addDays(k, -1);
  let n = 0; const usados = {};
  for (let i = 0; i < 800; i++) {
    if (k < S.criadoEm) break;
    if (cumprido(k)) n++;
    else if (!ehPreguica(k)) {
      const mes = k.slice(0, 7);
      if ((usados[mes] || 0) < 2) usados[mes] = (usados[mes] || 0) + 1;
      else break;
    }
    k = addDays(k, -1);
  }
  const mesAtual = todayKey().slice(0, 7);
  return { dias: n, coringas: 2 - (usados[mesAtual] || 0) };
};
const diasCumpridosAno = () => {
  const y = todayKey().slice(0, 4); let n = 0;
  for (let k = y + '-01-01'; k <= todayKey(); k = addDays(k, 1)) if (cumprido(k)) n++;
  return n;
};

// --- peso ---
const pesosOrd = () => S.pesos.slice().sort((a, b) => a.data < b.data ? -1 : 1);
const tendencia = (k) => {
  const ini = addDays(k, -6), xs = S.pesos.filter((p) => p.data >= ini && p.data <= k);
  if (!xs.length) return null;
  return xs.reduce((s, p) => s + p.kg, 0) / xs.length;
};

// --- backup ---
const diasSemBackup = () => S.ajustes.ultimoBackup ? daysBetween(S.ajustes.ultimoBackup, todayKey()) : null;
