// Gera as listas de exercícios e os gabaritos em PDF.
//   npm run pdfs              todas as habilidades com gerador
//   npm run pdfs EF06MA16     só as habilidades citadas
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

export const GERADORES = { ...ano1, ...ano2, ...ano3, ...ano4, ...ano5, ...ano7, ...ano8, ...ano9, ...numeros, ...algebraGeometria, ...medidasEstatistica }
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
.gab ol.qs>li{margin-bottom:4mm;min-height:7mm;font-size:11.5pt}.gab .r{margin-right:4mm}.gab .fig{margin:2mm 0}`

/** tabelas de planejamento ocupam a largura toda */
const planoLargo = (q) => q.includes('<th>Seu plano</th>') && !q.includes('class="plano"') ? q.replace(/<table>.*?<\/table>/s, (t) => `<div class="plano">${t}</div>`) : q
const pagina = (css, h, lista, { nivel, qs }, gab, k = 1) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${h.codigo} ${h.titulo}: lista ${lista}${gab ? ' (gabarito)' : ''}</title><style>${css}</style></head><body class="a${h.ano} ${gab ? 'gab' : ''}">
<header><div class="marca">SmartMatICA<small>math.smartmatica.com</small></div>${gab ? '<div class="dados">Para conferir depois de tentar</div>' : '<div class="dados"><span>Nome: <span class="lac" style="width:62mm"></span></span><span>Data: ____/____/______</span></div>'}</header>
<h1>${gab ? 'Gabarito: ' : ''}${h.titulo}</h1><p class="sub">${h.codigo}, ${h.ano}º ano. Lista ${lista}, ${NIVEIS[nivel - 1].toLowerCase()}.</p>
<ol class="qs">${qs.map((q) => `<li>${gab ? q.a : planoLargo(q.q) + `<div style="height:${k === 1 ? q.e ?? 18 : Math.max(Math.min(q.e ?? 18, 8), (q.e ?? 18) * k).toFixed(1)}mm"></div>`}</li>`).join('')}</ol></body></html>`

if (process.argv[1] === new URL(import.meta.url).pathname || process.argv[1]?.endsWith('gerar-pdfs.mjs')) {
  const bncc = JSON.parse(await readFile(new URL('../src/data/bncc.json', import.meta.url)))
  const pedidos = process.argv.slice(2), codigos = Object.keys(GERADORES).filter((c) => !pedidos.length || pedidos.includes(c))
  const arqManifesto = new URL('../src/data/listas.json', import.meta.url)
  const manifesto = JSON.parse(await readFile(arqManifesto, 'utf8').catch(() => '{}'))
  const nav = await puppeteer.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }), args: ['--no-sandbox'] })
  const css = await CSS(), pg = await nav.newPage()
  for (const codigo of codigos) {
    const h = bncc.find((x) => x.codigo === codigo), dir = new URL(`../public/pdfs/${codigo}/`, import.meta.url)
    await mkdir(dir, { recursive: true })
    // listas de 7 em diante são manuais e ficam preservadas
    const manuais = (manifesto[codigo] ?? []).filter((x) => x.lista > LISTAS)
    manifesto[codigo] = []
    for (let lista = 1; lista <= LISTAS; lista++) {
      const m = montar(codigo, lista)
      let paginas
      const imprimir = async (gab, k) => {
        const html = pagina(css, h, lista, m, gab, k)
        if (/undefined|NaN|Infinity|\[object/.test(html.replace(css, ''))) throw new Error(`valor inválido em ${codigo} lista ${lista}`)
        await pg.setContent(html, { waitUntil: 'load' })
        await pg.evaluate(() => document.fonts.ready.then(() => 0))
        const pdf = await pg.pdf({ format: 'A4', printBackground: true, tagged: true, outline: false, displayHeaderFooter: true, headerTemplate: '<i></i>', footerTemplate: `<div style="font:8px DejaVu Sans;width:100%;padding:0 16mm;display:flex;justify-content:space-between;color:#444"><span>${codigo}, lista ${lista}${gab ? ', gabarito' : ''}</span><span>página <span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`, margin: { top: '13mm', bottom: '16mm', left: '16mm', right: '16mm' } })
        return { pdf, n: (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length }
      }
      for (const gab of [false, true]) {
        let x = await imprimir(gab, 1)
        // se um espaço de resposta um pouco menor economizar uma folha, usa o menor
        if (!gab && x.n > 1 && !codigo.startsWith('EF06')) for (const k of [0.8, 0.62]) { const y = await imprimir(gab, k); if (y.n < x.n) { x = y; break } }
        await writeFile(new URL(`${codigo}-lista-${lista}${gab ? '-gabarito' : ''}.pdf`, dir), x.pdf)
        if (!gab) paginas = x.n
      }
      manifesto[codigo].push({ lista, nivel: NIVEIS[m.nivel - 1], questoes: m.qs.length, paginas })
    }
    manifesto[codigo].push(...manuais)
    console.log(codigo, manifesto[codigo].map((x) => x.paginas + 'p').join(' '))
  }
  await nav.close()
  await writeFile(arqManifesto, JSON.stringify(Object.fromEntries(Object.entries(manifesto).sort()), null, 1))
}
