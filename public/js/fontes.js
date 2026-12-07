// Fontes de receitas: base própria + TheMealDB (grátis) + Spoonacular (opcional, com chave).
// Todas são convertidas para o mesmo formato:
// { id, fonte, idioma, titulo, cat, sub, tempo, porcoes, dificuldade, img, forno, ingredientes[], passos[{t,min,temp}], link }
(function () {
  const MDB = 'https://www.themealdb.com/api/json/v1/1/';
  const SPOON = 'https://api.spoonacular.com/';
  const cache = new Map();

  const semAcento = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  // Termos em português -> inglês, para buscar na API internacional
  const PT_EN = {
    frango: 'chicken', galinha: 'chicken', carne: 'beef', boi: 'beef', porco: 'pork', suino: 'pork', lombo: 'pork',
    cordeiro: 'lamb', peixe: 'fish', salmao: 'salmon', atum: 'tuna', bacalhau: 'cod', camarao: 'prawn',
    massa: 'pasta', macarrao: 'pasta', espaguete: 'spaghetti', lasanha: 'lasagne', nhoque: 'gnocchi', risoto: 'risotto',
    bolo: 'cake', torta: 'pie', chocolate: 'chocolate', sopa: 'soup', salada: 'salad', arroz: 'rice', ovo: 'egg',
    batata: 'potato', queijo: 'cheese', feijao: 'beans', cogumelo: 'mushroom', pudim: 'pudding', panqueca: 'pancake',
    biscoito: 'biscuit', torta_de_maca: 'apple pie', maca: 'apple', banana: 'banana', curry: 'curry', hamburguer: 'burger',
    // espanhol
    pollo: 'chicken', res: 'beef', ternera: 'beef', cerdo: 'pork', cordero: 'lamb', pescado: 'fish', bacalao: 'cod', camaron: 'prawn', camarones: 'prawn',
    gamba: 'prawn', gambas: 'prawn', espagueti: 'spaghetti', lasana: 'lasagne', pastel: 'cake', tarta: 'pie', ensalada: 'salad', huevo: 'egg',
    papa: 'potato', patata: 'potato', queso: 'cheese', frijoles: 'beans', champinon: 'mushroom', hongos: 'mushroom', panqueque: 'pancake', pavo: 'turkey', pato: 'duck', galleta: 'biscuit',
  };
  function traduzBusca(q) {
    const palavras = semAcento(q).split(/\s+/).filter(Boolean);
    return palavras.map((p) => PT_EN[p] || PT_EN[p.replace(/s$/, '')] || p).join(' ');
  }

  async function getJSON(url) {
    if (cache.has(url)) return cache.get(url);
    // tempo-limite: uma fonte travada não pode segurar a página
    const r = await fetch(url, { signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined });
    if (!r.ok) throw new Error('Falha ao buscar receitas (' + r.status + ')');
    const j = await r.json();
    cache.set(url, j);
    return j;
  }

  // ---------- Leitura de tempo e temperatura em textos (para receitas da internet) ----------
  const fParaC = (f) => Math.round(((f - 32) * 5) / 9 / 5) * 5;
  const GAS = { 1: 140, 2: 150, 3: 170, 4: 180, 5: 190, 6: 200, 7: 220, 8: 230, 9: 240 };

  function extrairTemp(texto) {
    let m = texto.match(/(\d{2,3})\s*(?:°|º|degrees?\s*)?\s*([CF])\b/i);
    if (m) {
      const n = +m[1];
      return m[2].toUpperCase() === 'F' ? fParaC(n) : n;
    }
    m = texto.match(/gas(?:\s*mark)?\s*(\d)/i);
    if (m && GAS[m[1]]) return GAS[m[1]];
    m = texto.match(/(\d{3})\s*(?:°|º|degrees?|graus|grados)/i); // "180°" ou "350 degrees" sem unidade
    if (m) { const n = +m[1]; return n > 260 ? fParaC(n) : n; }
    // "oven to 350", "forno a 180"
    m = texto.match(/(?:oven|forno|horno)[^.\d]{0,25}?(\d{3})\b/i);
    if (m) { const n = +m[1]; if (n >= 90 && n <= 550) return n > 260 ? fParaC(n) : n; }
    if (/(?:moderate|medium)\s+oven|forno\s+m[eé]dio|horno\s+medio/i.test(texto)) return 180;
    if (/hot\s+oven|forno\s+alto|horno\s+caliente/i.test(texto)) return 220;
    if (/(?:slow|low)\s+oven|forno\s+baixo|horno\s+bajo/i.test(texto)) return 150;
    return undefined;
  }
  function extrairMin(texto) {
    const m = texto.match(/(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|to|a)\s*(\d+(?:[.,]\d+)?))?\s*(hours?|hrs?|h\b|minutes?|mins?|minutos?)/i);
    if (!m) return undefined;
    const n = parseFloat((m[2] || m[1]).replace(',', '.'));
    return /^h/i.test(m[3]) ? Math.round(n * 60) : Math.round(n);
  }
  function passosDeTexto(texto) {
    texto = texto || '';
    return texto
      .split(/\n/.test(texto) ? /\r?\n+/ : /(?<=\.)\s+(?=[A-Z])/)
      .map((s) => s.replace(/^\s*(step\s*\d+[:.]?|\d+[.)])\s*/i, '').trim())
      .filter((s) => s.length > 3)
      .map((t) => {
        const p = { t };
        const min = extrairMin(t); if (min && min <= 600) p.min = min;
        const temp = extrairTemp(t); if (temp && temp >= 90 && temp <= 300) p.temp = temp;
        return p;
      });
  }
  function fornoDosPassos(passos) {
    const temps = passos.map((p) => p.temp).filter(Boolean);
    if (temps.length) return { temp: temps[0], modo: 'convencional' };
    // a receita vai ao forno mas não diz a temperatura: usa 180 °C (forno médio) como ponto de partida
    const usaForno = passos.some((p) => /\b(oven|bake[sd]?|baking|roast(?:ed|ing)?|broil|forno|assar|asse|assado|horno|hornear|hornea)\b/i.test(p.t));
    return usaForno ? { temp: 180, modo: 'convencional', estimado: true } : null;
  }

  // ---------- Base própria ----------
  const locais = [...window.RECEITAS_LOCAIS, ...(window.RECEITAS_EXTRA || [])].map((r) => ({ ...r, fonte: 'local', idioma: 'pt' }));

  function buscarLocais(q) {
    const t = semAcento(q);
    return locais.filter((r) => semAcento(r.titulo + ' ' + r.ingredientes.join(' ')).includes(t));
  }

  // ---------- TheMealDB ----------
  function mdbCard(m) {
    return { id: 'mdb-' + m.idMeal, fonte: 'mealdb', idioma: 'en', titulo: m.strMeal, img: m.strMealThumb };
  }
  function mdbCompleta(m) {
    const ingredientes = [];
    for (let i = 1; i <= 20; i++) {
      const ing = (m['strIngredient' + i] || '').trim();
      if (ing) ingredientes.push(((m['strMeasure' + i] || '').trim() + ' ' + ing).trim());
    }
    const passos = passosDeTexto(m.strInstructions);
    const [cat, sub] = window.MDB_PARA_CATEGORIA[m.strCategory] || [];
    return {
      ...mdbCard(m), cat, sub, area: m.strArea, ingredientes, passos,
      forno: fornoDosPassos(passos), link: m.strSource || m.strYoutube || null,
      tempo: passos.reduce((s, p) => s + (p.min || 0), 0) || null,
    };
  }
  async function mdbPorCategoria(catsMdb, kw) {
    const listas = await Promise.all(catsMdb.map((c) => getJSON(MDB + 'filter.php?c=' + encodeURIComponent(c)).catch(() => ({ meals: [] }))));
    const vistos = new Set();
    let itens = [];
    listas.forEach((l) => (l.meals || []).forEach((m) => { if (!vistos.has(m.idMeal)) { vistos.add(m.idMeal); itens.push(mdbCard(m)); } }));
    if (kw && kw.length) itens = itens.filter((c) => kw.some((k) => c.titulo.toLowerCase().includes(k)));
    return itens;
  }
  async function mdbBuscar(q) {
    const termo = traduzBusca(q);
    const [porNome, porIng] = await Promise.all([
      getJSON(MDB + 'search.php?s=' + encodeURIComponent(termo)).catch(() => ({})),
      getJSON(MDB + 'filter.php?i=' + encodeURIComponent(termo.replace(/\s+/g, '_'))).catch(() => ({})),
    ]);
    const mapa = new Map();
    (porNome.meals || []).forEach((m) => mapa.set(m.idMeal, mdbCard(m)));
    (porIng.meals || []).forEach((m) => mapa.has(m.idMeal) || mapa.set(m.idMeal, mdbCard(m)));
    return [...mapa.values()];
  }
  async function mdbAleatorias(n) {
    const rs = await Promise.all(Array.from({ length: n }, () => fetch(MDB + 'random.php').then((r) => r.json()).catch(() => null)));
    const mapa = new Map();
    rs.forEach((r) => r && r.meals && mapa.set(r.meals[0].idMeal, mdbCard(r.meals[0])));
    return [...mapa.values()];
  }

  // ---------- Spoonacular (opcional) ----------
  const chaveSpoon = () => localStorage.getItem('spoonKey') || '';
  function spoonCompleta(r) {
    const passos = [];
    (r.analyzedInstructions || []).forEach((bloco) => bloco.steps.forEach((s) => {
      const p = { t: s.step };
      if (s.length && s.length.number) p.min = s.length.unit.startsWith('h') ? s.length.number * 60 : s.length.number;
      else { const m = extrairMin(s.step); if (m) p.min = m; }
      const temp = extrairTemp(s.step); if (temp) p.temp = temp;
      passos.push(p);
    }));
    if (!passos.length && r.instructions) passos.push(...passosDeTexto(r.instructions.replace(/<[^>]+>/g, '\n')));
    return {
      id: 'sp-' + r.id, fonte: 'spoon', idioma: 'en', titulo: r.title, img: r.image,
      tempo: r.readyInMinutes, porcoes: r.servings,
      ingredientes: (r.extendedIngredients || []).map((i) => i.original),
      passos, forno: fornoDosPassos(passos), link: r.sourceUrl,
    };
  }
  const passoDe = (t) => {
    const p = { t };
    const min = extrairMin(t); if (min && min <= 600) p.min = min;
    const temp = extrairTemp(t); if (temp && temp >= 90 && temp <= 300) p.temp = temp;
    return p;
  };

  // =====================================================================
  // Fontes paginadas: cada uma é uma função (cursor) => { itens, proximo, total? }
  // "proximo" null = acabou. Assim dá para ir carregando milhares aos poucos.
  // =====================================================================

  // ---------- Spoonacular (com chave; até 1.000 resultados por termo) ----------
  function spoonPaginas(termo) {
    return async (offset = 0) => {
      const k = chaveSpoon(); if (!k) return { itens: [], proximo: null };
      const j = await getJSON(SPOON + 'recipes/complexSearch?number=100&offset=' + offset + '&query=' + encodeURIComponent(termo) + '&apiKey=' + encodeURIComponent(k));
      const itens = (j.results || []).map((r) => ({ id: 'sp-' + r.id, fonte: 'spoon', idioma: 'en', titulo: r.title, img: r.image }));
      const limite = Math.min(j.totalResults || 0, 1000);
      return { itens, proximo: offset + 100 < limite ? offset + 100 : null, total: limite };
    };
  }

  // ---------- Wikibooks Cookbook (sem chave, licença livre CC BY-SA) ----------
  const WB = 'https://en.wikibooks.org/w/api.php?format=json&formatversion=2&origin=*&';
  const WB_IMG = '&prop=pageimages&piprop=thumbnail&pithumbsize=480';
  const wbCard = (p) => {
    const titulo = p.title.replace(/^Cookbook:/, '');
    return { id: 'wb-' + encodeURIComponent(titulo), fonte: 'wikibooks', idioma: 'en', titulo, img: p.thumbnail ? p.thumbnail.source : null };
  };
  function wbPaginas(categoria) {
    return async (cont) => {
      const j = await getJSON(WB + 'action=query&generator=categorymembers&gcmnamespace=102&gcmlimit=50' + WB_IMG
        + '&gcmtitle=' + encodeURIComponent(categoria) + (cont ? '&gcmcontinue=' + encodeURIComponent(cont) : ''));
      return { itens: ((j.query && j.query.pages) || []).map(wbCard), proximo: j.continue ? j.continue.gcmcontinue : null };
    };
  }
  function wbBuscaPaginas(termo) {
    return async (offset = 0) => {
      const j = await getJSON(WB + 'action=query&generator=search&gsrnamespace=102&gsrlimit=50&gsroffset=' + offset + WB_IMG
        + '&gsrsearch=' + encodeURIComponent(termo + ' incategory:Recipes'));
      const pages = ((j.query && j.query.pages) || []).sort((a, b) => a.index - b.index);
      return { itens: pages.map(wbCard), proximo: j.continue ? j.continue.gsroffset : null };
    };
  }
  async function wbTotal(categorias) {
    if (!categorias.length) return 0;
    const j = await getJSON(WB + 'action=query&prop=categoryinfo&titles=' + encodeURIComponent(categorias.join('|')));
    return ((j.query && j.query.pages) || []).reduce((s, p) => s + ((p.categoryinfo && p.categoryinfo.pages) || 0), 0);
  }
  async function wbCompleta(id) {
    const titulo = decodeURIComponent(id.slice(3));
    const j = await getJSON(WB + 'action=parse&prop=text&redirects=1&page=' + encodeURIComponent('Cookbook:' + titulo));
    if (!j.parse) return null;
    const doc = new DOMParser().parseFromString(j.parse.text, 'text/html');
    doc.querySelectorAll('.mw-editsection, sup.reference, style, script, .mw-collapsible').forEach((e) => e.remove());
    const raiz = doc.querySelector('.mw-parser-output') || doc.body;
    let porcoes; let tempo; let img;
    const info = raiz.querySelector('table.infobox');
    if (info) {
      info.querySelectorAll('tr').forEach((tr) => {
        const k = (tr.querySelector('th') || {}).textContent; const v = (tr.querySelector('td') || {}).textContent;
        if (!k || !v) return;
        if (/^serving/i.test(k.trim())) porcoes = parseInt(v, 10) || undefined;
        if (/^time/i.test(k.trim())) tempo = extrairMin(v);
      });
      const im = info.querySelector('img'); if (im) img = im.getAttribute('src');
    }
    if (!img) { const im = raiz.querySelector('figure img, .thumb img'); if (im) img = im.getAttribute('src'); }
    if (img && img.startsWith('//')) img = 'https:' + img;
    const ingredientes = []; const textos = []; let secao = '';
    [...raiz.children].forEach((el) => {
      if (el.matches('.mw-heading2, h2')) { secao = el.textContent.trim().toLowerCase(); return; }
      if (el.matches('.mw-heading, h3, h4')) return;
      if (/ingredient/.test(secao) && el.matches('ul, ol')) el.querySelectorAll('li').forEach((li) => ingredientes.push(li.textContent.trim()));
      else if (/procedure|direction|method|preparation|instruction|steps/.test(secao)) {
        if (el.matches('ol, ul')) el.querySelectorAll(':scope > li').forEach((li) => textos.push(li.textContent.trim()));
        else if (el.matches('p') && el.textContent.trim()) textos.push(el.textContent.trim());
      }
    });
    const passos = textos.filter((s) => s.length > 3).map(passoDe);
    return {
      id, fonte: 'wikibooks', idioma: 'en', titulo, img, porcoes, tempo: tempo || null, ingredientes, passos,
      forno: fornoDosPassos(passos), link: 'https://en.wikibooks.org/wiki/' + encodeURIComponent(('Cookbook:' + titulo).replace(/ /g, '_')),
    };
  }

  // ---------- Edamam (com chave; mais de 2 milhões de receitas) ----------
  // A Edamam entrega ingredientes, foto e tempo; o modo de preparo fica no site original (regra da própria Edamam).
  const EDAMAM = 'https://api.edamam.com/api/recipes/v2';
  const chaveEd = () => ({ id: localStorage.getItem('edamamId') || '', key: localStorage.getItem('edamamKey') || '' });
  const edCache = new Map();
  async function edGet(url) {
    if (cache.has(url)) return cache.get(url);
    const r = await fetch(url, { headers: { 'Edamam-Account-User': 'receita-app' } });
    if (!r.ok) throw new Error('Edamam ' + r.status);
    const j = await r.json(); cache.set(url, j); return j;
  }
  function edCompleta(r) {
    const c = {
      id: 'ed-' + r.uri.split('#recipe_')[1], fonte: 'edamam', idioma: 'en', titulo: r.label,
      img: (r.images && r.images.REGULAR && r.images.REGULAR.url) || r.image,
      tempo: r.totalTime || null, porcoes: r.yield ? Math.round(r.yield) : undefined,
      ingredientes: r.ingredientLines || [], passos: [], forno: null, link: r.url, linkNome: r.source,
    };
    edCache.set(c.id, c);
    return c;
  }
  const edAuth = () => { const { id, key } = chaveEd(); return '&app_id=' + encodeURIComponent(id) + '&app_key=' + encodeURIComponent(key); };
  function edPaginas(termo) {
    return async (url) => {
      const { id, key } = chaveEd(); if (!id || !key) return { itens: [], proximo: null };
      const j = await edGet(url || EDAMAM + '?type=public&q=' + encodeURIComponent(termo) + edAuth());
      const itens = (j.hits || []).map((h) => { const c = edCompleta(h.recipe); return { id: c.id, fonte: 'edamam', idioma: 'en', titulo: c.titulo, img: c.img, tempo: c.tempo }; });
      return { itens, proximo: (j._links && j._links.next && j._links.next.href) || null, total: j.count };
    };
  }

  // ---------- Acervo aberto RecipeNLG (2,1 milhões de receitas, sem chave, via Hugging Face) ----------
  // Cada linha é um texto: "Título\n\nIngredients:\n- ...\n\nDirections:\n- ...". Não tem foto.
  const HF = 'https://datasets-server.huggingface.co/';
  const RN = 'dataset=corbt%2Fall-recipes&config=default&split=train';
  const rnCache = new Map();
  function rnLer(texto, idx) {
    const [cabeca, ...resto] = String(texto || '').split(/\n\s*\nIngredients:\s*\n/i);
    const [ingTxt = '', dirTxt = ''] = resto.join('\n').split(/\n\s*\nDirections:\s*\n/i);
    const itens = (s) => s.split('\n').map((l) => l.replace(/^\s*-\s*/, '').trim()).filter(Boolean);
    const ingredientes = itens(ingTxt);
    const passos = itens(dirTxt).map(passoDe);
    const c = {
      id: 'rn-' + idx, fonte: 'acervo', idioma: 'en', titulo: cabeca.trim(), img: null, ingredientes, passos,
      forno: fornoDosPassos(passos), tempo: passos.reduce((s, p) => s + (p.min || 0), 0) || null,
      resumo: ingredientes.slice(0, 4).map((i) => i.replace(/^[\d\s/.,½¼¾-]+(?:(?:c|cup|cups|tbsp|tsp|tablespoons?|teaspoons?|oz|lb|lbs|pounds?|ounces?|pkg|can|cans|g|kg|ml|l)\.?\s+)?(?:of\s+)?/i, '').split(',')[0]).join(', '),
    };
    rnCache.set(c.id, c);
    return c;
  }
  function rnPaginas(termo) {
    return async (offset = 0) => {
      const j = await getJSON(HF + 'search?' + RN + '&query=' + encodeURIComponent(termo) + '&offset=' + offset + '&length=100');
      const itens = (j.rows || []).map((r) => {
        const c = rnLer(r.row.input, r.row_idx);
        return { id: c.id, fonte: 'acervo', idioma: 'en', titulo: c.titulo, img: null, resumo: c.resumo, tempo: c.tempo, forno: c.forno };
      });
      const total = j.num_rows_total || 0;
      return { itens, proximo: offset + 100 < total ? offset + 100 : null, total };
    };
  }
  async function rnCompleta(id) {
    if (rnCache.has(id)) return rnCache.get(id);
    const j = await getJSON(HF + 'rows?' + RN + '&offset=' + id.slice(3) + '&length=1');
    return j.rows && j.rows[0] ? rnLer(j.rows[0].row.input, j.rows[0].row_idx) : null;
  }

  // ---------- Receitas da comunidade (enviadas pelo formulário do GitHub e aprovadas) ----------
  // Cada receita é uma "issue" do repositório; só entram as que têm o rótulo "aprovada".
  const gh = () => (window.CONFIG && window.CONFIG.github) || {};
  const ghPronto = () => !!(gh().dono && gh().repositorio);
  let comunidadeP = null;
  function categoriaPorNome(txt) { // "Carnes / Carne bovina"
    const [c, s] = String(txt || '').split('/').map((x) => semAcento(x.trim()));
    const cat = window.CATEGORIAS.find((k) => semAcento(k.nome) === c);
    if (!cat) return [undefined, undefined];
    const sub = cat.subs.find((x) => semAcento(x.nome) === s) || cat.subs[0];
    return [cat.id, sub.id];
  }
  function lerIssue(issue) {
    const campos = {};
    String(issue.body || '').split(/^###\s+/m).slice(1).forEach((bloco) => {
      const [rotulo, ...resto] = bloco.split('\n');
      campos[semAcento(rotulo.trim())] = resto.join('\n').trim().replace(/^_No response_$/i, '');
    });
    const campo = (inicio) => { const k = Object.keys(campos).find((x) => x.startsWith(inicio)); return k ? campos[k] : ''; };
    const linhas = (s) => s.split('\n').map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, '').trim()).filter((l) => l && !ehImagem(l));
    const [cat, sub] = categoriaPorNome(campo('categoria'));
    const foto = campo('foto');
    // a foto pode ter sido solta em qualquer ponto do texto, não só no fim
    const imagem = (s) => s.match(/!\[[^\]]*\]\((\S+?)\)/) || s.match(/<img[^>]+src="([^"]+)"/);
    const ehImagem = (l) => !!imagem(l);
    const mImg = imagem(String(issue.body || '')) || foto.match(/(https:\/\/\S+)/);
    const idioma = campo('idioma').toLowerCase();
    const passos = linhas(campo('modo de preparo')).map(passoDe);
    const tempForno = parseInt(campo('temperatura do forno'), 10);
    return {
      id: 'cm-' + issue.number, fonte: 'comunidade', idioma: window.I18N.IDIOMAS[idioma] ? idioma : 'pt',
      descricao: linhas(campo('descricao')).join(' '),
      titulo: campo('nome da receita') || issue.title.replace(/^Receita:\s*/i, ''),
      cat, sub, img: mImg ? mImg[1] : null,
      porcoes: parseInt(campo('porcoes'), 10) || undefined, tempo: parseInt(campo('tempo'), 10) || null,
      forno: tempForno >= 50 && tempForno <= 300 ? { temp: tempForno, modo: 'convencional' } : fornoDosPassos(passos),
      ingredientes: linhas(campo('ingredientes')), passos, autor: issue.user && issue.user.login, link: issue.html_url,
    };
  }
  function comunidade() {
    if (!ghPronto()) return Promise.resolve([]);
    if (!comunidadeP) {
      const { dono, repositorio } = gh();
      const pagina = (n) => getJSON(`https://api.github.com/repos/${encodeURIComponent(dono)}/${encodeURIComponent(repositorio)}/issues?labels=aprovada&state=all&per_page=100&page=${n}`);
      comunidadeP = (async () => {
        const todas = [];
        for (let n = 1; n <= 5; n++) { const l = await pagina(n); todas.push(...l); if (l.length < 100) break; }
        return todas.filter((i) => !i.pull_request).map(lerIssue);
      })().catch((e) => { console.warn(e); comunidadeP = null; return []; });
    }
    return comunidadeP;
  }

  // ---------- Explorador: junta todas as fontes e entrega aos poucos, sem repetir ----------
  function explorador({ fixas, paginadores, totalExtra }) {
    const vistos = new Set();
    const buffer = [];
    const filas = paginadores.map((buscar) => ({ buscar, cursor: undefined, fim: false, total: 0 }));
    let fixasPendentes = fixas;
    let qtdFixas = 0;
    let extra = 0;
    if (totalExtra) totalExtra.then((n) => { extra = n; }).catch(() => {});
    const unico = (it) => {
      const k = semAcento(it.titulo).replace(/[^a-z0-9]/g, '');
      if (!k || vistos.has(k)) return false;
      vistos.add(k); return true;
    };
    // Cada fonte busca no seu ritmo: o que chega primeiro já aparece, sem esperar a mais lenta.
    const ouvintes = new Set();
    const avisar = () => ouvintes.forEach((fn) => fn());
    fixasPendentes.catch(() => []).then((f) => {
      const novos = f.filter(unico); qtdFixas = novos.length;
      buffer.unshift(...novos); // receitas da casa e TheMealDB primeiro
      fixasPendentes = null; avisar();
    });
    function puxar(f) {
      if (f.fim || f.ocupado) return;
      f.ocupado = true;
      f.buscar(f.cursor).then((r) => {
        f.cursor = r.proximo; f.fim = r.proximo == null || !r.itens.length;
        if (r.total) f.total = r.total;
        r.itens.forEach((it) => { if (unico(it)) buffer.push(it); });
      }).catch((e) => {
        // servidores públicos às vezes respondem "ocupado" ou demoram; tenta de novo antes de desistir
        f.erros = (f.erros || 0) + 1; if (f.erros >= 3) f.fim = true;
        console.warn(e);
      }).finally(() => { f.ocupado = false; avisar(); });
    }
    const esgotado = () => !fixasPendentes && filas.every((f) => f.fim && !f.ocupado);
    return {
      mais(n = 48) {
        return new Promise((resolve) => {
          const inicio = Date.now();
          const checar = () => {
            if (buffer.length < n * 2) filas.forEach(puxar);
            const espera = Date.now() - inicio;
            const pronto = esgotado() || (buffer.length >= n && (!fixasPendentes || espera > 2500))
              || (buffer.length > 0 && espera > 1500 && (!fixasPendentes || espera > 2500));
            if (!pronto) return;
            ouvintes.delete(checar); clearInterval(relogio);
            resolve(buffer.splice(0, n));
          };
          const relogio = setInterval(checar, 300);
          ouvintes.add(checar);
          checar();
        });
      },
      get terminou() { return esgotado() && !buffer.length; },
      // estimativa do total (as APIs informam quantas existem; o Wikibooks, quantas há em cada categoria)
      // os termos se sobrepõem (ex.: "beef" e "steak"), então só garante o maior número de uma única fonte
      get total() { return Math.max(vistos.size, qtdFixas + extra, ...filas.map((f) => f.total)); },
      get exato() { return esgotado(); },
    };
  }
  const unicos = (l) => [...new Set(l)];

  // ---------- API pública usada pelo app ----------
  window.Fontes = {
    semAcento,
    locais,
    porCategoria(catId, subId) {
      const cat = window.CATEGORIAS.find((c) => c.id === catId);
      if (!cat) return null;
      const sub = subId && cat.subs.find((s) => s.id === subId);
      const subs = sub ? [sub] : cat.subs;
      const wbCats = unicos([...(sub ? [] : cat.wb || []), ...subs.flatMap((s) => s.wb || [])]).map((w) => 'Category:Recipes using ' + w)
        .concat(unicos([...(sub ? [] : cat.wbc || []), ...subs.flatMap((s) => s.wbc || [])]).map((w) => 'Category:' + w));
      const termos = unicos(subs.flatMap((s) => s.q || []));
      const loc = locais.filter((r) => r.cat === catId && (!subId || r.sub === subId));
      const kw = sub ? sub.kw : (catId === 'sopas' ? cat.subs[0].kw : null);
      return explorador({
        fixas: Promise.all([comunidade(), mdbPorCategoria(sub ? sub.mdb : cat.mdb, kw).catch(() => [])])
          .then(([cm, web]) => [...loc, ...cm.filter((r) => r.cat === catId && (!subId || r.sub === subId)), ...web]),
        paginadores: [...wbCats.map(wbPaginas), ...termos.map(spoonPaginas), ...termos.map(edPaginas), ...termos.map(rnPaginas)],
        totalExtra: wbTotal(wbCats),
      });
    },
    buscar(q) {
      const termo = traduzBusca(q);
      return explorador({
        fixas: Promise.all([comunidade(), mdbBuscar(q).catch(() => [])]).then(([cm, web]) => {
          const tq = semAcento(q);
          return [...buscarLocais(q), ...cm.filter((r) => semAcento(r.titulo + ' ' + r.ingredientes.join(' ')).includes(tq)), ...web];
        }),
        paginadores: [wbBuscaPaginas(termo), spoonPaginas(termo), edPaginas(termo), rnPaginas(termo)],
      });
    },
    aleatorias: (n) => mdbAleatorias(n).catch(() => []),
    async receita(id) {
      if (id.startsWith('mdb-')) {
        const j = await getJSON(MDB + 'lookup.php?i=' + id.slice(4));
        return j.meals ? mdbCompleta(j.meals[0]) : null;
      }
      if (id.startsWith('sp-')) {
        const j = await getJSON(SPOON + 'recipes/' + id.slice(3) + '/information?apiKey=' + encodeURIComponent(chaveSpoon()));
        return spoonCompleta(j);
      }
      if (id.startsWith('wb-')) return wbCompleta(id);
      if (id.startsWith('rn-')) return rnCompleta(id);
      if (id.startsWith('cm-')) return (await comunidade()).find((r) => r.id === id) || null;
      if (id.startsWith('ed-')) {
        if (edCache.has(id)) return edCache.get(id);
        const j = await edGet(EDAMAM + '/' + id.slice(3) + '?type=public' + edAuth());
        return j.recipe ? edCompleta(j.recipe) : null;
      }
      return locais.find((r) => r.id === id) || null;
    },
    comunidade,
    podeEnviar: ghPronto,
    // Monta a página "nova issue" do GitHub já preenchida. Os rótulos ### são os que lerIssue entende.
    linkEnviar(d) {
      const limpo = (s) => String(s || '').replace(/\r/g, '').replace(/^\s*#+\s*/gm, '').trim();
      const campos = [['Nome da receita', d.titulo], ['Descrição', d.descricao], ['Categoria', d.categoria], ['Porções', d.porcoes], ['Tempo total (minutos)', d.tempo],
        ['Temperatura do forno (°C)', d.forno], ['Ingredientes', d.ingredientes], ['Modo de preparo', d.preparo], ['Idioma', d.idioma]];
      const corpo = campos.filter(([, v]) => limpo(v)).map(([k, v]) => `### ${k}\n\n${limpo(v)}\n\n`).join('') + '### Foto\n\n';
      return `https://github.com/${encodeURIComponent(gh().dono)}/${encodeURIComponent(gh().repositorio)}/issues/new?`
        + new URLSearchParams({ title: 'Receita: ' + limpo(d.titulo), body: corpo });
    },
    temChaves: () => !!chaveSpoon() || !!(chaveEd().id && chaveEd().key),
  };
})();
