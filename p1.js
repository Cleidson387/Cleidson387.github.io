/* ============================================================
   RACHA FC — app de pelada
   Dados locais + sincronização opcional via Supabase
   ============================================================ */

const LS_KEY = 'rachafc_v1';
const TAB_KEY = 'rachafc_tab';

let S = null;      // estado
let TAB = localStorage.getItem(TAB_KEY) || 'presenca';
let SYNC_MSG = '';

/* ---------- utilidades ---------- */
const uid = () => Math.random().toString(36).slice(2,9);
const hoje = () => new Date().toISOString().slice(0,10);
const brl = v => 'R$ ' + (Number(v)||0).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const dt = s => { if(!s||typeof s!=='string'||s.indexOf('-')<0) return '—'; const p=s.split('-'); if(p.length<3) return s; return `${p[2]}/${p[1]}/${p[0]}`; };
const dow = s => { if(!s||typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s)) return ''; const D=['dom','seg','ter','qua','qui','sex','sáb']; const d=new Date(s+'T12:00:00'); return isNaN(d)?'':D[d.getDay()]; };
const esc = s => String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mesAtual = () => new Date().toISOString().slice(0,7);
const nMeses = m => { const [a,mm]=m.split('-'); return new Date(+a,+mm-1,1).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}); };

/* ---------- estado padrão ---------- */
function novoEstado(){
  return {
    cfg:{ time:'Racha dos Amigos do Luizão', mensalidade:80, diaSemana:6, hora:'19:00', local:'', pin:'', syncUrl:'', syncKey:'' },
    eu:'', players:[], games:[], pagamentos:{}, despesas:[],
    meta:{ v:1, atualizado:new Date().toISOString() }
  };
}
function carregar(){
  try{ const raw=localStorage.getItem(LS_KEY); S = raw? JSON.parse(raw) : novoEstado(); }
  catch(e){ S = novoEstado(); }
  if(!S.cfg) S.cfg = novoEstado().cfg;
  if(!S.players) S.players=[];
  if(!S.games) S.games=[];
  if(!S.pagamentos) S.pagamentos={};
  if(S.eu===undefined) S.eu='';
  if(!S.despesas) S.despesas=[];
  if(!S.pagamentosJogo) S.pagamentosJogo={};
  if(!S.meta) S.meta={v:1,atualizado:new Date().toISOString()};
}
function salvar(sync){
  S.meta.v = (S.meta.v||0)+1;
  S.meta.atualizado = new Date().toISOString();
  localStorage.setItem(LS_KEY, JSON.stringify(S));
  if(sync!==false && S.cfg.syncUrl && S.cfg.syncKey) pushAuto();
}
const ativos = () => S.players.filter(p=>p.ativo!==false);
const pById = id => S.players.find(p=>p.id===id) || {nome:'(removido)',id};

/* ---------- dados derivados ---------- */
function proximoJogo(){
  const f = S.games.filter(g=>g.data>=hoje()).sort((a,b)=>a.data.localeCompare(b.data));
  return f[0] || null;
}
function jogosPassados(){
  return S.games.filter(g=>g.data<hoje()).sort((a,b)=>b.data.localeCompare(a.data));
}
function statsJogador(pid){
  let g=0,a=0,ca=0,cv=0,pj=0;
  S.games.forEach(j=>{
    const jogou = (j.confirmados||[]).includes(pid) || ((j.gols&&j.gols[pid])||(j.assist&&j.assist[pid]));
    if(jogou) pj++;
    g += (j.gols&&j.gols[pid])||0;
    a += (j.assist&&j.assist[pid])||0;
    ca += (j.amarelo&&j.amarelo[pid])||0;
    cv += (j.vermelho&&j.vermelho[pid])||0;
  });
  return {g,a,ca,cv,pj};
}
function caixa(mes){
  const pag = S.pagamentos[mes]||{};
  const recebido = ativos().filter(p=>pag[p.id]).length * (Number(S.cfg.mensalidade)||0);
  const gasto = S.despesas.filter(d=>(d.data||'').slice(0,7)===mes).reduce((s,d)=>s+(Number(d.valor)||0),0);
  const pagantes = ativos().filter(p=>pag[p.id]).length;
  return {recebido,gasto,saldo:recebido-gasto,pagantes,devendo:ativos().length-pagantes};
}
