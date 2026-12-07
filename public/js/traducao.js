// Tradução automática (sem conta): usa o tradutor público do Google e guarda o resultado em memória.
// Traduz em lotes, uma linha por texto, para gastar poucas chamadas.
window.Traduzir = (function () {
  const cache = new Map();
  const URL_T = 'https://translate.googleapis.com/translate_a/single?client=gtx&dt=t';
  const chave = (de, para, t) => de + '|' + para + '|' + t;

  async function chamar(q, de, para) {
    const r = await fetch(URL_T + '&sl=' + de + '&tl=' + para + '&q=' + encodeURIComponent(q),
      { signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined });
    if (!r.ok) throw new Error('Tradução indisponível (' + r.status + ')');
    const j = await r.json();
    return (j[0] || []).map((x) => x[0]).join('');
  }

  // textos: lista de frases; devolve a lista traduzida na mesma ordem
  async function lote(textos, de, para) {
    if (de === para) return textos.slice();
    const res = new Array(textos.length);
    const falta = [];
    textos.forEach((t, i) => {
      const k = chave(de, para, t);
      if (!t || !t.trim()) res[i] = t; else if (cache.has(k)) res[i] = cache.get(k); else falta.push(i);
    });
    const grupos = []; let grupo = []; let tam = 0;
    falta.forEach((i) => {
      const t = textos[i].replace(/\s*\n\s*/g, ' ');
      if (tam + t.length > 1500 && grupo.length) { grupos.push(grupo); grupo = []; tam = 0; }
      grupo.push(i); tam += t.length + 1;
    });
    if (grupo.length) grupos.push(grupo);
    await Promise.all(grupos.map(async (g) => {
      const linhas = (await chamar(g.map((i) => textos[i].replace(/\s*\n\s*/g, ' ')).join('\n'), de, para)).split('\n');
      // se o tradutor juntar ou separar linhas, traduz uma a uma para não trocar a ordem
      const certas = linhas.length === g.length ? linhas : await Promise.all(g.map((i) => chamar(textos[i], de, para)));
      g.forEach((i, n) => { const tr = (certas[n] || textos[i]).trim(); res[i] = tr; cache.set(chave(de, para, textos[i]), tr); });
    }));
    return res;
  }

  return { lote };
})();
