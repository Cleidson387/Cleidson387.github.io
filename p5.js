function abrirChamada(gid){
  const j=S.games.find(g=>g.id===gid); if(!j) return;
  S.pagamentosJogo = S.pagamentosJogo||{};
  const pg = S.pagamentosJogo[gid]||{};
  const lista = (j.confirmados||[]).map(id=>pById(id)).filter(p=>p&&p.nome);
  let h=`<h3>${dt(j.data)} · cobrança</h3>
   <div class="tiny" style="margin-bottom:10px">Toque no nome de quem já pagou a partida.</div>`;
  if(!lista.length) h+=`<div class="empty">Ninguém confirmou este jogo ainda.</div>`;
  lista.sort((a,b)=>a.nome.localeCompare(b.nome)).forEach(p=>{
    const ok = !!pg[p.id];
    h+=`<div class="cob">
      <div class="nm"><b>${esc(p.nome)}</b></div>
      <span class="${ok?'paid':'due'}">${ok?'✓ pago':moneyOuTraco(S.cfg.mensalidade)}</span>
      <button class="btn sm ${ok?'g':''}" onclick="pagarJogo('${gid}','${p.id}',${!ok})">${ok?'Desfazer':'Recebi'}</button>
    </div>`;
  });
  h+=`<button class="btn p" style="width:100%;margin-top:14px" onclick="fecharSheet();render()">Fechar</button>`;
  abrirSheet(h);
}
function pagarJogo(gid,pid,pago){
  S.pagamentosJogo = S.pagamentosJogo||{};
  S.pagamentosJogo[gid] = S.pagamentosJogo[gid]||{};
  if(pago) S.pagamentosJogo[gid][pid]=true; else delete S.pagamentosJogo[gid][pid];
  salvar(); abrirChamada(gid);
}
