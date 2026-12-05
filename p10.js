function marcarPago(pid,pago){
  const mes=mesAtual();
  S.pagamentos[mes]=S.pagamentos[mes]||{};
  if(pago) S.pagamentos[mes][pid]=true; else delete S.pagamentos[mes][pid];
  salvar(); render();
}
function addDesp(){
  const d=document.getElementById('dDesc').value.trim();
  const v=Number(document.getElementById('dVal').value);
  if(!d||!v){ alert('Informe descrição e valor'); return; }
  S.despesas.push({id:uid(),data:hoje(),descricao:d,valor:v});
  salvar(); render();
}
function apagarDesp(id){ S.despesas=S.despesas.filter(x=>x.id!==id); salvar(); render(); }
function addJogador(){
  const nome=document.getElementById('pNome').value.trim();
  if(!nome){ alert('Informe o nome'); return; }
  S.players.push({id:uid(),nome,posicao:document.getElementById('pPos').value,
    numero:document.getElementById('pNum').value||'',ativo:true});
  salvar(); render();
}
function toggleJogador(id){
  const p=S.players.find(x=>x.id===id); p.ativo = p.ativo===false;
  salvar(); render();
}
function salvarCfg(){
  S.cfg.time=document.getElementById('cTime').value;
  S.cfg.mensalidade=Number(document.getElementById('cMens').value)||0;
  S.cfg.hora=document.getElementById('cHora').value;
  S.cfg.local=document.getElementById('cLocal').value;
  salvar(); render(); SYNC_MSG='Dados salvos.';
}
function salvarPin(){
  const v=(document.getElementById('cPin').value||'').trim();
  if(!/^\d{3,6}$/.test(v)){ alert('Use de 3 a 6 dígitos.'); return; }
  S.cfg.pin=v; VER=false; salvar(); render(); alert('PIN salvo. Os valores começam ocultos.');
}
function tirarPin(){
  if(!confirm('Remover o PIN? Os valores voltam a aparecer sempre.')) return;
  S.cfg.pin=''; VER=true; salvar(); render();
}
function salvarSync(){
  S.cfg.syncUrl=document.getElementById('cUrl').value.trim().replace(/\/$/,'');
  S.cfg.syncKey=document.getElementById('cKey').value.trim();
  salvar(false); render();
  if(S.cfg.syncUrl&&S.cfg.syncKey) pullManual(); else SYNC_MSG='Preencha URL e chave.';
}
