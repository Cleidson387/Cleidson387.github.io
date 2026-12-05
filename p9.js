/* ============================================================
   AÇÕES
   ============================================================ */
function votar(gid,pid,valor){
  const j=S.games.find(g=>g.id===gid); if(!j) return;
  j.confirmados = j.confirmados||[];
  if(valor){ if(!j.confirmados.includes(pid)) j.confirmados.push(pid); }
  else { j.confirmados = j.confirmados.filter(x=>x!==pid); }
  salvar(); render();
}
function votarTodos(v){
  const j=proximoJogo(); if(!j) return;
  j.confirmados = v==='ok' ? ativos().map(p=>p.id) : [];
  salvar(); render();
}
function abrirJogo(id){
  const j = id? S.games.find(g=>g.id===id) : null;
  const d = j? j.data : hoje();
  abrirSheet(`<h3>${j?'Editar jogo':'Novo jogo'}</h3>
    <label>Data</label><input type="date" id="mData" value="${d}">
    <div class="grid2"><div><label>Hora</label><input type="time" id="mHora" value="${esc(j?j.hora||S.cfg.hora:S.cfg.hora||'19:00')}"></div>
      <div><label>Local</label><input id="mLocal" value="${esc(j?j.local||'':S.cfg.local||'')}"></div></div>
    <button class="btn p" style="width:100%;margin-top:14px" onclick="salvarJogo('${j?j.id:''}')">Salvar</button>
    ${j?`<button class="btn r" style="width:100%;margin-top:8px" onclick="apagarJogo('${j.id}')">Apagar jogo</button>`:''}
    <button class="btn" style="width:100%;margin-top:8px" onclick="fecharSheet()">Cancelar</button>`);
}
function salvarJogo(id){
  const data=document.getElementById('mData').value;
  const hora=document.getElementById('mHora').value;
  const local=document.getElementById('mLocal').value;
  if(!data){ alert('Escolha a data'); return; }
  if(id){ const j=S.games.find(g=>g.id===id); Object.assign(j,{data,hora,local}); }
  else { S.games.push({id:uid(),data,hora,local,confirmados:[],gols:{},assist:{},amarelo:{},vermelho:{},resultado:{}}); }
  salvar(); fecharSheet(); render();
}
function apagarJogo(id){
  if(!confirm('Apagar este jogo e as estatísticas dele?')) return;
  if(S.pagamentosJogo) delete S.pagamentosJogo[id];
  S.games = S.games.filter(g=>g.id!==id); salvar(); fecharSheet(); render();
}
function criarJogo(){
  const data=document.getElementById('ngData').value;
  const hora=document.getElementById('ngHora').value;
  const local=document.getElementById('ngLocal').value;
  if(!data){ alert('Escolha a data'); return; }
  S.games.push({id:uid(),data,hora,local,confirmados:[],gols:{},assist:{},amarelo:{},vermelho:{},resultado:{}});
  salvar(); render();
}

/* ficha do jogo: resultado, gols, assistências e cartões */
function abrirFicha(gid){
  const j=S.games.find(g=>g.id===gid); if(!j) return;
  const r=j.resultado||{};
  let h=`<h3>${dt(j.data)} · ${dow(j.data)}</h3>
   <div class="grid2"><div><label>Nossos gols</label><input type="number" id="rN" value="${r.nos??''}"></div>
     <div><label>Gols deles</label><input type="number" id="rE" value="${r.eles??''}"></div></div>
   <h3 class="sec" style="margin:16px 0 6px">Gols, assistências e cartões</h3>`;
  ativos().sort((a,b)=>a.nome.localeCompare(b.nome)).forEach(p=>{
    const g=(j.gols&&j.gols[p.id])||0, a=(j.assist&&j.assist[p.id])||0;
    const ca=(j.amarelo&&j.amarelo[p.id])||0, cv=(j.vermelho&&j.vermelho[p.id])||0;
    h+=`<div class="row" style="flex-wrap:wrap;gap:6px">
      <div class="nm" style="flex:1 0 100%;padding-bottom:2px"><b>${esc(p.nome)}</b></div>
      <div class="chips" style="margin:0;width:100%">
        <span class="chip" onclick="inc('${gid}','gols','${p.id}',1)">⚽ gols <b>${g}</b></span>
        <span class="chip" onclick="inc('${gid}','assist','${p.id}',1)">🅰️ assist <b>${a}</b></span>
        <span class="chip" onclick="inc('${gid}','amarelo','${p.id}',1)">🟨 <b>${ca}</b></span>
        <span class="chip" onclick="inc('${gid}','vermelho','${p.id}',1)">🟥 <b>${cv}</b></span>
        <span class="chip" onclick="inc('${gid}','gols','${p.id}',-1)">−</span>
      </div></div>`;
  });
  h+=`<button class="btn p" style="width:100%;margin-top:14px" onclick="salvarFicha('${gid}')">Salvar ficha</button>
      <button class="btn" style="width:100%;margin-top:8px" onclick="fecharSheet()">Fechar</button>`;
  abrirSheet(h);
}
function inc(gid,campo,pid,d){
  const j=S.games.find(g=>g.id===gid); if(!j) return;
  j[campo]=j[campo]||{};
  const v=(j[campo][pid]||0)+d;
  if(v<=0) delete j[campo][pid]; else j[campo][pid]=v;
  salvar(false);
  const y=document.getElementById('sheet').scrollTop;
  abrirFicha(gid);
  document.getElementById('sheet').scrollTop=y;
}
function salvarFicha(gid){
  const j=S.games.find(g=>g.id===gid);
  j.resultado={ nos:numOrNull('rN'), eles:numOrNull('rE') };
  salvar(); fecharSheet(); render();
}
const numOrNull = id => { const v=document.getElementById(id).value; return v===''?null:Number(v); };
