/* ---------- WhatsApp e links ---------- */
function linkNominal(nome){
  const base = (location.href.split('?')[0].split('#')[0]);
  return base + '?nome=' + encodeURIComponent(nome);
}
function meusLinks(){
  return ativos().slice().sort((a,b)=>a.nome.localeCompare(b.nome))
    .map(p=>p.nome + ' — ' + linkNominal(p.nome)).join('\n');
}
function enviarMeuLink(){
  const t = `*${S.cfg.time}*\nSeu link pessoal do app: ${linkNominal(S.eu||'')}`;
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
function whatsapp(gid){
  const j=S.games.find(g=>g.id===gid); if(!j) return;
  const conf=(j.confirmados||[]).map(id=>pById(id).nome).sort();
  const n=ativos().length;
  let t=`*${S.cfg.time}* — ${dt(j.data)} (${dow(j.data)})${j.hora?(' às '+j.hora):''}\n`;
  if(j.local) t+=`📍 ${j.local}\n`;
  t+=`\n✅ Confirmados (${conf.length}/${n}):\n`;
  t+= conf.length? conf.map(c=>'• '+c).join('\n') : '• ninguém ainda';
  const nomesConf=conf;
  const fora=ativos().filter(p=>!nomesConf.includes(p.nome)).map(p=>p.nome);
  if(fora.length) t+=`\n\n⏳ Faltam: ${fora.join(', ')}`;
  const mes=mesAtual(), cx=caixa(mes);
  t+=`\n\n💰 Caixa ${nMeses(mes)}: ${cx.pagantes} pagaram, ${cx.devendo} devendo.`;
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}

/* ---------- sincronização Supabase (opcional) ---------- */
const API = () => S.cfg.syncUrl.replace(/\/$/,'')+'/rest/v1/racha';
const HDR = () => ({ 'apikey':S.cfg.syncKey, 'Authorization':'Bearer '+S.cfg.syncKey,
                     'Content-Type':'application/json','Prefer':'resolution=merge-duplicates' });
async function pushAuto(){
  try{
    await fetch(API(),{method:'POST',headers:HDR(),
      body:JSON.stringify({id:'principal',data:S,atualizado:new Date().toISOString()})});
  }catch(e){}
}
async function pushManual(){ await pushAuto(); SYNC_MSG='Enviado para o servidor.'; render(); alert('Enviado ✅'); }
async function pullManual(){
  try{
    const r=await fetch(API()+'?id=eq.principal&select=data,atualizado',{headers:HDR()});
    const j=await r.json();
    if(!Array.isArray(j)||!j.length){ SYNC_MSG='Servidor vazio — envie os dados primeiro.'; render(); return; }
    S=j[0].data; localStorage.setItem(LS_KEY,JSON.stringify(S));
    SYNC_MSG='Baixado do servidor'; render(); alert('Dados atualizados ✅');
  }catch(e){ SYNC_MSG='Falha: '+e.message; render(); }
}
function autoPull(){
  if(!(S.cfg.syncUrl&&S.cfg.syncKey)) return;
  if(document.hidden) return;
  fetch(API()+'?id=eq.principal&select=data',{headers:HDR()})
    .then(r=>r.json()).then(j=>{
      if(Array.isArray(j)&&j.length&&j[0].data&&(j[0].data.meta?.v||0)>(S.meta?.v||0)){
        S=j[0].data; localStorage.setItem(LS_KEY,JSON.stringify(S)); render();
      }
    }).catch(()=>{});
}
