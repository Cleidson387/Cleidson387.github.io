/* ---------- links e backup ---------- */
function copiarLink(nome){
  const l=linkNominal(nome);
  navigator.clipboard.writeText(l).then(()=>{ SYNC_MSG='Link de '+nome+' copiado.'; render(); })
    .catch(()=>prompt('Copie o link de '+nome+':', l));
}
function copiarLinks(){
  const t=meusLinks();
  navigator.clipboard.writeText(t).then(()=>{ alert('Os '+ativos().length+' links foram copiados. Cole onde quiser.'); })
    .catch(()=>prompt('Copie a lista:', t));
}
function mandarLink(nome){
  const t=`*${S.cfg.time}*\n${nome}, este é seu link do app — abre já com seu nome:\n${linkNominal(nome)}\n\nConfirme a presença de sábado e veja se o mês está pago.`;
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
function enviarListaWhats(){
  const t=`*${S.cfg.time}* — links do app\nCada um abre no seu nome:\n\n`+meusLinks();
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
function exportar(){
  const blob=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='racha-backup-'+hoje()+'.json'; a.click();
}
function importar(inp){
  const f=inp.files[0]; if(!f) return;
  const rd=new FileReader();
  rd.onload=()=>{ try{ S=JSON.parse(rd.result); salvar(); render(); alert('Importado.'); }
    catch(e){ alert('Arquivo inválido'); } };
  rd.readAsText(f);
}
function zerar(){
  if(!confirm('Apagar TODOS os dados deste celular? Se a sincronização estiver ligada, ela volta do servidor.')) return;
  localStorage.removeItem(LS_KEY); carregar(); render();
}
