function telaFinanceiro(){
  const mes = mesCaixa(), cx = caixa(mes);
  const pag = S.pagamentos[mes]||{};
  const mens = Number(S.cfg.mensalidade)||0;
  const esperado = ativos().length*mens;

  let h = `<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px">
    <button class="btn sm" onclick="mudarMes(-1)">‹</button>
    <div style="text-align:center">
      <div style="font-weight:800;font-size:15px">${nMeses(mes)}</div>
      <div class="tiny">${brl(mens)} por pessoa${mes===mesAtual()?' · mês atual':''}</div>
    </div>
    <button class="btn sm" onclick="mudarMes(1)">›</button>
  </div>`;

  if(!VER){
    h += `<div class="lockbox">
      <div class="lk">🔒</div>
      <div style="font-weight:800;font-size:14px">Valores ocultos</div>
      <div class="tiny" style="margin-top:4px">${cx.pagantes} de ${ativos().length} já pagaram em ${nMeses(mes)}</div>
      <button class="btn p" style="width:100%;margin-top:14px" onclick="pedirPin()">Ver valores</button>
    </div>`;
  } else {
    h += `<div class="stats">
      <div class="stat"><div class="k">Recebido</div><div class="v" style="color:var(--ok)">${brl(cx.recebido)}</div>
        <div class="d">${cx.pagantes} de ${ativos().length} · de ${brl(esperado)}</div></div>
      <div class="stat"><div class="k">Saldo</div><div class="v" style="color:${cx.saldo>=0?'var(--ok)':'var(--bad)'}">${brl(cx.saldo)}</div>
        <div class="d">gastos ${brl(cx.gasto)}</div></div>
    </div>
    <div class="card" style="display:flex;gap:8px;align-items:center;padding:10px 12px">
      <div class="tiny" style="flex:1">Valores liberados neste aparelho.</div>
      <button class="btn sm" onclick="esconderValores()">🔒 Ocultar</button>
    </div>`;
  }

  h += `<h3 class="sec">Mensalidade · ${nMeses(mes)}</h3><div class="card">`;
  if(!ativos().length) h+=`<div class="empty">Sem integrantes cadastrados.</div>`;
  ativos().sort((a,b)=>a.nome.localeCompare(b.nome)).forEach(p=>{
    const pago = !!pag[p.id];
    h += `<div class="cob">
      <div class="nm"><b>${esc(p.nome)}</b><span>${pago?'quitado':'em aberto'}</span></div>
      <span class="${pago?'paid':'due'}">${pago?'✓ PAGO':moneyOuTraco(mens)}</span>
      <button class="btn sm ${pago?'g':''}" onclick="marcarPago('${p.id}',${!pago})">${pago?'Desfazer':'Recebi'}</button>
    </div>`;
  });
  h += `</div>`;

  const ult = [...S.games].sort((a,b)=>(b.data||'').localeCompare(a.data||'')).slice(0,4);
  if(ult.length && mens){
    h += `<h3 class="sec">Chamada por jogo</h3><div class="card">`;
    ult.forEach(j=>{
      const pg = (S.pagamentosJogo||{})[j.id]||{};
      const jp = (j.confirmados||[]).filter(id=>pg[id]).length;
      const conf = (j.confirmados||[]).length;
      h += `<div class="cob" onclick="abrirChamada('${j.id}')" style="cursor:pointer">
        <div class="nm"><b>${dt(j.data)} · ${dow(j.data)}</b><span>${conf} confirmados</span></div>
        <span class="${(jp>=conf&&conf)?'paid':'due'}">${jp>=conf&&conf?'✓ tudo pago':jp+' de '+conf+' pagos'}</span>
        <span class="pill nu" style="padding:5px 9px">cobrar</span>
      </div>`;
    });
    h += `</div>`;
  }

  h += `<h3 class="sec">Despesas · ${nMeses(mes)}</h3><div class="card">`;
  const desp = S.despesas.filter(d=>(d.data||'').slice(0,7)===mes)
    .sort((a,b)=>(b.data||'').localeCompare(a.data||''));
  if(!desp.length) h+=`<div class="empty">Nenhuma despesa neste mês.</div>`;
  desp.forEach(d=>{
    h += `<div class="cob"><div class="nm"><b>${esc(d.descricao)}</b><span>${dt(d.data)}</span></div>
      <b style="color:var(--bad)">${money(d.valor)}</b>
      <button class="btn sm r" onclick="apagarDesp('${d.id}')">×</button></div>`;
  });
  h += `<div class="grid2" style="margin-top:12px">
    <div><label>Descrição</label><input id="dDesc" placeholder="campo, bola, colete"></div>
    <div><label>Valor</label><input id="dVal" type="number" step="0.01" placeholder="0,00"></div>
  </div>
  <button class="btn" style="width:100%;margin-top:10px" onclick="addDesp()">Lançar despesa</button></div>`;
  return h;
}
