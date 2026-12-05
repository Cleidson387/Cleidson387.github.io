/* ============================================================
   RACHA FC — app de pelada
   Dados locais + sincronizacao automatica na nuvem
   ============================================================ */

const LS_KEY = 'rachafc_v1';

/* ---------- nuvem (Supabase) — ja configurada ---------- */
const NUVEM_URL = 'https://hqnwghhpfmoddrtkqjwq.supabase.co';
const NUVEM_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxbndnaGhwZm1vZGRydGtxandxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1MDA3NjgsImV4cCI6MjExMjA3Njc2OH0.CK_yBWKff5bF7mKqhbbSt5MVWwRXGxSOxUwUmkK32CM';

const TAB_KEY = 'rachafc_tab';

let S = null;      // estado
let TAB = localStorage.getItem(TAB_KEY) || 'presenca';
let VER = false;   // valores do caixa liberados

/* ---------- utilidades ---------- */
const uid = () => Math.random().toString(36).slice(2, 9);
const hoje = () => new Date().toISOString().slice(0, 10);
const brl = v => 'R$ ' + (Number(v) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dt = s => { if (!s || typeof s !== 'string' || s.indexOf('-') < 0) return '—'; const p = s.split('-'); if (p.length < 3) return s; return p[2] + '/' + p[1] + '/' + p[0]; };
const dow = s => { if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return ''; const D = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab']; const d = new Date(s + 'T12:00:00'); return isNaN(d) ? '' : D[d.getDay()]; };
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mesAtual = () => new Date().toISOString().slice(0, 7);
const nMeses = m => { const a = m.split('-'); return new Date(+a[0], +a[1] - 1, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }); };

/* ---------- estado padrao ---------- */
function novoEstado() {
  return {
    cfg: { time: 'Racha dos Amigos do Luizao', mensalidade: 80, diaSemana: 6, hora: '19:00', local: '', pin: '', syncUrl: NUVEM_URL, syncKey: NUVEM_KEY },
    eu: '', players: [], games: [], pagamentos: {}, despesas: [], pagamentosJogo: {},
    meta: { v: 1, atualizado: new Date().toISOString() }
  };
}
function carregar() {
  try { const raw = localStorage.getItem(LS_KEY); S = raw ? JSON.parse(raw) : novoEstado(); }
  catch (e) { S = novoEstado(); }
  if (!S.cfg) S.cfg = novoEstado().cfg;
  if (!S.players) S.players = [];
  if (!S.games) S.games = [];
  if (!S.pagamentos) S.pagamentos = {};
  if (S.eu === undefined) S.eu = '';
  if (!S.despesas) S.despesas = [];
  if (!S.pagamentosJogo) S.pagamentosJogo = {};
  if (!S.meta) S.meta = { v: 1, atualizado: new Date().toISOString() };
  if (!S.cfg.syncUrl) S.cfg.syncUrl = NUVEM_URL;
  if (!S.cfg.syncKey) S.cfg.syncKey = NUVEM_KEY;
}
function salvar(sync) {
  S.meta.v = (S.meta.v || 0) + 1;
  S.meta.atualizado = new Date().toISOString();
  localStorage.setItem(LS_KEY, JSON.stringify(S));
  if (sync !== false && S.cfg.syncUrl && S.cfg.syncKey) pushAuto();
}
const ativos = () => S.players.filter(p => p.ativo !== false);
const pById = id => S.players.find(p => p.id === id) || { nome: '(removido)', id: id };
