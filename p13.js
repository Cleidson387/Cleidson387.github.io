/* ============================================================
   RENDER
   ============================================================ */
function render(){
  try{ renderInner(); }catch(e){ console.error('render',e);
    document.getElementById('app').innerHTML='<div class="card"><div class="empty">Erro ao desenhar a tela:<br>'+e.message+'</div></div>'; }
}
function renderInner(){
  const el=document.getElementById('app');
  document.getElementById('hTitle').textContent = S.cfg.time || 'Racha dos Amigos do Luizão';
  const sub = {
    presenca: ativos().length+' no elenco · '+S.games.length+' jogos',
    jogos: 'histórico e estatísticas',
    financeiro: nMeses(mesAtual()),
    elenco: 'jogadores e artilharia',
    config: 'ajustes e compartilhar'
  }[TAB] || '';
  document.getElementById('hSub').textContent = sub;

  el.innerHTML = TAB==='presenca'?telaPresenca()
    : TAB==='jogos'?telaJogos()
    : TAB==='financeiro'?telaFinanceiro()
    : TAB==='elenco'?telaElenco() : telaConfig();

  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===TAB));
}
function abrirSheet(html){
  document.getElementById('sheet').innerHTML=html;
  document.getElementById('modal').classList.add('on');
}
function fecharSheet(){ document.getElementById('modal').classList.remove('on'); }

document.querySelectorAll('nav button').forEach(b=>{
  b.onclick=()=>{ TAB=b.dataset.t; localStorage.setItem(TAB_KEY,TAB); render(); };
});
document.getElementById('modal').addEventListener('click',e=>{
  if(e.target.id==='modal') fecharSheet();
});

/* ---------- boot ---------- */
carregar();

/* ---------- link nominal: ?nome=Fulano no fim do endereço ---------- */
(function(){
  const q = new URLSearchParams(location.search);
  const h = (location.hash||'').replace(/^#/,'');
  const pedido = (q.get('nome') || q.get('jogador') || (h && !h.includes('=') ? decodeURIComponent(h) : '')).trim();
  if(!pedido) return;
  const norm = t => (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
  const alvo = norm(pedido);
  const achou = S.players.find(p=>norm(p.nome)===alvo)
             || S.players.find(p=>norm(p.nome).startsWith(alvo) && alvo.length>=3)
             || S.players.find(p=>norm(p.nome).includes(alvo) && alvo.length>=4);
  if(achou) S.eu = achou.nome;
  else if(!S.eu) S.eu = pedido;
  localStorage.setItem(LS_KEY, JSON.stringify(S));
})();

/* elenco do grupo (listado em 05/12/2026) */
const ELENCO_LUIZAO = [
 {id:uid(),nome:"Cleidson",posicao:"",numero:'',ativo:true,obs:"Admin do grupo",cel:""},
 {id:uid(),nome:"Marcinho",posicao:"",numero:'',ativo:true,obs:"Admin do grupo",cel:""},
 {id:uid(),nome:"Thiaguinho",posicao:"",numero:'',ativo:true,obs:"Admin do grupo",cel:""},
 {id:uid(),nome:"Uelinton",posicao:"",numero:'',ativo:true,obs:"Admin do grupo",cel:""},
 {id:uid(),nome:"Soares",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Xuxa",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Melissa & Henri",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Andre Zanetoni",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Bento",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Bruno Racha",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Brunosouzadi",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Dioguinho",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Elvis",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Everton Jibóia",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Gerson Queixo",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Gui Keixo",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Jailton Reis",posicao:"Goleiro",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Jessé Coxits",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Luan Vilela",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Lucas Duzi",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Luizão Presidente",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Luizinho",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Marcelo Preto",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Racha Luizão",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Rapha / Luizinho",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Serginho",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Tiagão",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Velho Chico",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Vitinho",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"Wagnão",posicao:"",numero:'',ativo:true,obs:"",cel:""},
 {id:uid(),nome:"A definir",posicao:"",numero:'',ativo:true,obs:"",cel:"+55 17 99217-6228"},
 {id:uid(),nome:"Guilherme",posicao:"",numero:'',ativo:true,obs:"",cel:"+55 17 98821-0823"},
 {id:uid(),nome:"Puinhalo",posicao:"",numero:'',ativo:true,obs:"",cel:"+55 17 99182-3961"}
];
if(!S.games.length && (!S.players.length || S.players.every(p=>/^Jogador \d$/.test(p.nome)))){
  S.players = ELENCO_LUIZAO.map(p=>Object.assign({},p));
  localStorage.setItem(LS_KEY,JSON.stringify(S));
}
render();
setInterval(autoPull, 25000);
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) autoPull(); });
