// Gera as listas de exercícios e os gabaritos em PDF.
//   npm run pdfs              todas as habilidades com gerador
//   npm run pdfs EF06MA16     só as habilidades citadas
//   npm run pdfs EM13MAT302   Ensino Médio, nos três anos: listas e PDF do PISM (1º ano) e PDF do ENEM (todos)
//   npm run pdfs 2-ano-medio/EM13MAT302   só um dos anos
//   npm run pdfs EM13MAT302 -- --so=enem   só o PDF do ENEM (ou --so=pism, --so=listas); vale também para EF06MA16
// Precisa do Google Chrome instalado (ou CHROME=/caminho/do/chrome).
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import puppeteer from 'puppeteer-core'
import { sorteio } from './exercicios/base.mjs'
import numeros from './exercicios/numeros.mjs'
import algebraGeometria from './exercicios/algebra-geometria.mjs'
import medidasEstatistica from './exercicios/medidas-estatistica.mjs'
import { singular } from './exercicios/comum.mjs'
import ano1 from './exercicios/ano1.mjs'
import ano2 from './exercicios/ano2.mjs'
import ano3 from './exercicios/ano3.mjs'
import ano4 from './exercicios/ano4.mjs'
import ano5 from './exercicios/ano5.mjs'
import ano7 from './exercicios/ano7.mjs'
import ano8 from './exercicios/ano8.mjs'
import ano9 from './exercicios/ano9.mjs'
import medio1a from './exercicios/medio1.mjs'
import medio1b from './exercicios/medio1b.mjs'
import pism1 from './pism/modulo1.mjs'
import antigas from './pism/antigas.mjs'
import enem1a from './enem/medio1.mjs'
import enem1b from './enem/medio1b.mjs'
import enem2 from './enem/medio2.mjs'
import enem3 from './enem/medio3.mjs'
import dificuldade from './enem/dificuldade.mjs'
import antigasEnem from './enem/antigas.mjs'
import habEnem from './enem/habilidades.mjs'
import fund1 from './enem/fund1.mjs'
import fund2 from './enem/fund2.mjs'
import fund3 from './enem/fund3.mjs'
import habFund from './enem/fundamental.mjs'

// no Ensino Médio a chave tem o ano: a mesma habilidade pode ter listas diferentes em cada um
export const MEDIO1 = '1-ano-medio'
const doMedio = (serie, o) => Object.fromEntries(Object.entries(o).map(([k, g]) => [`${serie}/EM13MAT${k}`, g]))
export const PISM = doMedio(MEDIO1, pism1)
export const ENEM = { ...fund1, ...fund2, ...fund3, ...doMedio(MEDIO1, { ...enem1a, ...enem1b }), ...doMedio('2-ano-medio', enem2), ...doMedio('3-ano-medio', enem3) }
export const GERADORES = { ...ano1, ...ano2, ...ano3, ...ano4, ...ano5, ...ano7, ...ano8, ...ano9, ...numeros, ...algebraGeometria, ...medidasEstatistica, ...doMedio(MEDIO1, { ...medio1a, ...medio1b }) }
export const NIVEIS = ['Aquecimento', 'Prática', 'Desafio']
const LISTAS = 6 // duas por nível

const prontas = new Map()
export function montar(codigo, lista) {
  const chave = codigo + lista
  if (!prontas.has(chave)) prontas.set(chave, criar(codigo, lista))
  return prontas.get(chave)
}
function criar(codigo, lista) {
  const nivel = Math.ceil(lista / 2), g = GERADORES[codigo], total = g.n ?? 8
  const r = sorteio(`${codigo}-${lista}`)
  const modelos = g.t.map((m) => (Array.isArray(m) ? m : [1, m])).filter(([min]) => nivel >= min).map(([, f]) => f)
  // a 1ª e a 2ª lista de cada nível começam em modelos diferentes
  const inicio = lista % 2 ? 0 : Math.max(0, modelos.length - total)
  const qs = [], vistos = new Set()
  // evita repetir perguntas das listas anteriores da mesma habilidade
  const antes = new Set()
  if (!codigo.startsWith('EF06')) for (let l = 1; l < lista; l++) for (const q of montar(codigo, l).qs) antes.add(q.q)
  for (let i = 0; qs.length < total; i++) {
    const f = modelos[(inicio + i) % modelos.length]
    for (let t = 0; t < 60; t++) {
      let q = f(r, nivel)
      if (Array.isArray(q)) q = { q: singular(String(q[0])), a: singular(String(q[1])), e: q[2] }
      if (q && !vistos.has(q.q) && (t > 40 || !antes.has(q.q))) { vistos.add(q.q); qs.push(q); break }
    }
    if (i > 200) throw new Error('sem questões suficientes em ' + codigo)
  }
  return { nivel, qs }
}

const req = createRequire(import.meta.url)
const fonte = async (p) => 'data:font/woff2;base64,' + (await readFile(req.resolve(p))).toString('base64')
const CSS = async () => `
${(await Promise.all([['Gab','gabarito',700],['Gab','gabarito',800],['Lex','lexend',400],['Lex','lexend',700]].map(async ([n, f, w]) => `@font-face{font-family:${n};src:url(${await fonte(`@fontsource/${f}/files/${f}-latin-${w}-normal.woff2`)});font-weight:${w}}`))).join('')}
*{box-sizing:border-box}body{margin:0;font:11pt/1.55 Lex,'DejaVu Sans',sans-serif;color:#1c1c1c}
header{display:flex;justify-content:space-between;align-items:flex-end;gap:8mm;border-bottom:.7mm solid #3a1248;padding-bottom:2.5mm}
.marca{font:800 13pt/1 Gab;color:#3a1248}.marca small{display:block;font:400 9pt/1.4 Lex;margin-top:1mm}
h1{font:700 19pt/1.1 Gab;margin:5mm 0 1mm;color:#3a1248}.sub{margin:0 0 4mm;font-size:10.5pt}
.dados{font-size:10.5pt;display:flex;gap:4mm;white-space:nowrap}
ol.qs{list-style:none;counter-reset:q;margin:0;padding:0}
ol.qs>li{counter-increment:q;position:relative;padding-left:9.5mm;margin:0 0 6mm;break-inside:avoid}
ol.qs>li::before{content:counter(q);position:absolute;left:0;top:.2mm;width:6.6mm;height:6.6mm;border-radius:50%;background:#3a1248;color:#fff;font:700 11pt/6.6mm Gab;text-align:center}
p{margin:2mm 0}.itens{list-style:none;counter-reset:i;margin:2mm 0 0;padding:0;display:grid;gap:2.6mm 6mm;grid-template-columns:1fr}
.c2{grid-template-columns:1fr 1fr}.c3{grid-template-columns:repeat(3,1fr)}.c4{grid-template-columns:repeat(4,1fr)}
.itens>li{counter-increment:i}.itens>li::before{content:counter(i,lower-alpha) ') ';font-weight:700}
.itens .fig{display:inline-block;margin:0 2mm;vertical-align:middle}
.lac{display:inline-block;border-bottom:.3mm solid #1c1c1c;height:1.1em;vertical-align:baseline;max-width:100%}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.12;margin:0 .6mm;font-size:.92em}
.fr i{font-style:normal;padding:0 .8mm}.fr i+i{border-top:.28mm solid #1c1c1c}
table{border-collapse:collapse;margin:2.5mm 0;min-width:60%}th,td{border:.25mm solid #777;padding:1.3mm 2.5mm;text-align:left;height:8mm}th{background:#eee;font-size:10.5pt}
.liga{border:0;min-width:0}.liga td{border:0;padding:1.2mm 0;height:auto}.liga td:first-child{text-align:right;padding-right:42mm}.larga td:first-child{padding-right:34mm}
ul.ops{list-style:none;margin:2mm 0;padding:0;display:flex;flex-wrap:wrap;gap:2mm 9mm}ul.ops li::before{content:'';display:inline-block;width:3.4mm;height:3.4mm;border:.3mm solid #1c1c1c;border-radius:50%;margin-right:2mm;vertical-align:-.4mm}
ul.vf{list-style:none;margin:2mm 0;padding:0}ul.vf li{margin:1.4mm 0}
.fig{display:block;margin:3mm 0;height:auto;max-width:100%}.figs{display:flex;flex-wrap:wrap;gap:4mm 9mm;align-items:flex-end;margin:3mm 0}.figs .fig{margin:0 auto}figure{margin:0;text-align:center}figcaption{margin-top:1.5mm;font-size:11pt;line-height:1.7}
text{font:13px Lex,'DejaVu Sans',sans-serif;fill:#1c1c1c}.p{font-size:11.5px}.mi{font-size:9.5px}.b{font-weight:700}.it{font-style:italic}.halo{paint-order:stroke;stroke:#fff;stroke-width:3px}
.liga .fig{display:inline-block;vertical-align:middle;margin:1mm 0}.plano table{width:100%}.plano td:first-child{width:52mm}
.a1:not(.gab) .qs,.a2:not(.gab) .qs{font-size:13.5pt}.a1:not(.gab) .qs{text-transform:uppercase}.a3:not(.gab) .qs{font-size:12pt}.a1 .dados,.a1 .sub{font-size:10.5pt}
.cod{font:10pt/1.5 'DejaVu Sans Mono',monospace;background:#f3f3f3;border-left:1mm solid #777;padding:2mm 3mm;margin:2.5mm 0;white-space:pre-wrap}
ol.qs>li:last-child>div:last-child:not(.antiga){max-height:22mm}ol.alt{list-style:none;counter-reset:l;margin:2.5mm 0 0;padding:0}ol.alt>li{counter-increment:l;display:flex;gap:2.5mm;margin:1.6mm 0}ol.alt>li::before{content:'(' counter(l,upper-alpha) ')';font-weight:700}.v{font-family:'DejaVu Serif',serif;font-size:.95em}
h2{font:700 14pt/1.2 Gab;color:#3a1248;margin:7mm 0 4mm;break-after:avoid}.antiga{display:inline-block;border:.5mm solid #1c1c1c;padding:1mm 3mm;font-weight:700;font-size:10pt;margin:0 0 2.5mm}.antiga+img{display:block}.fonte{font-size:9.5pt;margin:-2mm 0 4mm;break-after:avoid}
.gab ol.qs>li{margin-bottom:4mm;min-height:7mm;font-size:11.5pt}.gab .r{margin-right:4mm}.gab .fig{margin:2mm 0}`

/** questão objetiva = [enunciado, certa, 4 erradas, resolução]: ordena ou mistura as alternativas */
function objetiva(r, [q, certa, erradas, res], selo = '', e = 10, pontas = false) {
  if (typeof erradas === 'string') erradas = erradas.split('|')
  const alt = r.mistura([certa, ...erradas]), n = alt.map(valor)
  if (n.every((v) => v !== null)) alt.sort((x, y) => valor(x) - valor(y))
  // nas contas, a certa costuma ficar no meio; nas outras, vai mais vezes para A ou E, para equilibrar
  else if (pontas && r.int(1, 10) < 8) { const i = alt.indexOf(certa), j = r.sim() ? 0 : 4; [alt[i], alt[j]] = [alt[j], alt[i]] }
  return { q: `${selo}${q}<ol class="alt">${alt.map((x) => `<li><span>${x}</span></li>`).join('')}</ol>`, a: `<b>${'ABCDE'[alt.indexOf(certa)]}.</b> ${res}`, e }
}

/** Prova no padrão do ENEM: objetivas criadas e, depois, as questões antigas */
export function montarEnem(chave) {
  const r = sorteio(`${chave}-enem`), criadas = ENEM[chave].map((q) => objetiva(r, q, '', 10, chave.startsWith('EF')))
  const dados = (ids) => ids.map((id) => ({ id, ano: id.slice(0, 4), num: id.slice(5), gab: antigasEnem[id][0], res: antigasEnem[id][1] }))
  // Ensino Fundamental: as antigas que o aluno do ano já consegue resolver, da mais fácil para a mais difícil
  if (chave.startsWith('EF')) return { criadas, antigas: dados([...(habFund[chave] ?? [])].sort((x, y) => dificuldade[x] - dificuldade[y])) }
  // Ensino Médio, 1º ano: todas as antigas; 2º: médias e difíceis; 3º: só as difíceis (se não houver, as mais difíceis que existem)
  const todas = habEnem[chave.slice(-3)] ?? [], corte = Math.min(Number(chave[0]), Math.max(...todas.map((id) => dificuldade[id])))
  return { criadas, antigas: dados(todas.filter((id) => dificuldade[id] >= corte)) }
}

/** Prova no padrão do PISM: objetivas e discursivas criadas, depois as questões antigas */
export function montarPism(chave) {
  const { o, d, a } = PISM[chave], r = sorteio(`${chave}-pism`)
  const criadas = [
    ...o.map((q) => objetiva(r, q, '<b>(Objetiva)</b> ')),
    ...d.map(([q, itens, res]) => ({ q: `<b>(Discursiva)</b> ${q}<ol class="alt">${itens.map((x) => `<li><span>${x}</span></li>`).join('')}</ol>`, a: res.map((x, i) => `<b>${'ABCD'[i]})</b> ${x}`).join('<br>'), e: 60 })),
  ]
  return { criadas, antigas: [...a].sort((x, y) => (x[5] === y[5] ? x.localeCompare(y) : x[5] === 'o' ? -1 : 1)).map((id) => ({ id, ano: id.slice(0, 4), tipo: id[5] === 'o' ? 'objetiva' : 'discursiva', num: id.slice(6), gab: antigas[id][0], res: antigas[id][1] })) }
}
/** número no começo da alternativa, para deixar as opções em ordem crescente; null se não for um número */
function valor(t) {
  const f = t.match(/^<span class="fr"><i>(\d+)<\/i><i>(\d+)<\/i><\/span>$/)
  if (f) return f[1] / f[2]
  const m = t.match(/^(?:R\$ )?(−?)([\d.]+)(?:,(\d+))?(?: ?(?:%|[a-zà-ú².³/]+)(?: [a-zà-ú.]+){0,2})?$/i)
  return m ? Number(`${m[1] && '-'}${m[2].replace(/\./g, '')}.${m[3] ?? 0}`) : null
}

/** tabelas de planejamento ocupam a largura toda */
const planoLargo = (q) => q.includes('<th>Seu plano</th>') && !q.includes('class="plano"') ? q.replace(/<table>.*?<\/table>/s, (t) => `<div class="plano">${t}</div>`) : q
const pagina = (css, h, lista, { nivel, qs }, gab, k = 1) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${h.codigo} ${h.titulo}: lista ${lista}${gab ? ' (gabarito)' : ''}</title><style>${css}</style></head><body class="a${h.ano} ${gab ? 'gab' : ''}">
<header><div class="marca">SmartMatICA<small>math.smartmatica.com</small></div>${gab ? '<div class="dados">Para conferir depois de tentar</div>' : '<div class="dados"><span>Nome: <span class="lac" style="width:62mm"></span></span><span>Data: ____/____/______</span></div>'}</header>
<h1>${gab ? 'Gabarito: ' : ''}${h.titulo}</h1><p class="sub">${h.codigo}, ${h.nomeAno ?? `${h.ano}º ano`}. Lista ${lista}, ${NIVEIS[nivel - 1].toLowerCase()}.</p>
<ol class="qs">${qs.map((q) => `<li>${gab ? q.a : planoLargo(q.q) + `<div style="height:${k === 1 ? q.e ?? 18 : Math.max(Math.min(q.e ?? 18, 8), (q.e ?? 18) * k).toFixed(1)}mm"></div>`}</li>`).join('')}</ol></body></html>`

const paginaPism = async (css, h, { criadas, antigas: velhas }, gab) => {
  const fig = async (id) => { const b = await readFile(new URL(`./pism/antigas/${id}.png`, import.meta.url)); const [w, h] = [b.readUInt32BE(16), b.readUInt32BE(20)], mm = (w / 200) * 25.4 * (w < 800 ? 1.15 : 1); return { src: 'data:image/png;base64,' + b.toString('base64'), mm: Math.min(mm, 168, (205 * w) / h) } }
  const itensV = []
  for (const v of velhas) {
    const nome = `PISM ${v.ano}, módulo 1, questão ${v.num} (${v.tipo})`, { src, mm } = await fig(v.id)
    itensV.push(gab ? `<li><b>${nome}.</b> ${v.gab ? `Gabarito oficial: <b>${v.gab}</b>. ` : '<br>'}${v.res}</li>` : `<li><div class="antiga">QUESTÃO ANTIGA DO PISM: ${nome}</div><img src="${src}" alt="${nome}" style="width:${mm.toFixed(1)}mm"><div style="height:${v.tipo === 'objetiva' ? 10 : 50}mm"></div></li>`)
  }
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${h.codigo} ${h.titulo}: PISM${gab ? ' (gabarito)' : ''}</title><style>${css}</style></head><body class="a${h.ano} ${gab ? 'gab' : ''}">
<header><div class="marca">SmartMatICA<small>math.smartmatica.com</small></div>${gab ? '<div class="dados">Para conferir depois de tentar</div>' : '<div class="dados"><span>Nome: <span class="lac" style="width:62mm"></span></span><span>Data: ____/____/______</span></div>'}</header>
<h1>${gab ? 'Gabarito PISM' : 'PISM'}: ${h.titulo}</h1><p class="sub">${h.codigo}, ${h.nomeAno}. Questões no padrão do PISM, módulo 1.</p>
<h2>Questões criadas no padrão do PISM</h2><ol class="qs">${criadas.map((q) => `<li>${gab ? q.a : q.q + `<div style="height:${q.e}mm"></div>`}</li>`).join('')}</ol>
${velhas.length ? `<h2>Questões antigas do PISM</h2><p class="fonte">Fonte: UFJF, provas do PISM, módulo 1, 1º dia.${gab ? ' As resoluções são da SmartMatICA.' : ''}</p><ol class="qs" style="counter-reset:q ${criadas.length}">${itensV.join('')}</ol>` : ''}</body></html>`
}

// largura em pixels a partir da qual a imagem ocupa a página toda (as outras vão em duas colunas, como na prova)
const LARGA = 900
/** recado para o aluno do Ensino Fundamental, antes das questões antigas */
const convite = (ano, k) => `<b>${k > 1 ? 'Estas questões caíram' : 'Esta questão caiu'} de verdade no ENEM, a prova de quem está terminando o Ensino Médio. Com o que você já sabe, dá para resolver!${ano < 5 ? ' Peça a um adulto para ler o texto com você.' : ''}</b>`
const paginaEnem = async (css, h, { criadas, antigas: velhas }, gab) => {
  const imagens = []
  for (const v of gab ? [] : velhas) {
    const b = await readFile(new URL(`./enem/antigas/${v.id}.png`, import.meta.url)), [w, a] = [b.readUInt32BE(16), b.readUInt32BE(20)], grande = h.ano <= 3, larga = w > LARGA || grande
    // para os menores, uma questão embaixo da outra, com letra maior
    const mm = Math.min(w > LARGA ? 172 : grande ? 128 : 84, ((larga ? 215 : 222) * w) / a)
    imagens.push({ larga, alt: (mm * a) / w + 21, html: `<div class="velha"><div class="antiga">QUESTÃO ANTIGA DO ENEM: ${v.ano}, nº ${v.num}</div><img src="data:image/png;base64,${b.toString('base64')}" alt="ENEM ${v.ano}, questão ${v.num}" style="width:${mm.toFixed(1)}mm"></div>` })
  }
  // encaixa as imagens nas páginas, na ordem das provas: as largas em cima e as outras em duas colunas
  const folhas = []
  while (imagens.length) {
    let livre = folhas.length ? 262 : 236
    const topo = [], cols = [[], []], tira = (cabe) => { const i = imagens.findIndex(cabe); return i < 0 ? null : imagens.splice(i, 1)[0] }
    if (imagens[0].larga) { const q = imagens.shift(); topo.push(q); livre -= q.alt }
    for (const c of cols) for (let resto = livre, q; (q = tira((z) => !z.larga && z.alt <= resto)); resto -= q.alt) c.push(q)
    if (!cols[0].length) for (let q; (q = tira((z) => z.larga && z.alt <= livre)); livre -= q.alt) topo.push(q)
    const h = (l) => l.map((q) => q.html).join('')
    folhas.push(h(topo) + (cols[0].length ? `<div class="duas"><div>${h(cols[0])}</div><div>${h(cols[1])}</div></div>` : ''))
  }
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${h.codigo} ${h.titulo}: ENEM${gab ? ' (gabarito)' : ''}</title><style>${css}
.duas{display:grid;grid-template-columns:1fr 1fr;gap:8mm}.folha+.folha,.secao{break-before:page}.velha{margin:0 0 9mm}.res{margin:0 0 4mm;font-size:11.5pt;break-inside:avoid}.velha:last-child{margin-bottom:0}.velha img{display:block}.velha .antiga{font-size:9pt}</style></head><body class="a${h.ano} ${gab ? 'gab' : ''}">
<header><div class="marca">SmartMatICA<small>math.smartmatica.com</small></div>${gab ? '<div class="dados">Para conferir depois de tentar</div>' : '<div class="dados"><span>Nome: <span class="lac" style="width:62mm"></span></span><span>Data: ____/____/______</span></div>'}</header>
<h1>${gab ? 'Gabarito ENEM' : 'ENEM'}: ${h.titulo}</h1><p class="sub">${h.codigo}, ${h.nomeAno ?? `${h.ano}º ano`}. Questões no padrão do ENEM.</p>
<h2>Questões criadas no padrão do ENEM</h2><ol class="qs">${criadas.map((q) => `<li>${gab ? q.a : q.q + `<div style="height:${q.e}mm"></div>`}</li>`).join('')}</ol>
${velhas.length ? `<h2${gab ? '' : ' class="secao"'}>Questões antigas do ENEM</h2><p class="fonte">Fonte: Inep, provas do ENEM de 2020 a 2026, 2º dia, caderno 5 (amarelo). O número é o da questão nesse caderno.${gab ? ' As resoluções são da SmartMatICA.' : h.ano < 10 ? ` ${convite(h.ano, velhas.length)}` : ''}</p>${gab ? velhas.map((v) => `<p class="res"><b>ENEM ${v.ano}, nº ${v.num}.</b> Gabarito oficial: <b>${v.gab}</b>. ${v.res}</p>`).join('') : folhas.map((f) => `<div class="folha">${f}</div>`).join('')}` : ''}</body></html>`
}

const opcoesPdf = (rodape) => ({ format: 'A4', printBackground: true, tagged: true, outline: false, displayHeaderFooter: true, headerTemplate: '<i></i>', footerTemplate: `<div style="font:8px DejaVu Sans;width:100%;padding:0 16mm;display:flex;justify-content:space-between;color:#444"><span>${rodape}</span><span>página <span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`, margin: { top: '13mm', bottom: '16mm', left: '16mm', right: '16mm' } })

if (process.argv[1] === new URL(import.meta.url).pathname || process.argv[1]?.endsWith('gerar-pdfs.mjs')) {
  const bncc = JSON.parse(await readFile(new URL('../src/data/bncc.json', import.meta.url)))
  const medio = JSON.parse(await readFile(new URL('../src/data/bncc-medio.json', import.meta.url)))
  const so = process.argv.find((a) => a.startsWith('--so='))?.slice(5), faz = (x) => !so || so === x
  const pedidos = process.argv.slice(2).filter((a) => !a.startsWith('--')), codigos = [...new Set([...Object.keys(GERADORES), ...Object.keys(ENEM)])].filter((c) => !pedidos.length || pedidos.includes(c) || pedidos.includes(c.split('/').pop()))
  const arqManifesto = new URL('../src/data/listas.json', import.meta.url)
  const manifesto = JSON.parse(await readFile(arqManifesto, 'utf8').catch(() => '{}'))
  const arqPism = new URL('../src/data/pism.json', import.meta.url)
  const provas = JSON.parse(await readFile(arqPism, 'utf8').catch(() => '{}'))
  const arqEnem = new URL('../src/data/enem.json', import.meta.url)
  const provasEnem = JSON.parse(await readFile(arqEnem, 'utf8').catch(() => '{}'))
  const nav = await puppeteer.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }), args: ['--no-sandbox'] })
  const css = await CSS(), pg = await nav.newPage()
  const contar = (pdf) => (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length
  for (const chave of codigos) {
    const codigo = chave.split('/').pop()
    const h = chave === codigo ? bncc.find((x) => x.codigo === codigo) : { ...medio.find((x) => x.codigo === codigo), ano: 10, nomeAno: `${chave[0]}º ano do Ensino Médio` }
    const dir = new URL(`../public/pdfs/${chave}/`, import.meta.url)
    await mkdir(dir, { recursive: true })
    if (GERADORES[chave] && faz('listas')) {
      // listas de 7 em diante são manuais e ficam preservadas
      const manuais = (manifesto[chave] ?? []).filter((x) => x.lista > LISTAS)
      manifesto[chave] = []
      for (let lista = 1; lista <= LISTAS; lista++) {
        const m = montar(chave, lista)
        let paginas
        const imprimir = async (gab, k) => {
          const html = pagina(css, h, lista, m, gab, k)
          if (/undefined|NaN|Infinity|\[object/.test(html.replace(css, ''))) throw new Error(`valor inválido em ${codigo} lista ${lista}`)
          await pg.setContent(html, { waitUntil: 'load' })
          await pg.evaluate(() => document.fonts.ready.then(() => 0))
          const pdf = await pg.pdf(opcoesPdf(`${codigo}, lista ${lista}${gab ? ', gabarito' : ''}`))
          return { pdf, n: contar(pdf) }
        }
        for (const gab of [false, true]) {
          let x = await imprimir(gab, 1)
          // se um espaço de resposta um pouco menor economizar uma folha, usa o menor
          if (!gab && x.n > 1 && !codigo.startsWith('EF06')) for (const k of [0.8, 0.62]) { const y = await imprimir(gab, k); if (y.n < x.n) { x = y; break } }
          await writeFile(new URL(`${codigo}-lista-${lista}${gab ? '-gabarito' : ''}.pdf`, dir), x.pdf)
          if (!gab) paginas = x.n
        }
        manifesto[chave].push({ lista, nivel: NIVEIS[m.nivel - 1], questoes: m.qs.length, paginas })
      }
      manifesto[chave].push(...manuais)
    }
    if (PISM[chave] && faz('pism')) {
      const prova = montarPism(chave)
      for (const gab of [false, true]) {
        const html = await paginaPism(css, h, prova, gab)
        if (/undefined|NaN|Infinity|\[object/.test(html.replace(css, '').replace(/base64,[^"]*/g, ''))) throw new Error('valor inválido no PISM de ' + chave)
        await pg.setContent(html, { waitUntil: 'load' })
        await pg.evaluate(() => document.fonts.ready.then(() => 0))
        const pdf = await pg.pdf(opcoesPdf(`${codigo}, PISM${gab ? ', gabarito' : ''}`))
        await writeFile(new URL(`${codigo}-pism${gab ? '-gabarito' : ''}.pdf`, dir), pdf)
        if (!gab) provas[chave] = { criadas: prova.criadas.length, antigas: prova.antigas.length, paginas: contar(pdf) }
      }
    }
    if (ENEM[chave] && faz('enem')) {
      const prova = montarEnem(chave)
      for (const gab of [false, true]) {
        const html = await paginaEnem(css, h, prova, gab)
        if (/undefined|NaN|Infinity|\[object/.test(html.replace(css, '').replace(/base64,[^"]*/g, ''))) throw new Error('valor inválido no ENEM de ' + chave)
        await pg.setContent(html, { waitUntil: 'load' })
        await pg.evaluate(() => document.fonts.ready.then(() => 0))
        const pdf = await pg.pdf(opcoesPdf(`${codigo}, ENEM${gab ? ', gabarito' : ''}`))
        await writeFile(new URL(`${codigo}-enem${gab ? '-gabarito' : ''}.pdf`, dir), pdf)
        if (!gab) provasEnem[chave] = { criadas: prova.criadas.length, antigas: prova.antigas.length, paginas: contar(pdf) }
      }
    }
    console.log(chave, (manifesto[chave] ?? []).map((x) => x.paginas + 'p').join(' '))
  }
  await nav.close()
  await writeFile(arqManifesto, JSON.stringify(Object.fromEntries(Object.entries(manifesto).sort()), null, 1))
  await writeFile(arqPism, JSON.stringify(Object.fromEntries(Object.entries(provas).sort()), null, 1))
  await writeFile(arqEnem, JSON.stringify(Object.fromEntries(Object.entries(provasEnem).sort()), null, 1))
}
