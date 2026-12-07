// Cronômetros de cozinha + forno (temperatura estimada) — persistem no navegador.
(function () {
  const AMBIENTE = 25;
  const salvo = JSON.parse(localStorage.getItem('cozinha') || '{}');
  const estado = {
    timers: salvo.timers || [],
    forno: salvo.forno || { ligado: false, alvo: 0, de: AMBIENTE, inicio: Date.now(), dur: 1 },
  };
  const ouvintes = new Set();
  let audioCtx = null;
  let alarmeAte = 0;

  const salvar = () => localStorage.setItem('cozinha', JSON.stringify(estado));
  const unidade = () => localStorage.getItem('unidade') || 'C';
  const fmtTemp = (c) => (unidade() === 'F' ? Math.round((c * 9) / 5 + 32) + ' °F' : Math.round(c) + ' °C');
  const tr = window.I18N.t;
  const nivel = (c) => tr('nivel_' + (c < 150 ? 'baixo' : c < 190 ? 'medio' : c < 220 ? 'medio_alto' : 'alto'));

  // ---------- Forno ----------
  // Modelo simples: aquece ~12 °C/min (resfria bem mais devagar) com curva exponencial.
  function tempForno(t = Date.now()) {
    const f = estado.forno;
    const destino = f.ligado ? f.alvo : AMBIENTE;
    const dur = f.dur * 60000;
    const k = Math.min(1, Math.max(0, (t - f.inicio) / dur));
    const curva = (1 - Math.exp(-3 * k)) / (1 - Math.exp(-3)); // rápido no começo, devagar no fim; chega a 1 em "dur"
    return Math.round(f.de + (destino - f.de) * curva);
  }
  function ligarForno(alvo) {
    const de = tempForno();
    const sobe = alvo >= de;
    estado.forno = { ligado: true, alvo, de, inicio: Date.now(), dur: Math.max(2, Math.abs(alvo - de) / (sobe ? 12 : 6)) };
    salvar(); avisar();
  }
  function desligarForno() {
    const de = tempForno();
    estado.forno = { ligado: false, alvo: 0, de, inicio: Date.now(), dur: Math.max(5, (de - AMBIENTE) / 4) };
    salvar(); avisar();
  }
  function infoForno() {
    const atual = tempForno();
    const f = estado.forno;
    let status = 'desligado';
    if (f.ligado) status = Math.abs(atual - f.alvo) <= 3 ? 'pronto' : atual < f.alvo ? 'aquecendo' : 'baixando';
    else if (atual > AMBIENTE + 5) status = 'esfriando';
    const restanteMin = f.ligado && status !== 'pronto'
      ? Math.max(1, Math.ceil(((f.inicio + f.dur * 60000) - Date.now()) / 60000)) : 0;
    return { atual, alvo: f.ligado ? f.alvo : null, ligado: f.ligado, status, restanteMin };
  }

  // ---------- Cronômetros ----------
  function iniciar({ rotulo, minutos, receita, receitaId, temp }) {
    prepararAudio();
    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
    const total = minutos * 60000;
    estado.timers.push({ id: Date.now() + Math.random(), rotulo, receita, receitaId, total, fim: Date.now() + total, restante: total, pausado: false, temp, terminado: false });
    if (temp && (!estado.forno.ligado || estado.forno.alvo !== temp)) ligarForno(temp);
    salvar(); avisar();
  }
  function restante(t) { return t.pausado || t.terminado ? t.restante : Math.max(0, t.fim - Date.now()); }
  function pausar(id) {
    const t = estado.timers.find((x) => x.id === id); if (!t || t.terminado) return;
    if (t.pausado) { t.fim = Date.now() + t.restante; t.pausado = false; } else { t.restante = restante(t); t.pausado = true; }
    salvar(); avisar();
  }
  function maisUm(id) {
    const t = estado.timers.find((x) => x.id === id); if (!t) return;
    if (t.terminado) { t.terminado = false; t.pausado = false; t.fim = Date.now() + 60000; t.total = 60000; }
    else { if (t.pausado) t.restante += 60000; else t.fim += 60000; t.total += 60000; }
    if (!estado.timers.some((x) => x.terminado)) alarmeAte = 0;
    salvar(); avisar();
  }
  function remover(id) {
    estado.timers = estado.timers.filter((x) => x.id !== id);
    if (!estado.timers.some((t) => t.terminado)) alarmeAte = 0;
    salvar(); avisar();
  }

  // ---------- Alarme ----------
  function prepararAudio() {
    try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch (e) { /* sem áudio */ }
  }
  function bipe() {
    if (!audioCtx) return;
    const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
    o.type = 'square'; o.frequency.value = 880;
    g.gain.setValueAtTime(0.15, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
    o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.25);
  }
  function terminou(t) {
    t.terminado = true; t.restante = 0; alarmeAte = Date.now() + 15000;
    if (navigator.vibrate) navigator.vibrate([400, 200, 400, 200, 400]);
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('⏰ ' + t.rotulo, { body: t.receita ? tr('notif_receita', { r: t.receita }) : tr('notif_vazio'), icon: 'icon-192.png' });
    }
    salvar();
  }

  // ---------- Painel flutuante ----------
  const fmt = (ms) => {
    const s = Math.ceil(ms / 1000); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const ss = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(ss).padStart(2, '0');
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function renderPainel() {
    const painel = document.getElementById('painel-timers');
    const f = infoForno();
    const lang = window.I18N.atual();
    // Só aparece depois que a pessoa liga o forno ou inicia um cronômetro.
    // Cada item é mantido entre atualizações (só o texto e a barra mudam), para as animações não reiniciarem a cada segundo.
    const itens = [];
    if (f.ligado) {
      const alvo = fmtTemp(f.alvo);
      const sub = f.status === 'pronto' ? tr('t_pronto', { t: alvo })
        : tr(f.status === 'aquecendo' ? 't_aquecendo' : 't_baixando', { t: alvo, n: f.restanteMin });
      itens.push({
        key: 'forno', cls: 'timer forno-mini', status: f.status, sig: 'forno|' + lang,
        html: `<span class="t-marca" aria-hidden="true"></span>
          <div class="t-info"><b></b><small></small></div>
          <button data-forno="off">${tr('desligar_forno')}</button>`,
        atualizar: (el) => { el.querySelector('b').textContent = tr('t_forno', { t: fmtTemp(f.atual) }); el.querySelector('small').textContent = sub; },
      });
    }
    estado.timers.forEach((t) => {
      const r = restante(t);
      const pct = t.total ? 100 - (r / t.total) * 100 : 100;
      itens.push({
        key: String(t.id), cls: 'timer' + (t.terminado ? ' acabou' : '') + (t.pausado ? ' pausado' : ''),
        sig: [t.id, t.terminado, t.pausado, lang].join('|'),
        html: `<span class="t-marca" aria-hidden="true"></span>
          <div class="t-info">
            <b class="t-tempo"></b>
            <small>${esc(t.rotulo)}</small>
            <div class="t-barra"><i></i></div>
          </div>
          <div class="t-botoes">
            ${t.terminado ? '' : `<button data-acao="pausar" data-id="${t.id}" aria-label="${tr(t.pausado ? 't_continuar' : 't_pausar')}" title="${tr(t.pausado ? 't_continuar' : 't_pausar')}">${t.pausado ? '▶' : '⏸'}</button>`}
            <button data-acao="mais" data-id="${t.id}" aria-label="${tr('t_mais1')}" title="${tr('t_mais1')}">+1</button>
            <button data-acao="remover" data-id="${t.id}" aria-label="${tr(t.terminado ? 't_ok' : 't_cancelar')}" title="${tr(t.terminado ? 't_ok' : 't_cancelar')}">${t.terminado ? tr('t_ok') : '✕'}</button>
          </div>`,
        atualizar: (el) => { el.querySelector('.t-tempo').textContent = t.terminado ? tr('t_esgotado') : fmt(r); el.querySelector('.t-barra i').style.width = pct + '%'; },
      });
    });

    if (itens.length) painel.hidden = false;
    const vivos = new Set(itens.map((i) => i.key));
    painel.querySelectorAll('.timer[data-key]:not(.sai)').forEach((el) => {
      if (vivos.has(el.dataset.key)) return;
      el.classList.add('sai'); // saída curta, depois remove
      setTimeout(() => { el.remove(); if (!painel.querySelector('.timer')) painel.hidden = true; }, 200);
    });
    itens.forEach((it) => {
      let el = painel.querySelector(`.timer[data-key="${it.key}"]:not(.sai)`);
      if (!el) {
        el = document.createElement('div');
        el.dataset.key = it.key;
        if (it.key === 'forno') painel.prepend(el); else painel.append(el);
      }
      el.className = it.cls + ' entra';
      if (el.dataset.sig !== it.sig) { el.innerHTML = it.html; el.dataset.sig = it.sig; }
      if (it.status) el.dataset.status = it.status;
      it.atualizar(el);
    });
  }

  function avisar() { renderPainel(); ouvintes.forEach((fn) => fn()); }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('#painel-timers button');
    if (!b) return;
    if (b.dataset.forno === 'off') return desligarForno();
    const id = +b.dataset.id;
    ({ pausar, mais: maisUm, remover })[b.dataset.acao](id);
  });

  setInterval(() => {
    estado.timers.forEach((t) => { if (!t.terminado && !t.pausado && t.fim <= Date.now()) terminou(t); });
    if (alarmeAte > Date.now() && Math.floor(Date.now() / 1000) % 2 === 0) bipe();
    avisar();
  }, 1000);

  window.Cozinha = {
    iniciar, ligarForno, desligarForno, infoForno, fmtTemp, nivel,
    aoAtualizar: (fn) => { ouvintes.add(fn); return () => ouvintes.delete(fn); },
    render: renderPainel,
  };
})();
