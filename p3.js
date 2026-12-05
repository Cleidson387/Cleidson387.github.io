function telaPresenca(){
  const j = proximoJogo();
  const mes = mesAtual(), cx = caixa(mes);

  let h = cartaoMeu() + `<div class="stats">
    <div class="stat"><div class="k">Confirmados</div><div class="v" style="color:var(--ok)">${j?(j.confirmados||[]).length:0}</div>
      <div class="d">de ${ativos().length} no elenco</div></div>
    <div class="stat" onclick="${VER?'':'pedirPin()'}" style="cursor:${VER?'default':'pointer'}">
      <div class="k">Saldo do mês ${VER?'<span style="color:var(--mut);font-weight:600">· toque p/ esconder</span>':''}</div>
      <div class="v">${money(cx.saldo)}</div>
      <div class="d">${cx.pagantes} pagaram · ${cx.devendo} devendo</div></div>
  </div>`;

  if(!j){
    h += `<div class="card"><div class="empty">Nenhum jogo marcado.<br>Toque em <b>+ Novo jogo</b> para abrir a lista.</div>
      <button class="btn p" style="width:100%" onclick="abrirJogo()">+ Novo jogo</button></div>`;
    return h;
  }

  const conf = j.confirmados||[];
  const totais = ativos().length || 1;
  h += `<div class="card">
    <h2>Próximo jogo</h2>
    <div style="font-size:20px;font-weight:800;letter-spacing:-.4px">${dt(j.data)} · ${dow(j.data)}</div>
    <div class="tiny" style="margin-top:4px">${j.hora||S.cfg.hora||''} ${j.local?('· '+esc(j.local)):''}</div>
    <div class="bar"><i style="width:${Math.round(conf.length/totais*100)}%"></i></div>
    <div class="tiny" style="margin-top:6px">${conf.length} de ${ativos().length} confirmaram</div>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn p" style="flex:1" onclick="votarTodos('ok')">Confirmar todos</button>
      <button class="btn sm" onclick="abrirJogo('${j.id}')">Editar</button>
      <button class="btn sm" onclick="whatsapp('${j.id}')">WhatsApp</button>
    </div>
  </div>
  <h3 class="sec">Quem vai jogar</h3><div class="card">`;

  if(!ativos().length){
    h += `<div class="empty">Cadastre o elenco primeiro.</div>`;
  } else {
    ativos().sort((a,b)=>a.nome.localeCompare(b.nome)).forEach(p=>{
      const dentro = conf.includes(p.id);
      h += `<div class="row">
        <div class="nm"><b>${esc(p.nome)}</b><span>${esc(p.posicao||'')}${p.numero?(' · '+p.numero):''}</span></div>
        <button class="btn sm ${dentro?'g':''}" onclick="votar('${j.id}','${p.id}',${!dentro})">${dentro?'Vai':'Não'}</button>
      </div>`;
    });
  }
  h += `</div>`;
  return h;
}

function telaJogos(){
  let h = `<div class="card">
    <h2>Novo jogo</h2>
    <label>Data</label><input type="date" id="ngData" value="${hoje()}">
    <div class="grid2"><div><label>Hora</label><input type="time" id="ngHora" value="${S.cfg.hora||'19:00'}"></div>
      <div><label>Local</label><input id="ngLocal" placeholder="campo" value="${esc(S.cfg.local||'')}"></div></div>
    <button class="btn p" style="width:100%;margin-top:12px" onclick="criarJogo()">Marcar jogo</button>
  </div>
  <h3 class="sec">Jogos registrados</h3><div class="card">`;

  const todos = [...S.games].sort((a,b)=>b.data.localeCompare(a.data));
  if(!todos.length) h += `<div class="empty">Nenhum jogo ainda.</div>`;
  todos.forEach(j=>{
    const conf=(j.confirmados||[]).length;
    const gols = Object.values(j.gols||{}).reduce((a,b)=>a+b,0);
    const r = j.resultado||{};
    h += `<div class="row" onclick="abrirFicha('${j.id}')" style="cursor:pointer">
      <div class="nm"><b>${dt(j.data)} · ${dow(j.data)}</b>
        <span>${conf} confirmados${(r.nos!=null)?(' · '+r.nos+' x '+r.eles):''}${gols?(' · '+gols+' gols'):''}</span></div>
      <span class="pill ${j.data>=hoje()?'nu':'ok'}">${j.data>=hoje()?'aberto':'encerrado'}</span>
    </div>`;
  });
  h += `</div>`;
  return h;
}
