function telaConfig(){
  const c=S.cfg, ok=!!(c.syncUrl&&c.syncKey);
  return `<div class="card"><h2>Dados do racha</h2>
    <label>Nome do time</label><input id="cTime" value="${esc(c.time||'')}">
    <div class="grid2">
      <div><label>Mensalidade (R$)</label><input id="cMens" type="number" step="0.01" value="${Number(c.mensalidade)||0}"></div>
      <div><label>Hora padrão</label><input id="cHora" type="time" value="${esc(c.hora||'19:00')}"></div>
    </div>
    <label>Local padrão</label><input id="cLocal" value="${esc(c.local||'')}">
    <button class="btn p" style="width:100%;margin-top:12px" onclick="salvarCfg()">Salvar</button>
  </div>

  <div class="card"><h2>🔒 Valores do caixa</h2>
    <div class="tiny" style="margin-bottom:10px">Com um PIN, os totais ficam ocultos ao abrir o app — só quem souber o número libera neste aparelho.</div>
    <label>PIN (3 a 6 dígitos · opcional)</label>
    <input id="cPin" type="tel" inputmode="numeric" maxlength="6" placeholder="${c.pin?'•••• (definido)':'sem PIN'}" value="">
    <div class="grid2" style="margin-top:12px">
      <button class="btn" onclick="salvarPin()">${c.pin?'Trocar PIN':'Definir PIN'}</button>
      <button class="btn ${VER?'':'p'}" onclick="${VER?'esconderValores()':'pedirPin()'}">${VER?'🔒 Ocultar agora':'👁 Ver valores'}</button>
    </div>
    ${c.pin?'<button class="btn r" style="width:100%;margin-top:10px" onclick="tirarPin()">Remover PIN</button>':''}
  </div>

  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
      <div>
        <div style="font-weight:800;font-size:14px">📱 Tudo neste aparelho</div>
        <div class="tiny" style="margin-top:2px">${ativos().length} jogadores · ${S.games.length} jogos · ${S.despesas.length} despesas</div>
      </div>
      <button class="btn sm" onclick="this.closest('.card').querySelector('.adv').hidden=!this.closest('.card').querySelector('.adv').hidden">avançado</button>
    </div>
    <div class="adv" hidden style="margin-top:12px">
    <h2 style="margin-top:4px">Sincronizar entre celulares (opcional)</h2>
    ${ok?'<div class="okbox">✅ Sincronização ligada. O app envia e busca os dados sozinho.</div>':'<div class="warnbox">Só precisa disto se quiser a mesma lista em vários celulares. Sem isto, tudo fica salvo aqui no aparelho.</div>'}
    <label>URL do projeto Supabase</label>
    <input id="cUrl" placeholder="https://xxxx.supabase.co" value="${esc(c.syncUrl||'')}">
    <label>Chave anon (public)</label>
    <input id="cKey" placeholder="eyJhbGciOi..." value="${esc(c.syncKey||'')}">
    <div class="grid2" style="margin-top:12px">
      <button class="btn" onclick="pullManual()">⬇ Baixar</button>
      <button class="btn" onclick="pushManual()">⬆ Enviar</button>
    </div>
    <button class="btn p" style="width:100%;margin-top:10px" onclick="salvarSync()">Ligar sincronização</button>
    </div>
  </div>

  <div class="card"><h2>🔗 Compartilhar com o time</h2>
    <div class="tiny" style="margin-bottom:10px">Cada integrante recebe um link com o nome dele. Ao abrir, o app já mostra a parte dele: presença e mês pago.</div>
    <div class="grid2">
      <button class="btn" onclick="copiarLinks()">📋 Copiar todos</button>
      <button class="btn" onclick="enviarListaWhats()">📲 WhatsApp</button>
    </div>
    <label style="margin-top:14px">Links por integrante</label>
    <div style="max-height:230px;overflow:auto;border:1px solid var(--line);border-radius:11px;padding:4px 10px">
      ${ativos().slice().sort((a,b)=>a.nome.localeCompare(b.nome)).map(p=>`
        <div class="cob" style="gap:6px">
          <div class="nm"><b>${esc(p.nome)}</b><span>${(S.pagamentos[mesCaixa()]||{})[p.id]?'mês pago':'mês em aberto'}</span></div>
          <button class="btn sm" onclick="copiarLink('${esc(p.nome).replace(/'/g,"\\'")}')">copiar</button>
          <button class="btn sm g" onclick="mandarLink('${esc(p.nome).replace(/'/g,"\\'")}')">enviar</button>
        </div>`).join('')}
    </div>
  </div>

  <div class="card"><h2>Backup</h2>
    <div class="grid2">
      <button class="btn" onclick="exportar()">⬇ Exportar</button>
      <button class="btn" onclick="document.getElementById('imp').click()">⬆ Importar</button>
    </div>
    <input type="file" id="imp" accept=".json" style="display:none" onchange="importar(this)">
    <button class="btn r" style="width:100%;margin-top:10px" onclick="zerar()">Apagar todos os dados</button>
    <div class="tiny" style="margin-top:10px" id="syncMsg">${SYNC_MSG||''}</div>
  </div>`;
}
