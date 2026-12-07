// Confere public/data/receitas-extra.js (e compara com public/data/receitas.js).
// Uso (na pasta do projeto): node verificar-receitas.js [--avisos]
//   ou: node verificar-receitas.js <receitas-extra.js> <receitas.js> [--avisos]
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const arqExtra = args[0] || path.join(__dirname, 'public', 'data', 'receitas-extra.js');
const arqBase = args[1] || path.join(__dirname, 'public', 'data', 'receitas.js');
const mostrarAvisos = process.argv.includes('--avisos');
const erros = [];
const avisos = [];

function carregar(arq, nome) {
  const ctx = { window: {} };
  try {
    vm.runInNewContext(fs.readFileSync(arq, 'utf8'), ctx, { filename: arq });
  } catch (e) {
    erros.push(`Sintaxe inválida em ${arq}: ${e.message}`);
    return [];
  }
  if (!Array.isArray(ctx.window[nome])) { erros.push(`${arq} não define window.${nome} como lista`); return []; }
  return ctx.window[nome];
}

const extra = carregar(arqExtra, 'RECEITAS_EXTRA');
const base = arqBase ? carregar(arqBase, 'RECEITAS_LOCAIS') : [];

const SUBS = {
  carnes: ['bovina', 'suina', 'cordeiro'], aves: ['frango', 'peru-pato'],
  peixes: ['peixes', 'frutos-do-mar', 'bacalhau'], massas: ['macarrao', 'lasanha', 'nhoque-risoto'],
  sobremesas: ['bolos', 'doces', 'pudins'], vegetariano: ['saladas', 'pratos-veg', 'veganos'],
  sopas: ['sopas'], acompanhamentos: ['entradas', 'acompanhamentos'], cafe: ['cafe-da-manha', 'lanches'],
};
const MINIMO = {
  bovina: 30, suina: 25, cordeiro: 10, frango: 35, 'peru-pato': 8, peixes: 25, 'frutos-do-mar': 20, bacalhau: 10,
  macarrao: 25, lasanha: 12, 'nhoque-risoto': 15, bolos: 35, doces: 30, pudins: 20, saladas: 20, 'pratos-veg': 25,
  veganos: 20, sopas: 25, entradas: 20, acompanhamentos: 25, 'cafe-da-manha': 20, lanches: 25,
};
// Títulos já no site (lista do pedido), além dos de receitas.js
const PROIBIDOS = ['picanha no forno', 'carne de panela com batatas', 'strogonoff de carne', 'lombo suino com laranja',
  'costelinha barbecue', 'pernil de cordeiro com alecrim', 'frango assado com batatas', 'fricasse de frango', 'coxinha de frango',
  'peru natalino', 'bacalhau a gomes de sa', 'moqueca de peixe', 'salmao assado com ervas', 'camarao na moranga', 'bobo de camarao',
  'lasanha a bolonhesa', 'macarrao alho e oleo', 'espaguete a carbonara', 'nhoque de batata ao sugo', 'risoto de cogumelos',
  'bolo de cenoura com cobertura de chocolate', 'pudim de leite condensado', 'brigadeiro', 'mousse de maracuja', 'brownie',
  'salada de grao-de-bico', 'escondidinho de abobora com lentilha', 'caldo verde', 'sopa de legumes', 'farofa de bacon',
  'pao de queijo', 'panqueca americana', 'bolo de fuba'];

const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const vazio = (v) => v === undefined || v === null || (typeof v === 'string' && !v.trim());

// ---- ids e campos ----
const ids = new Set(base.map((r) => r.id));
extra.forEach((r, i) => {
  const rot = `${r.id || '#' + i} "${r.titulo}"`;
  if (r.id !== 'x' + (i + 1)) erros.push(`${rot}: id fora de sequência (esperado x${i + 1})`);
  if (ids.has(r.id)) erros.push(`${rot}: id repetido`);
  ids.add(r.id);
  for (const c of ['id', 'titulo', 'cat', 'sub', 'tempo', 'porcoes', 'dificuldade']) if (vazio(r[c])) erros.push(`${rot}: campo "${c}" vazio`);
  if (!('forno' in r)) erros.push(`${rot}: falta o campo forno`);
  if (!SUBS[r.cat] || !SUBS[r.cat].includes(r.sub)) erros.push(`${rot}: cat/sub inválido (${r.cat}/${r.sub})`);
  if (!(Number.isInteger(r.tempo) && r.tempo > 0 && r.tempo <= 1500)) erros.push(`${rot}: tempo inválido (${r.tempo})`);
  if (!(Number.isInteger(r.porcoes) && r.porcoes > 0 && r.porcoes <= 60)) erros.push(`${rot}: porções inválidas (${r.porcoes})`);
  if (![1, 2, 3].includes(r.dificuldade)) erros.push(`${rot}: dificuldade inválida (${r.dificuldade})`);
  if (r.img) erros.push(`${rot}: não deveria ter img`);
  if (r.forno) {
    if (!(r.forno.temp >= 120 && r.forno.temp <= 250)) erros.push(`${rot}: forno fora de 120–250 °C (${r.forno.temp})`);
    if (!['convencional', 'ventilado', 'grill'].includes(r.forno.modo)) erros.push(`${rot}: modo de forno inválido (${r.forno.modo})`);
  }
  if (!Array.isArray(r.ingredientes) || r.ingredientes.length < 2) erros.push(`${rot}: poucos ingredientes`);
  else r.ingredientes.forEach((g, k) => { if (vazio(g)) erros.push(`${rot}: ingrediente ${k + 1} vazio`); });
  if (!Array.isArray(r.passos) || r.passos.length < 2) erros.push(`${rot}: poucos passos`);
  else r.passos.forEach((p, k) => {
    if (vazio(p.t)) erros.push(`${rot}: passo ${k + 1} sem texto`);
    if ('min' in p && !(Number.isInteger(p.min) && p.min >= 1 && p.min <= 600)) erros.push(`${rot}: passo ${k + 1} com min fora de 1–600 (${p.min})`);
    if ('temp' in p) {
      if (!(p.temp >= 120 && p.temp <= 250)) erros.push(`${rot}: passo ${k + 1} com temp fora de 120–250 (${p.temp})`);
      if (!r.forno) erros.push(`${rot}: passo ${k + 1} usa forno, mas forno é null`);
    }
  });
  if (r.forno && !r.passos.some((p) => p.temp)) avisos.push(`${rot}: tem forno mas nenhum passo com temp`);
  // tempo total coerente com a soma dos cronômetros (aviso)
  const soma = (r.passos || []).reduce((s, p) => s + (p.min || 0), 0);
  if (soma > r.tempo * 1.15 + 5) avisos.push(`${rot}: soma dos cronômetros (${soma}) maior que o tempo total (${r.tempo})`);
});

// ---- títulos ----
const vistos = new Map(base.map((r) => [semAcento(r.titulo), 'receitas.js']));
for (const r of extra) {
  const t = semAcento(r.titulo || '');
  if (vistos.has(t)) erros.push(`Título duplicado: "${r.titulo}" (${r.id}) já existe em ${vistos.get(t)}`);
  vistos.set(t, r.id);
  if (PROIBIDOS.includes(t)) erros.push(`Título proibido (já está no site): "${r.titulo}" (${r.id})`);
}

// ---- contagem ----
const cont = {};
for (const r of extra) cont[r.sub] = (cont[r.sub] || 0) + 1;
for (const [s, m] of Object.entries(MINIMO)) if ((cont[s] || 0) < m) erros.push(`Subcategoria ${s}: ${cont[s] || 0} receitas (mínimo ${m})`);

// ---- ingredientes x passos (heurística, só avisos) ----
const PARAR = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'com', 'para', 'a', 'o', 'ou', 'gosto', 'sem', 'grande', 'grandes', 'pequeno', 'pequena',
  'pequenos', 'pequenas', 'medio', 'media', 'medios', 'medias', 'picado', 'picada', 'picados', 'picadas', 'ralado', 'ralada', 'cortado', 'cortada',
  'xicara', 'xicaras', 'cha', 'colher', 'colheres', 'sopa', 'litro', 'litros', 'pitada', 'fatias', 'fatiado', 'fatiada', 'cubos', 'rodelas',
  'tiras', 'opcional', 'servir', 'fresco', 'fresca', 'frescos', 'frescas', 'maco', 'macos', 'dente', 'dentes', 'cerca', 'cada', 'inteiro', 'inteira',
  'amassado', 'amassados', 'amassada', 'lata', 'caixa', 'pacote', 'folhas', 'folha', 'unidade', 'unidades', 'temperatura', 'ambiente', 'derretida',
  'derretido', 'mais', 'polvilhar', 'untar', 'pedacos', 'pedaco', 'peca', 'ramos', 'ramo', 'gomos', 'suco', 'raspas', 'casca']);
const raiz = (w) => { w = w.replace(/oes$|aes$/, 'ao').replace(/ns$/, 'm'); return w.slice(0, Math.max(4, Math.min(w.length - 1, 6))); };
for (const r of extra) {
  const texto = semAcento(r.passos.map((p) => p.t).join(' ')).replace(/oes\b|aes\b/g, 'ao');
  for (const g of r.ingredientes) {
    const palavras = semAcento(g).replace(/[^a-z\- ]/g, ' ').split(/[\s]+/).filter((w) => w.length >= 3 && !PARAR.has(w));
    if (!palavras.length) continue;
    const achou = palavras.some((w) => texto.includes(raiz(w)) || w.split('-').some((p) => p.length >= 4 && texto.includes(raiz(p))));
    if (!achou) avisos.push(`${r.id} "${r.titulo}": ingrediente não citado no preparo → ${g}`);
  }
}

// ---- saída ----
const total = extra.length;
console.log(`Receitas no arquivo: ${total}`);
for (const [cat, subs] of Object.entries(SUBS)) for (const s of subs) console.log(`  ${cat}/${s}: ${cont[s] || 0} (mín. ${MINIMO[s]})`);
if (mostrarAvisos && avisos.length) { console.log(`\nAVISOS (${avisos.length}):`); avisos.forEach((a) => console.log('  ' + a)); }
else if (avisos.length) console.log(`\n${avisos.length} aviso(s) — rode com --avisos para ver.`);
if (erros.length) { console.log(`\nERROS (${erros.length}):`); erros.forEach((e) => console.log('  ' + e)); process.exitCode = 1; }
else console.log('\nNenhum erro.');
