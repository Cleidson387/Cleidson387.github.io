function telaElenco(){
  let h = `<div class="card"><h2>Adicionar jogador</h2>
    <label>Nome</label><input id="pNome" placeholder="Nome do jogador">
    <div class="grid2"><div><label>Posição</label>
      <select id="pPos"><option>Goleiro</option><option>Zagueiro</option><option>Lateral</option>
      <option>Volante</option><option>Meia</option><option>Atacante</option></select></div>
      <div><label>Camisa</label><input id="pNum" type="number" placeholder="10"></div></div>
    <button class="btn p" style="width:100%;margin-top:12px" onclick="addJogador()">Cadastrar</button>
  </div>
  <h3 class="sec">Elenco (${ativos().length})</h3><div class="card">`;

  const lista = [...S.players].sort((a,b)=>a.nome.localeCompare(b.nome));
  if(!lista.length) h += `<div class="empty">Nenhum jogador cadastrado.<br>Comece pelo elenco.</div>`;
  lista.forEach(p=>{
    const st = statsJogador(p.id);
    h += `<div class="row">
      <div class="nm"><b>${esc(p.nome)} ${p.ativo===false?'<span class="pill no">fora</span>':''}</b>
        <span>${[p.posicao, p.obs, p.cel, st.pj+' jogos', st.g+' gols'].filter(Boolean).map(esc).join(' · ')}</span></div>
      <button class="btn sm" onclick="toggleJogador('${p.id}')">${p.ativo===false?'Voltar':'Afastar'}</button>
    </div>`;
  });
  h += `</div>`;

  const rank = ativos().map(p=>({p,...statsJogador(p.id)})).filter(x=>x.g>0||x.ca>0||x.cv>0)
    .sort((a,b)=>b.g-a.g || b.a-a.a);
  if(rank.length){
    h += `<h3 class="sec">Artilharia e disciplina</h3><div class="card">
      <table><thead><tr><th>Jogador</th><th class="n">J</th><th class="n">G</th><th class="n">A</th><th class="n">🟨</th><th class="n">🟥</th></tr></thead><tbody>`;
    rank.forEach(x=>{ h+=`<tr><td>${esc(x.p.nome)}</td><td class="n">${x.pj}</td>
      <td class="n"><b>${x.g}</b></td><td class="n">${x.a}</td>
      <td class="n">${x.ca||''}</td><td class="n">${x.cv||''}</td></tr>`; });
    h += `</tbody></table></div>`;
  }
  return h;
}
