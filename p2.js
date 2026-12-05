/* ---------- "quem sou eu" (link nominal) ---------- */
function souEu(){ if(!S.eu) return null; const p=S.players.find(x=>x.nome===S.eu); return p||null; }
function minhaFalta(){
  const p=souEu(); if(!p) return null;
  const mes=mesCaixa(), mens=Number(S.cfg.mensalidade)||0;
  const pago=!!((S.pagamentos[mes]||{})[p.id]);
  return {p,mes,mens,pago,valor:pago?0:mens};
}
function definirEu(nome){
  S.eu = nome;
  salvar(); render();
  window.scrollTo({top:0,behavior:'smooth'});
}
function cartaoMeu(){
  const m=minhaFalta();
  if(!m){
    return `<div class="mecard">
      <div class="hi">Racha dos Amigos do Luizão · R$ ${Number(S.cfg.mensalidade)||0} por mês</div>
      <div class="who">Quem é você?</div>
      <div class="st tiny">Escolha seu nome: o app mostra sua presença, seu mês e o aviso ao organizador.</div>
      <div class="mebtns"><button class="btn p" onclick="abrirQuemSou()">Escolher meu nome</button></div>
    </div>`;
  }
  const prox=proximoJogo();
  const dentro = prox && (prox.confirmados||[]).includes(m.p.id);
  return `<div class="mecard">
    <div class="hi">Olá</div>
    <div class="who">${esc(m.p.nome)}</div>
    <div class="st">${m.pago
      ? `<span class="paid">✓ Mensalidade de ${nMeses(m.mes)} paga</span>`
      : `<span class="due">Mensalidade de ${nMeses(m.mes)} em aberto · ${moneyOuTraco(m.mens)}</span>`}
      ${prox?` · ${dentro?'<b style="color:var(--ok)">você confirmou</b>':'<b style="color:var(--mut)">presença a confirmar</b>'}`:''}
    </div>
    <div class="mebtns">
      ${prox?`<button class="btn ${dentro?'':'p'}" onclick="votar('${prox.id}','${m.p.id}',${!dentro})">${dentro?'Não vou':(dt(prox.data)+' · vou')}</button>`:''}
      <button class="btn" onclick="abrirQuemSou()">Trocar</button>
    </div>
    ${prox?`<button class="btn g" style="width:100%;margin-top:8px" onclick="avisar('${prox.id}')">📲 Avisar o organizador que eu vou</button>`:''}
  </div>`;
}
function avisar(gid){
  const j=S.games.find(g=>g.id===gid); const m=minhaFalta();
  if(!j||!m) return;
  const t=`*${S.cfg.time}*\n${m.p.nome} — confirmo presença em ${dt(j.data)} (${dow(j.data)})${j.hora?(' às '+j.hora):''}\n${m.pago?'Mensalidade de '+nMeses(m.mes)+' já paga.':'Mensalidade de '+nMeses(m.mes)+' em aberto: '+brl(m.mens)+'.'}`;
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
function abrirQuemSou(){
  let h=`<h3>Quem é você?</h3><div class="tiny" style="margin-bottom:10px">Toque no seu nome. Fica salvo neste aparelho.</div>`;
  ativos().slice().sort((a,b)=>a.nome.localeCompare(b.nome)).forEach(p=>{
    h+=`<div class="cob"><div class="nm"><b>${esc(p.nome)}</b></div>
      <button class="btn sm ${S.eu===p.nome?'g':''}" onclick="definirEu('${esc(p.nome).replace(/'/g,"\\'")}');fecharSheet()">${S.eu===p.nome?'✓ você':'sou eu'}</button></div>`;
  });
  h+=`<button class="btn" style="width:100%;margin-top:14px" onclick="fecharSheet()">Fechar</button>`;
  abrirSheet(h);
}

/* ---------- valores ocultos (trava por PIN) ---------- */
let VER = false;
let MES_CAIXA = null;
const mesCaixa = () => MES_CAIXA || mesAtual();
function mudarMes(d){
  const base = mesCaixa() + '-01';
  const t = new Date(base+'T12:00:00'); t.setMonth(t.getMonth()+d);
  MES_CAIXA = t.toISOString().slice(0,7); render();
}
const money = v => VER ? brl(v) : 'R$ ••••••';
const moneyOuTraco = v => VER ? brl(v) : '••••';
function pedirPin(){
  if(!S.cfg.pin){ VER = true; render(); return; }
  abrirSheet(`<h3>🔒 Valores do caixa</h3>
    <div class="tiny" style="margin-bottom:10px">Digite o PIN para liberar os totais neste aparelho.</div>
    <input id="pinIn" type="password" inputmode="numeric" maxlength="6" placeholder="••••"
      style="text-align:center;font-size:24px;letter-spacing:8px" autofocus>
    <div id="pinErr" class="tiny" style="color:var(--bad);margin-top:8px;height:14px"></div>
    <button class="btn p" style="width:100%;margin-top:8px" onclick="confirmarPin()">Liberar</button>
    <button class="btn" style="width:100%;margin-top:8px" onclick="fecharSheet()">Cancelar</button>`);
  setTimeout(()=>{ const i=document.getElementById('pinIn'); if(i){ i.focus();
    i.addEventListener('keydown',e=>{ if(e.key==='Enter') confirmarPin(); }); } },80);
}
function confirmarPin(){
  const v=(document.getElementById('pinIn').value||'').trim();
  if(v!==String(S.cfg.pin||'')){
    document.getElementById('pinErr').textContent='PIN incorreto.';
    document.getElementById('pinIn').value=''; return;
  }
  VER = true; fecharSheet(); render();
}
function esconderValores(){ VER = false; render(); }
