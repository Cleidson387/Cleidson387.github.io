/* ---------- dados derivados ---------- */
function proximoJogo() {
  const f = S.games.filter(g => g.data >= hoje()).sort((a, b) => a.data.localeCompare(b.data));
  return f[0] || null;
}
function jogosPassados() {
  return S.games.filter(g => g.data < hoje()).sort((a, b) => b.data.localeCompare(a.data));
}
function statsJogador(pid) {
  let g = 0, a = 0, ca = 0, cv = 0, pj = 0;
  S.games.forEach(j => {
    const jogou = (j.confirmados || []).includes(pid) || ((j.gols && j.gols[pid]) || (j.assist && j.assist[pid]));
    if (jogou) pj++;
    g += Number((j.gols || {})[pid] || 0);
    a += Number((j.assist || {})[pid] || 0);
    ca += Number((j.amarelo || {})[pid] || 0);
    cv += Number((j.vermelho || {})[pid] || 0);
  });
  return { gols: g, assist: a, amarelo: ca, vermelho: cv, jogos: pj };
}
function mesCaixa() { return mesAtual(); }
function caixa(mes) {
  const pag = S.pagamentos[mes] || {};
  const mens = Number(S.cfg.mensalidade) || 0;
  let pagantes = 0;
  ativos().forEach(p => { if (pag[p.id]) pagantes++; });
  const total = pagantes * mens;
  const desp = (S.despesas || []).filter(d => (d.mes || mes) === mes).reduce((s, d) => s + (Number(d.valor) || 0), 0);
  return { mes: mes, pagantes: pagantes, devendo: ativos().length - pagantes, total: total, despesas: desp, saldo: total - desp };
}
function minhaFalta() {
  if (!S.eu) return null;
  const p = S.players.find(x => x.nome === S.eu) || null;
  if (!p) return null;
  const mes = mesCaixa();
  const pag = (S.pagamentos[mes] || {})[p.id];
  const mens = Number(S.cfg.mensalidade) || 0;
  return { p: p, mes: mes, pago: !!pag, mens: mens };
}
