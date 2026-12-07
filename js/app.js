// Interface: rotas, menu, idioma, listas, página da receita, substituições, cronômetros e forno.
(function () {
  const $ = (s) => document.querySelector(s);
  const main = $('#conteudo');
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const { semAcento } = window.Fontes;
  const { t, catNome, subNome } = window.I18N;
  const C = window.Cozinha;
  const POR_PAGINA = 24;
  let pararTermometro = null;
  let primeiraVisita = true;
  let receitaAtual = null;

  const fmtMin = (m) => (m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min');

  // ---------- Textos fixos do HTML ----------
  function aplicarTextos() {
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); el.setAttribute('aria-label', t(el.dataset.i18nPh)); });
    document.querySelectorAll('[data-i18n-label]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nLabel)));
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === window.I18N.atual()));
    $('#idioma-atual').textContent = window.I18N.IDIOMAS[window.I18N.atual()];
    $('.marca').setAttribute('aria-label', 'Dish Craft, ' + t('inicio'));
    $('#barra-categorias').innerHTML = window.CATEGORIAS.map((c) => `<a href="#/cat/${c.id}" data-cat="${c.id}">${esc(catNome(c))}</a>`).join('');
    marcarCategoriaAtual();
    atualizarSetas();
  }

  // ---------- Menu (3 barrinhas) ----------
  const btnMenu = $('#btn-menu');
  const menu = $('#menu');
  let fecharMenuTimer = 0;
  function abrirMenu(abrir) {
    clearTimeout(fecharMenuTimer);
    btnMenu.setAttribute('aria-expanded', abrir);
    if (abrir) {
      menu.classList.remove('fechando');
      mostrarVista('principal', false);
      menu.hidden = false;
      menu.querySelector('a, button').focus({ preventScroll: true });
    } else if (!menu.hidden) {
      // a saída é mais curta que a entrada; só esconde depois da animação
      menu.classList.add('fechando');
      fecharMenuTimer = setTimeout(() => { menu.hidden = true; menu.classList.remove('fechando'); }, 160);
    }
  }
  // O menu tem duas "vistas": a principal e a lista de idiomas (aberta pelo botão "Idioma")
  function mostrarVista(qual, animar = true) {
    const principal = $('#menu-principal'); const idiomas = $('#menu-idiomas');
    const nova = qual === 'idiomas' ? idiomas : principal;
    principal.hidden = qual === 'idiomas'; idiomas.hidden = qual !== 'idiomas';
    nova.classList.remove('entrando', 'voltando');
    if (animar) { void nova.offsetWidth; nova.classList.add(qual === 'idiomas' ? 'entrando' : 'voltando'); }
    if (animar) (qual === 'idiomas' ? idiomas.querySelector('[aria-pressed="true"]') || idiomas.querySelector('button') : $('#btn-idioma')).focus({ preventScroll: true });
  }
  $('#btn-idioma').onclick = () => mostrarVista('idiomas');
  $('#btn-menu-voltar').onclick = () => mostrarVista('principal');
  btnMenu.onclick = () => abrirMenu(menu.hidden || menu.classList.contains('fechando'));

  // ---------- Fotos: só aparecem (com transição) quando terminam de carregar ----------
  const marcarFoto = (img) => img.classList.add('carregada');
  document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') marcarFoto(e.target); }, true);
  document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') marcarFoto(e.target); }, true);
  new MutationObserver(() => main.querySelectorAll('img:not(.carregada)').forEach((i) => { if (i.complete) marcarFoto(i); }))
    .observe(main, { childList: true, subtree: true });

  // ---------- Troca de página ----------
  function animarEntrada(estreia) {
    main.classList.remove('entrando', 'estreia');
    void main.offsetWidth; // reinicia a animação
    main.classList.add(estreia ? 'estreia' : 'entrando');
  }
  document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('.menu-area')) abrirMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { abrirMenu(false); btnMenu.focus(); } });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => abrirMenu(false)));
  menu.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => {
    window.I18N.definir(b.dataset.lang);
    abrirMenu(false);
    aplicarTextos();
    C.render();
    rotear();
  }));

  // ---------- Faixa de categorias com rolagem ----------
  const barra = $('#barra-categorias');
  const setas = document.querySelectorAll('.cats-faixa .rolar');
  function atualizarSetas() {
    const max = barra.scrollWidth - barra.clientWidth;
    setas[0].hidden = barra.scrollLeft <= 4;
    setas[1].hidden = barra.scrollLeft >= max - 4;
  }
  setas.forEach((b) => (b.onclick = () => barra.scrollBy({ left: +b.dataset.dir * barra.clientWidth * 0.7, behavior: 'smooth' })));
  barra.addEventListener('scroll', atualizarSetas, { passive: true });
  window.addEventListener('resize', atualizarSetas);
  function marcarCategoriaAtual() {
    const partes = location.hash.replace(/^#/, '').split('?')[0].split('/').filter(Boolean);
    barra.querySelectorAll('a').forEach((a) => {
      if (partes[0] === 'cat' && a.dataset.cat === partes[1]) { a.setAttribute('aria-current', 'page'); a.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      else a.removeAttribute('aria-current');
    });
  }

  // ---------- Salvas ----------
  const favs = () => JSON.parse(localStorage.getItem('favoritos') || '{}');
  function alternarFav(r) {
    const f = favs();
    if (f[r.id]) delete f[r.id]; else f[r.id] = { id: r.id, titulo: r.titulo, img: r.img || null, fonte: r.fonte, idioma: r.idioma, cat: r.cat, tempo: r.tempo, forno: r.forno };
    localStorage.setItem('favoritos', JSON.stringify(f));
    return !!f[r.id];
  }

  // ---------- Cards ----------
  function card(r) {
    const src = r.img ? r.img + (r.img.includes('themealdb.com') ? '/medium' : '') : '';
    const lang = window.I18N.atual();
    const info = (r.fonte === 'comunidade' ? `<span class="selo-comunidade">${t('da_comunidade')}</span>` : '') + (r.fonte !== 'comunidade' && r.idioma && r.idioma !== lang && !r.tempo
      ? `<span>${t('em_' + r.idioma)}</span>`
      : [r.tempo ? `<span>${fmtMin(r.tempo)}</span>` : '', r.forno ? `<span class="quente">${t('forno_x', { t: C.fmtTemp(r.forno.temp) })}</span>` : ''].join(''));
    // Receita sem foto própria do prato: o card mostra a inicial (e os principais ingredientes, se houver)
    const topo = !r.img
      ? `<div class="card-foto card-texto"><span class="ct-letra" aria-hidden="true">${esc((r.titulo || '?').trim().charAt(0))}</span>${r.resumo ? `<span class="ct-ing">${esc(r.resumo)}</span>` : ''}</div>`
      : `<div class="card-foto"><img src="${esc(src)}" alt="" loading="lazy"></div>`;
    return `<a class="card" href="#/r/${encodeURIComponent(r.id)}" data-idioma="${r.idioma || 'pt'}">
      ${topo}
      <h3>${esc(r.titulo)}</h3>
      <p class="card-info">${info}</p></a>`;
  }
  function grade(lista, idGrade) {
    let mostrados = 0;
    const el = document.getElementById(idGrade);
    const btn = document.getElementById(idGrade + '-mais');
    function mais() {
      el.insertAdjacentHTML('beforeend', lista.slice(mostrados, mostrados + POR_PAGINA).map(card).join(''));
      mostrados += POR_PAGINA;
      if (btn) btn.hidden = mostrados >= lista.length;
    }
    if (btn) btn.onclick = mais;
    mais();
  }
  const carregando = () => `<p class="carregando">${t('buscando')}</p>`;

  // ---------- Páginas ----------
  async function inicio() {
    const destaques = [...window.Fontes.locais].sort(() => Math.random() - 0.5).slice(0, 8);
    main.innerHTML = `
      <section class="abertura">
        <h1>${t('hero_t')}</h1>
        <p>${t('hero_p')}</p>
      </section>
      <section class="bloco bloco-cats">
        <h2>${t('categorias')}</h2>
        <div class="cats ${primeiraVisita ? 'chegando' : ''}">
          ${window.CATEGORIAS.map((c, i) => `
          <a class="cat-card" href="#/cat/${c.id}" style="--i:${i}">
            <div class="card-foto"><img src="${c.foto}/medium" alt="" loading="lazy"></div>
            <h3>${esc(catNome(c))}</h3>
            <p class="cat-subs">${c.subs.map((s) => esc(subNome(s))).join(', ')}</p>
          </a>`).join('')}
        </div>
      </section>
      <section class="bloco">
        <h2>${t('da_casa')}</h2>
        <p class="bloco-sub">${t('da_casa_sub')}</p>
        <div class="grade">${destaques.map(card).join('')}</div>
      </section>
      <section class="bloco">
        <h2>${t('mundo')}</h2>
        <p class="bloco-sub">${t('mundo_sub')}</p>
        <div class="grade" id="g-mundo">${carregando()}</div>
      </section>`;
    primeiraVisita = false;
    const mundo = await window.Fontes.aleatorias(8);
    const g = document.getElementById('g-mundo');
    if (g) { g.innerHTML = mundo.length ? mundo.map(card).join('') : `<p class="vazio">${t('sem_conexao')}</p>`; traduzirCards(g); }
  }

  async function categoria(catId, subId) {
    const cat = window.CATEGORIAS.find((c) => c.id === catId);
    if (!cat) return naoEncontrado();
    const sub = cat.subs.find((s) => s.id === subId);
    main.innerHTML = `
      <header class="cabeca-cat" style="background-image: url('${cat.foto}')">
        <div class="placa">
          <nav class="trilha"><a href="#/">${t('inicio')}</a> / ${sub ? `<a href="#/cat/${cat.id}">${esc(catNome(cat))}</a>` : esc(catNome(cat))}</nav>
          <h1>${esc(sub ? subNome(sub) : catNome(cat))}</h1>
        </div>
      </header>
      <nav class="chips" aria-label="${t('subcategorias')}">
        <a class="chip" href="#/cat/${cat.id}" ${!sub ? 'aria-current="page"' : ''}>${t('todas')}</a>
        ${cat.subs.map((s) => `<a class="chip" href="#/cat/${cat.id}/${s.id}" ${sub && sub.id === s.id ? 'aria-current="page"' : ''}>${esc(subNome(s))}</a>`).join('')}
      </nav>
      <div id="resultado">${carregando()}</div>`;
    listaInfinita(window.Fontes.porCategoria(catId, subId), {
      pt: window.I18N.tl('pt', sub ? 'sub_' + sub.id : 'cat_' + cat.id),
      en: window.I18N.tl('en', sub ? 'sub_' + sub.id : 'cat_' + cat.id),
    });
  }

  // Sites de receitas para procurar fora do app (abre a busca no próprio site, nada é copiado)
  const SITES = {
    pt: [['TudoGostoso', 'tudogostoso.com.br'], ['Panelinha', 'panelinha.com.br'], ['Receitas Nestlé', 'receitasnestle.com.br'], ['Receiteria', 'receiteria.com.br'],
      ['Receitas Globo', 'receitas.globo.com'], ['Cybercook', 'cybercook.com.br'], ['Guia da Cozinha', 'guiadacozinha.com.br']],
    en: [['Allrecipes', 'allrecipes.com'], ['BBC Good Food', 'bbcgoodfood.com'], ['Serious Eats', 'seriouseats.com'], ['Food.com', 'food.com'], ['Tasty', 'tasty.co']],
  };
  function sitesExternos(termos) {
    const link = ([nome, dom], q) => `<a class="chip chip-fora" href="https://www.google.com/search?q=${encodeURIComponent(q + ' site:' + dom)}" target="_blank" rel="noopener">${nome}</a>`;
    return `<aside class="fora">
      <h2>${t('fora_t')}</h2>
      <p class="bloco-sub">${t('fora_sub')}</p>
      <div class="chips">${SITES.pt.map((s) => link(s, termos.pt + ' receita')).join('')}${SITES.en.map((s) => link(s, termos.en + ' recipe')).join('')}</div>
    </aside>`;
  }

  // Lista que vai carregando sozinha conforme a pessoa rola (milhares de receitas, de várias fontes)
  function listaInfinita(exp, termos) {
    const el = document.getElementById('resultado');
    if (!el || !exp) return;
    const lang = window.I18N.atual();
    el.innerHTML = `
      <p class="contagem" id="contagem" aria-live="polite"></p>
      ${window.Fontes.temChaves() ? '' : `<p class="dica dica-chaves">${t('dica_chaves')}</p>`}
      <div class="grade" id="g-todas"></div>
      <div class="sentinela" id="sentinela">${carregando()}</div>
      ${sitesExternos(termos)}`;
    const grade = el.querySelector('#g-todas'); const sent = el.querySelector('#sentinela'); const cont = el.querySelector('#contagem');
    let ocupado = false;
    const perto = () => sent.getBoundingClientRect().top < innerHeight + 900;
    async function carregar() {
      if (ocupado || exp.terminou) return;
      ocupado = true;
      const novos = await exp.mais(48);
      if (!grade.isConnected) return; // a pessoa já mudou de página
      grade.insertAdjacentHTML('beforeend', novos.map(card).join(''));
      traduzirCards(grade);
      const n = exp.total.toLocaleString(lang);
      cont.textContent = grade.children.length ? t(exp.exato ? 'contagem' : 'contagem_mais', { n }) : '';
      ocupado = false;
      if (exp.terminou) {
        obs.disconnect();
        sent.innerHTML = grade.children.length ? `<p class="fim">${t('fim_lista')}</p>` : `<p class="vazio">${t('nenhuma')}</p>`;
      } else if (perto()) carregar();
    }
    const obs = new IntersectionObserver((es) => { if (es[0].isIntersecting) carregar(); }, { rootMargin: '900px 0px' });
    obs.observe(sent);
    carregar();
  }

  async function busca(q) {
    main.innerHTML = `<header class="cabeca-simples"><h1>“${esc(q)}”</h1></header><div id="resultado"></div>`;
    $('#campo-busca').value = q;
    listaInfinita(window.Fontes.buscar(q), { pt: q, en: q });
  }
  function favoritos() {
    const lista = Object.values(favs());
    main.innerHTML = `<header class="cabeca-simples"><h1>${t('salvas_t')}</h1></header>
      ${lista.length ? `<div class="grade">${lista.map(card).join('')}</div>` : `<p class="vazio">${t('salvas_vazio')}</p>`}`;
  }

  function sobre() {
    main.innerHTML = `<article class="sobre">
      <header class="cabeca-simples"><h1>${t('sobre_t')}</h1></header>
      ${t('sobre_p').map((p) => `<p>${esc(p)}</p>`).join('')}
    </article>`;
  }

  // Página "Compartilhe sua receita": formulário no próprio site; o envio termina no GitHub, já preenchido
  const LIMITE_LINK = 7500; // o GitHub recusa endereços com mais de ~8 mil caracteres
  function compartilhar() {
    const topo = (titulo) => `<header class="cabeca-simples"><h1>${titulo}</h1></header>`;
    if (!window.Fontes.podeEnviar()) {
      main.innerHTML = `<article class="sobre compartilhar">${topo(t('comp_t'))}<p class="aviso">${t('comp_sem_repo')}</p></article>`;
      return;
    }
    const d = JSON.parse(sessionStorage.getItem('rascunho') || '{}'); // o que já foi escrito não se perde ao sair da página
    const v = (k) => esc(d[k] || '');
    const numero = (k, min, max) => `<label class="campo">${t('f_' + k)}<input name="${k}" type="number" inputmode="numeric" min="${min}" max="${max}" value="${v(k)}"></label>`;
    main.innerHTML = `<article class="sobre compartilhar">${topo(t('comp_t'))}
      <p>${t('comp_p1')}</p>
      <form id="form-receita" class="form-receita">
        <label class="campo">${t('f_titulo')}<input name="titulo" required maxlength="100" value="${v('titulo')}" placeholder="${esc(t('f_titulo_ph'))}"></label>
        <label class="campo">${t('f_desc')}<textarea name="descricao" rows="2" maxlength="300" placeholder="${esc(t('f_desc_ph'))}">${v('descricao')}</textarea></label>
        <label class="campo">${t('f_cat')}<select name="categoria" required><option value="">${t('f_cat_ph')}</option>
          ${window.CATEGORIAS.map((c) => `<optgroup label="${esc(catNome(c))}">${c.subs.map((s) => {
            const valor = c.nome + ' / ' + s.nome;
            return `<option value="${esc(valor)}" ${d.categoria === valor ? 'selected' : ''}>${esc(subNome(s))}</option>`;
          }).join('')}</optgroup>`).join('')}</select></label>
        <label class="campo">${t('f_ing')}<small>${t('f_ing_dica')}</small><textarea name="ingredientes" rows="6" required placeholder="${esc(t('f_ing_ph'))}">${v('ingredientes')}</textarea></label>
        <label class="campo">${t('f_preparo')}<small>${t('f_preparo_dica')}</small><textarea name="preparo" rows="8" required placeholder="${esc(t('f_preparo_ph'))}">${v('preparo')}</textarea></label>
        <div class="campos-curtos">${numero('porcoes', 1, 200)}${numero('tempo', 1, 2880)}${numero('forno', 50, 300)}</div>
        <label class="campo campo-check"><input type="checkbox" required><span>${t('f_aut')}</span></label>
        <p class="dica">${t('comp_conta')}</p>
        <p class="form-erro" role="alert" hidden>${t('f_longa')}</p>
        <button class="btn primario">${t('f_continuar')}</button>
      </form></article>`;
    const form = $('#form-receita');
    const dados = () => Object.fromEntries(new FormData(form));
    form.oninput = () => sessionStorage.setItem('rascunho', JSON.stringify(dados()));
    form.onsubmit = (e) => {
      e.preventDefault();
      const link = window.Fontes.linkEnviar({ ...dados(), idioma: window.I18N.atual() });
      const longa = link.length > LIMITE_LINK;
      form.querySelector('.form-erro').hidden = !longa;
      if (longa) return;
      window.open(link, '_blank', 'noopener');
      main.innerHTML = `<article class="sobre compartilhar">${topo(t('f_fim_t'))}
        <ol class="comp-passos">${t('f_fim').map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
        <div class="linha">
          <a class="btn primario" href="${esc(link)}" target="_blank" rel="noopener">${t('f_abrir')}</a>
          <button class="btn" id="btn-editar">${t('f_voltar')}</button>
          <button class="btn btn-leve" id="btn-outra">${t('f_outra')}</button>
        </div></article>`;
      window.scrollTo(0, 0);
      $('#btn-editar').onclick = compartilhar;
      $('#btn-outra').onclick = () => { sessionStorage.removeItem('rascunho'); compartilhar(); };
    };
  }

  function naoEncontrado() { main.innerHTML = `<p class="vazio">${t('nao_existe')} <a href="#/">${t('voltar')}</a></p>`; }

  // ---------- Substituições ----------
  const indiceSub = window.SUBSTITUICOES
    .flatMap((s) => s.nomes.map((n) => ({ n: semAcento(n), s })))
    .sort((a, b) => b.n.length - a.n.length); // nomes longos primeiro ("creme de leite" antes de "leite")
  function acharSub(ingrediente) {
    const tx = ' ' + semAcento(ingrediente).replace(/[^a-z0-9 -]/g, ' ') + ' ';
    const hit = indiceSub.find(({ n }) => tx.includes(' ' + n + ' ') || tx.includes(' ' + n + 's '));
    return hit && hit.s.trocas.length ? hit.s : null; // entrada sem trocas = nome reservado, sem botão
  }
  // ingrediente: texto original (para achar a troca); mostrado: o texto que está na tela (pode estar traduzido)
  let subAberta = null;
  function abrirSub(ingrediente, mostrado) {
    const s = acharSub(ingrediente);
    subAberta = s;
    const desenhar = (ing, trocas) => {
      $('#sub-titulo').textContent = t('sem_ing', { i: ing.toLowerCase() });
      $('#sub-corpo').innerHTML = `<p class="sub-orig">${esc(t('pede', { i: mostrado || ingrediente }))}</p>
        <ul class="trocas">${trocas.map(([o, d]) => `<li><b>${esc(o)}</b><span>${esc(d)}</span></li>`).join('')}</ul>`;
    };
    desenhar(s.ing, s.trocas);
    $('#dlg-sub').showModal();
    // As sugestões estão escritas em português: traduz para o idioma do site
    const lang = window.I18N.atual();
    if (lang === 'pt') return;
    const textos = [s.ing, ...s.trocas.flat()];
    window.Traduzir.lote(textos, 'pt', lang).then((tr) => {
      if (subAberta !== s || !$('#dlg-sub').open || window.I18N.atual() !== lang) return;
      const trocas = s.trocas.map((_, i) => [tr[1 + i * 2], tr[2 + i * 2]]);
      desenhar(tr[0], trocas);
    }).catch(() => {}); // sem tradução, fica em português
  }

  // ---------- Escolher cronômetro ----------
  const rotuloPasso = (p, n) => t('passo_n', { n: n + 1 }) + ': ' + p.t.slice(0, 40) + (p.t.length > 40 ? '…' : '');
  function iniciarPasso(r, n) {
    const p = r.passos[n];
    C.iniciar({ rotulo: rotuloPasso(p, n), minutos: p.min, receita: r.titulo, receitaId: r.id, temp: p.temp });
  }
  function abrirTimer(r) {
    const passos = r.passos.map((p, n) => ({ p, n })).filter(({ p }) => p.min);
    $('#timer-passos').innerHTML = passos.length ? `<p class="dlg-rotulo">${t('dlg_timer_passos')}</p>
      <ul class="lista-timers">${passos.map(({ p, n }) => `<li><button class="opcao-timer" value="passo-${n}">
        <span class="ot-tempo">${fmtMin(p.min)}</span>
        <span class="ot-texto"><b>${t('passo_n', { n: n + 1 })}</b> ${esc(p.t)}</span>
        ${p.temp ? `<span class="ot-forno">${t('forno_a', { t: C.fmtTemp(p.temp) })}</span>` : ''}
      </button></li>`).join('')}</ul>` : '';
    $('#dlg-timer').showModal();
  }
  $('#dlg-timer').addEventListener('close', () => {
    const v = $('#dlg-timer').returnValue; const r = receitaAtual;
    if (!r || !v || v === 'cancel') return;
    if (v.startsWith('passo-')) return iniciarPasso(r, +v.slice(6));
    const m = parseFloat($('#timer-min').value);
    if (m > 0) C.iniciar({ rotulo: t('crono_avulso'), minutos: m, receita: r.titulo, receitaId: r.id });
  });

  // ---------- Termômetro do forno ----------
  // O termômetro é desenhado uma vez; depois só o mercúrio e a marca mudam (assim a transição fica suave)
  const TERMO_MAX = 300;
  const termoY = (c) => 172 - (Math.min(Math.max(c, 0), TERMO_MAX) / TERMO_MAX) * 156;
  function termometroSVG() {
    const marcas = [50, 100, 150, 200, 250].map((c) =>
      `<line x1="54" x2="62" y1="${termoY(c)}" y2="${termoY(c)}"/><text x="68" y="${termoY(c) + 4}">${C.fmtTemp(c).replace(' ', '')}</text>`).join('');
    return `<svg viewBox="0 0 120 212" class="termometro" role="img">
      <rect x="28" y="10" width="24" height="170" rx="12" class="tubo"/>
      <rect x="34" y="16" width="12" height="164" rx="6" class="mercurio" style="transform: scaleY(0)"/>
      <circle cx="40" cy="188" r="19" class="bulbo"/>
      <g class="alvo-g"><path d="M14 -6 L24 0 L14 6Z" class="alvo"/><line x1="24" x2="56" y1="0" y2="0" class="alvo-linha"/></g>
      <g class="escala">${marcas}</g>
    </svg>`;
  }
  function moverTermometro(box, atual, alvo) {
    const area = box.querySelector('.forno-svg');
    if (!area.firstElementChild || area.dataset.unidade !== C.fmtTemp(0)) { area.innerHTML = termometroSVG(); area.dataset.unidade = C.fmtTemp(0); }
    const svg = area.firstElementChild;
    svg.setAttribute('aria-label', C.fmtTemp(atual));
    svg.querySelector('.mercurio').style.transform = `scaleY(${((180 - termoY(atual)) / 164).toFixed(3)})`;
    svg.querySelector('.alvo-g').style.transform = `translateY(${termoY(alvo)}px)`;
  }
  function atualizarTermometro(r) {
    const box = document.getElementById('forno-box');
    if (!box) return;
    const f = C.infoForno();
    box.dataset.status = f.ligado ? f.status : 'desligado';
    // Enquanto o forno não é ligado, o termômetro fica vazio e só mostra a temperatura pedida
    moverTermometro(box, f.ligado ? f.atual : 0, f.ligado ? f.alvo : r.forno.temp);
    const leitura = box.querySelector('.forno-leitura');
    leitura.hidden = !f.ligado;
    if (f.ligado) {
      leitura.querySelector('.forno-atual').textContent = C.fmtTemp(f.atual);
      const st = leitura.querySelector('.forno-status');
      st.textContent = f.status === 'pronto' ? t('st_pronto') : t(f.status === 'aquecendo' ? 'st_aquecendo' : 'st_baixando', { n: f.restanteMin });
      st.dataset.status = f.status;
    }
    const btn = box.querySelector('[data-forno]');
    btn.textContent = f.ligado ? t('desligar_forno') : t('ligar_forno', { t: C.fmtTemp(r.forno.temp) });
    btn.dataset.forno = f.ligado ? 'off' : 'on';
    btn.classList.toggle('primario', !f.ligado);
  }

  // ---------- Tradução automática para o idioma do site ----------
  // Títulos dos cards em outro idioma são traduzidos em lote, depois de aparecerem
  function traduzirCards(raiz) {
    const lang = window.I18N.atual();
    const porIdioma = {};
    raiz.querySelectorAll('.card:not([data-trad])').forEach((a) => {
      a.dataset.trad = '1';
      if (a.dataset.idioma && a.dataset.idioma !== lang) (porIdioma[a.dataset.idioma] = porIdioma[a.dataset.idioma] || []).push(a.querySelector('h3'));
    });
    Object.entries(porIdioma).forEach(([de, h3s]) => {
      window.Traduzir.lote(h3s.map((h) => h.textContent), de, lang)
        .then((tr) => { if (window.I18N.atual() === lang) h3s.forEach((h, i) => { h.title = h.textContent; h.textContent = tr[i]; }); })
        .catch(() => {});
    });
  }

  // Título, ingredientes e passos da receita aberta; o botão alterna com o texto original
  async function traduzirReceita(r, lang) {
    const status = $('#trad-status');
    const nos = [main.querySelector('.r-titulo h1'), ...main.querySelectorAll('.r-descricao'), ...main.querySelectorAll('.ingredientes label span'), ...main.querySelectorAll('.passos li > p')];
    const originais = nos.map((n) => n.textContent);
    status.hidden = false; status.textContent = t('traduzindo');
    try {
      const traduzidos = await window.Traduzir.lote(originais, r.idioma, lang);
      if (receitaAtual !== r) return; // a pessoa saiu da receita
      let mostrandoTraducao = true;
      const aplicar = () => nos.forEach((n, i) => { n.textContent = mostrandoTraducao ? traduzidos[i] : originais[i]; });
      aplicar();
      status.innerHTML = `<button type="button" class="btn btn-leve" id="btn-original">${t('ver_original')}</button>`;
      $('#btn-original').onclick = (e) => {
        mostrandoTraducao = !mostrandoTraducao; aplicar();
        e.currentTarget.textContent = t(mostrandoTraducao ? 'ver_original' : 'ver_traducao');
      };
    } catch (e) {
      if (receitaAtual === r) status.textContent = t('trad_falhou');
    }
  }

  // ---------- Página da receita ----------
  async function receita(id) {
    main.innerHTML = carregando();
    let r;
    try { r = await window.Fontes.receita(id); } catch (e) { r = null; }
    if (!r) return naoEncontrado();
    receitaAtual = r;
    const cat = window.CATEGORIAS.find((c) => c.id === r.cat);
    const sub = cat && cat.subs.find((s) => s.id === r.sub);
    const fav = !!favs()[r.id];
    const lang = window.I18N.atual();
    const temTempo = r.passos.some((p) => p.min);
    const fatos = [
      r.tempo && [t('tempo'), fmtMin(r.tempo)],
      r.porcoes && [t('rende'), t('porcoes', { n: r.porcoes })],
      r.dificuldade && [t('dificuldade'), t('dif' + r.dificuldade)],
      [t('forno'), r.forno ? C.fmtTemp(r.forno.temp) : t('nao_usa')],
      r.area && [t('origem'), r.area],
    ].filter(Boolean);
    const credito = { wikibooks: t('credito_wb'), edamam: t('credito_ed'), acervo: t('credito_rn'), comunidade: esc(t('credito_cm', { a: r.autor || '' })) }[r.fonte];
    const aviso = [r.fonte === 'comunidade' ? (r.idioma !== lang ? t('aviso_cm') : '') : r.idioma === 'en' && lang !== 'en' ? t('aviso_en') : (r.idioma !== lang ? t('aviso_pt') : ''), credito].filter(Boolean).join(' ');
    const nomeFonte = r.linkNome || (r.link ? new URL(r.link).hostname.replace(/^www\./, '') : '');

    main.innerHTML = `
      <article class="receita">
        <header class="r-topo">
          <div class="r-foto">${!r.img
            ? `<div class="card-texto r-texto"><span class="ct-letra" aria-hidden="true">${esc((r.titulo || '?').trim().charAt(0))}</span><span class="ct-ing">${esc(r.resumo || '')}</span></div>`
            : `<img src="${esc(r.img)}" alt="">`}</div>
          <div class="r-titulo">
            <nav class="trilha"><a href="#/">${t('inicio')}</a>${cat ? ` / <a href="#/cat/${cat.id}">${esc(catNome(cat))}</a>` : ''}${sub ? ` / <a href="#/cat/${cat.id}/${sub.id}">${esc(subNome(sub))}</a>` : ''}</nav>
            <h1>${esc(r.titulo)}</h1>
            ${r.descricao ? `<p class="r-descricao">${esc(r.descricao)}</p>` : ''}
            <dl class="fatos">${fatos.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
            ${aviso ? `<p class="aviso">${aviso}</p>` : ''}
            <p class="trad-status" id="trad-status" hidden></p>
            <div class="linha">
              <button class="btn primario btn-timer" id="btn-timer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/></svg>${t('iniciar_crono')}
              </button>
              <button class="btn" id="btn-fav" aria-pressed="${fav}">${fav ? t('salva') : t('salvar')}</button>
              ${r.link ? `<a class="btn btn-leve" href="${esc(r.link)}" target="_blank" rel="noopener">${t('fonte')}</a>` : ''}
            </div>
          </div>
        </header>

        ${r.forno ? `
        <section class="forno" id="forno-box" aria-label="${t('forno')}">
          <div class="forno-svg"></div>
          <div class="forno-info">
            <h2>${t('forno')}</h2>
            <p>${t('forno_pede', { t: C.fmtTemp(r.forno.temp), n: C.nivel(r.forno.temp) })}</p>
            ${r.forno.estimado ? `<p class="dica">${t('forno_estimado')}</p>` : ''}
            <p class="forno-leitura" hidden><span class="forno-atual"></span><span class="forno-status"></span></p>
            <div class="linha forno-botoes">
              <button class="btn primario" data-forno="on"></button>
              ${temTempo ? `<button class="btn btn-timer" data-abrir-timer>${t('iniciar_crono')}</button>` : ''}
            </div>
            <p class="dica">${t('forno_dica')}</p>
          </div>
        </section>` : ''}

        <div class="r-colunas">
          <section class="r-ingredientes">
            <h2>${t('ingredientes')}</h2>
            <ul class="ingredientes">
              ${r.ingredientes.map((i, n) => `<li><label><input type="checkbox"><span>${esc(i)}</span></label>
                ${acharSub(i) ? `<button class="trocar" data-ing="${n}">${t('nao_tenho')}</button>` : ''}</li>`).join('')}
            </ul>
          </section>
          <section class="r-preparo">
            <h2>${t('preparo')}</h2>
            ${!r.passos.length && r.link ? `<p>${t('preparo_fora')}</p>
              <a class="btn primario" href="${esc(r.link)}" target="_blank" rel="noopener">${esc(t('ver_preparo', { s: nomeFonte }))}</a>` : ''}
            <ol class="passos">
              ${r.passos.map((p, n) => `<li>
                <p>${esc(p.t)}</p>
                ${p.temp || p.min ? `<div class="linha">
                  ${p.min ? `<button class="btn timer-btn" data-passo="${n}">${t('iniciar_x', { x: fmtMin(p.min) })}</button>` : ''}
                  ${p.temp ? `<span class="temp-passo">${t('forno_a', { t: C.fmtTemp(p.temp) })}</span>` : ''}
                </div>` : ''}</li>`).join('')}
            </ol>
          </section>
        </div>
      </article>`;

    $('#btn-fav').onclick = (e) => { const s = alternarFav(r); e.target.textContent = s ? t('salva') : t('salvar'); e.target.setAttribute('aria-pressed', s); };
    $('#btn-timer').onclick = () => abrirTimer(r);
    main.querySelectorAll('[data-abrir-timer]').forEach((b) => (b.onclick = () => abrirTimer(r)));
    main.querySelectorAll('.trocar').forEach((b) => (b.onclick = () => abrirSub(r.ingredientes[+b.dataset.ing], b.closest('li').querySelector('label span').textContent)));
    main.querySelectorAll('.timer-btn').forEach((b) => (b.onclick = () => iniciarPasso(r, +b.dataset.passo)));
    if (r.forno) {
      $('#forno-box [data-forno]').onclick = (e) => (e.currentTarget.dataset.forno === 'off' ? C.desligarForno() : C.ligarForno(r.forno.temp));
      atualizarTermometro(r);
      pararTermometro = C.aoAtualizar(() => atualizarTermometro(r));
    }
    if (r.idioma && r.idioma !== lang) traduzirReceita(r, lang);
  }

  // ---------- Rotas ----------
  async function rotear() {
    if (pararTermometro) { pararTermometro(); pararTermometro = null; }
    receitaAtual = null;
    const [caminho, qs] = location.hash.replace(/^#/, '').split('?');
    const partes = caminho.split('/').filter(Boolean).map(decodeURIComponent);
    marcarCategoriaAtual();
    if (partes[0] !== 'busca') $('#campo-busca').value = '';
    window.scrollTo(0, 0);
    animarEntrada(!partes.length && primeiraVisita);
    if (!partes.length) return inicio();
    if (partes[0] === 'cat') return categoria(partes[1], partes[2]);
    if (partes[0] === 'r') return receita(partes[1]);
    if (partes[0] === 'busca') return busca(new URLSearchParams(qs).get('q') || '');
    if (partes[0] === 'favoritos') return favoritos();
    if (partes[0] === 'sobre') return sobre();
    if (partes[0] === 'compartilhar') return compartilhar();
    naoEncontrado();
  }
  window.addEventListener('hashchange', rotear);

  $('#form-busca').onsubmit = (e) => {
    e.preventDefault();
    const q = $('#campo-busca').value.trim();
    if (q) location.hash = '#/busca?q=' + encodeURIComponent(q);
  };

  $('#btn-topo').onclick = () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

  // ---------- Ajustes ----------
  $('#btn-config').onclick = () => {
    abrirMenu(false);
    $('#cfg-tema').value = localStorage.getItem('tema') || 'claro';
    $('#cfg-texto').value = localStorage.getItem('texto') || 'normal';
    $('#cfg-unidade').value = localStorage.getItem('unidade') || 'C';
    $('#cfg-tela').checked = localStorage.getItem('telaLigada') === '1';
    $('#dlg-config').showModal();
  };
  $('#dlg-config').addEventListener('close', () => {
    if ($('#dlg-config').returnValue !== 'ok') return;
    localStorage.setItem('tema', $('#cfg-tema').value);
    localStorage.setItem('texto', $('#cfg-texto').value);
    localStorage.setItem('unidade', $('#cfg-unidade').value);
    localStorage.setItem('telaLigada', $('#cfg-tela').checked ? '1' : '0');
    document.documentElement.dataset.tema = $('#cfg-tema').value;
    document.documentElement.dataset.texto = $('#cfg-texto').value;
    manterTelaLigada();
    rotear();
  });

  // Manter a tela ligada enquanto cozinha (o celular não apaga no meio da receita)
  let travaTela = null;
  async function manterTelaLigada() {
    const quer = localStorage.getItem('telaLigada') === '1';
    if (!quer) { if (travaTela) { travaTela.release().catch(() => {}); travaTela = null; } return; }
    if (travaTela || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
    try {
      travaTela = await navigator.wakeLock.request('screen');
      travaTela.addEventListener('release', () => { travaTela = null; });
    } catch (e) { travaTela = null; }
  }
  document.addEventListener('visibilitychange', manterTelaLigada);
  manterTelaLigada();

  // ---------- App instalável (PWA) ----------
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');

  // ---------- Abertura com o logo ----------
  // O logo aparece por pouco mais de um segundo (ou até um toque) e some revelando o site.
  (function abertura() {
    const tela = $('#abertura');
    if (!tela) return;
    const encerrar = () => {
      if (tela.classList.contains('saindo')) return;
      tela.classList.add('saindo');
      document.documentElement.classList.remove('abrindo');
      setTimeout(() => tela.remove(), 460);
    };
    const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(encerrar, reduzir ? 700 : 1700);
    tela.addEventListener('click', encerrar);
  })();

  aplicarTextos();
  C.render();
  rotear();
})();
