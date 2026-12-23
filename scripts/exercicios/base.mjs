// Ferramentas comuns aos geradores: sorteio reprodutível, formatação em
// português, frações em HTML e figuras em SVG.

/** Sorteio com semente: a mesma lista sai sempre igual. */
export function sorteio(semente) {
  let h = 1779033703 ^ semente.length
  for (const c of semente) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19) }
  let a = h >>> 0
  const f = () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const int = (min, max) => min + Math.floor(f() * (max - min + 1))
  const um = (l) => l[int(0, l.length - 1)]
  const mistura = (l) => {
    const c = [...l]
    for (let i = c.length - 1; i > 0; i--) { const j = int(0, i); [c[i], c[j]] = [c[j], c[i]] }
    return c
  }
  const varios = (l, n) => mistura(l).slice(0, n)
  /** n valores diferentes produzidos por fn */
  const distintos = (n, fn, chave = String) => {
    const v = new Map()
    for (let k = 0; v.size < n && k < 2000; k++) { const x = fn(); if (!v.has(chave(x))) v.set(chave(x), x) }
    return [...v.values()]
  }
  return { int, um, mistura, varios, distintos, sim: () => f() < 0.5 }
}

export const mdc = (a, b) => (b ? mdc(b, a % b) : Math.abs(a))
export const mmc = (a, b) => (a * b) / mdc(a, b)
export const divisores = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0)
export const primo = (n) => n > 1 && divisores(n).length === 2

// ---------- texto ----------
export const num = (v, casas) => {
  const r = casas === undefined ? String(+v.toFixed(6)) : v.toFixed(casas)
  const [i, d] = r.replace('-', '').split('.')
  return (v < 0 ? '−' : '') + (i.length > 3 ? i.replace(/\B(?=(\d{3})+$)/g, '.') : i) + (d ? ',' + d : '')
}
export const reais = (v) => 'R$&nbsp;' + num(v, 2)
export const fr = (n, d) => `<span class="fr"><i>${n}</i><i>${d}</i></span>`
export const simp = (n, d) => { const g = mdc(n, d); return [n / g, d / g] }
export const frs = (n, d) => { const [a, b] = simp(n, d); return b === 1 ? String(a) : fr(a, b) }
/** fração simplificada; se for imprópria mostra também a forma mista */
export const frm = (n, d) => {
  const [a, b] = simp(n, d)
  if (b === 1 || a < b) return frs(a, b)
  return `${fr(a, b)} ou ${Math.floor(a / b)}${fr(a % b, b)}`
}
export const eLista = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1))
export const itens = (l, col = 1) => `<ol class="itens c${col}">${l.map((x) => `<li>${x}</li>`).join('')}</ol>`
export const letra = (i) => 'abcdefghijkl'[i]
/** gabarito "a) ...  b) ..." */
export const resp = (l) => l.map((x, i) => `<span class="r"><b>${letra(i)})</b> ${x}</span>`).join(' ')
export const lac = (mm = 16) => `<span class="lac" style="width:${mm}mm"></span>`
export const tabela = (cab, linhas) =>
  `<table><thead><tr>${cab.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${linhas
    .map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
export const opcoes = (l) => `<ul class="ops">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`
export const vf = (l) => `<ul class="vf">${l.map((x) => `<li>(&nbsp;&nbsp;&nbsp;&nbsp;) ${x}</li>`).join('')}</ul>`

const U = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove']
const D = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa']
const C = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos']
const ate999 = (n) => {
  if (n === 100) return 'cem'
  const p = []
  if (n >= 100) p.push(C[Math.floor(n / 100)])
  const r = n % 100
  if (r) { if (r < 20) p.push(U[r]); else { p.push(D[Math.floor(r / 10)]); if (r % 10) p.push(U[r % 10]) } }
  return p.join(' e ')
}
export const extenso = (n) => {
  if (n === 0) return 'zero'
  const mi = Math.floor(n / 1e6), ml = Math.floor(n / 1000) % 1000, u = n % 1000
  const p = []
  if (mi) p.push(ate999(mi) + (mi === 1 ? ' milhão' : ' milhões'))
  if (ml) p.push(ml === 1 ? 'mil' : ate999(ml) + ' mil')
  if (u) p.push(ate999(u))
  if (p.length === 1) return p[0]
  const fim = p.pop()
  const ultimo = u || ml
  const e = ultimo <= 100 || ultimo % 100 === 0
  return p.join(', ') + (e ? ' e ' : ' ') + fim
}
const ROM = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
export const romano = (n) => ROM.reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v } return s }, '')

export const NOMES = ['Ana', 'Bia', 'Caio', 'Davi', 'Elisa', 'Fábio', 'Gabi', 'Heitor', 'Iara', 'João', 'Kauã', 'Lara', 'Miguel', 'Nina', 'Otávio', 'Paula', 'Rafa', 'Sofia', 'Téo', 'Yasmin']

// ---------- figuras ----------
const T = '#1c1c1c', M = '#8a8a8a', G = '#cfcfcf', F = '#e4e4e4'
export const svg = (w, h, c, mm) => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="width:${mm ?? w * 0.3}mm">${c}</svg>`
export const ln = (x1, y1, x2, y2, s = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${T}" stroke-width="1.6" ${s}/>`
export const tx = (x, y, t, s = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${s}>${t}</text>`
export const pol = (p, s = `fill="${F}"`) => `<polygon points="${p.map((q) => q.map((v) => +v.toFixed(2)).join(',')).join(' ')}" stroke="${T}" stroke-width="1.8" stroke-linejoin="round" ${s}/>`
const cinza = (l = 1) => `stroke="${G}" stroke-width="${l}"`

/** Plano cartesiano do 1º quadrante. pontos: [{x,y,n}], pol: [[x,y]...] */
export function plano({ max = 8, maxY = max, pontos = [], poligono, caminho, u = 24 }) {
  const ox = 26, oy = 26 + maxY * u, X = (x) => ox + x * u, Y = (y) => oy - y * u
  let c = ''
  for (let i = 0; i <= max; i++) c += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(maxY)}" ${cinza()}/>` + tx(X(i), Y(0) + 15, i, 'class="p"')
  for (let i = 0; i <= maxY; i++) c += `<line x1="${X(0)}" y1="${Y(i)}" x2="${X(max)}" y2="${Y(i)}" ${cinza()}/>` + (i ? tx(X(0) - 11, Y(i) + 4, i, 'class="p"') : '')
  c += ln(X(0), Y(0), X(max) + 14, Y(0)) + ln(X(0), Y(0), X(0), Y(maxY) - 10)
  c += `<path d="M${X(max) + 18} ${Y(0)}l-8 -4v8z M${X(0)} ${Y(maxY) - 14}l-4 8h8z" fill="${T}"/>` + tx(X(max) + 20, Y(0) + 15, 'x', 'class="it"') + tx(X(0) + 12, Y(maxY) - 3, 'y', 'class="it"')
  if (poligono) c += pol(poligono.map(([x, y]) => [X(x), Y(y)]), `fill="${F}" fill-opacity=".7"`)
  if (caminho) c += `<polyline points="${caminho.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}" fill="none" stroke="${T}" stroke-width="2.4"/>`
  for (const p of pontos) c += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.8" fill="${T}"/>` + `<text x="${X(p.x) + 6}" y="${Y(p.y) - 6}" class="b halo">${p.n}</text>`
  return svg(X(max) + 32, oy + 22, c)
}

/** Malha quadriculada com polígonos em coordenadas da malha (y para baixo) */
export function malha(cols, lins, polis = [], { u = 16, extra = '' } = {}) {
  let c = ''
  for (let i = 0; i <= cols; i++) c += `<line x1="${1 + i * u}" y1="1" x2="${1 + i * u}" y2="${1 + lins * u}" ${cinza()}/>`
  for (let i = 0; i <= lins; i++) c += `<line x1="1" y1="${1 + i * u}" x2="${1 + cols * u}" y2="${1 + i * u}" ${cinza()}/>`
  for (const p of polis) c += pol(p.map(([x, y]) => [1 + x * u, 1 + y * u]), `fill="${F}" fill-opacity=".75"`)
  return svg(cols * u + 2, lins * u + 2, c + extra)
}

/** Reta numérica. marcas: [{v (em passos), t}] acima; rotulos: {passo: texto} abaixo */
export function reta(passos, rotulos, marcas = [], larg = 520) {
  const X = (i) => 20 + (i * (larg - 50)) / passos
  let c = ln(8, 34, larg - 8, 34) + `<path d="M${larg - 2} 34l-9 -4v8z" fill="${T}"/>`
  for (let i = 0; i <= passos; i++) c += ln(X(i), rotulos[i] !== undefined ? 26 : 29, X(i), rotulos[i] !== undefined ? 42 : 39)
  for (const [i, t] of Object.entries(rotulos)) c += tx(X(+i), 57, t)
  for (const m of marcas) c += `<circle cx="${X(m.v)}" cy="34" r="4.5" fill="${T}"/>` + tx(X(m.v), 18, m.t, 'class="b"')
  return svg(larg, 62, c)
}

export function barra(n, d, larg = 220) {
  let c = ''
  for (let i = 0; i < d; i++) c += `<rect x="${1 + (i * larg) / d}" y="1" width="${larg / d}" height="26" fill="${i < n ? '#bdbdbd' : '#fff'}" stroke="${T}" stroke-width="1.4"/>`
  return svg(larg + 2, 28, c)
}
const polar = (cx, cy, r, g) => [cx + r * Math.cos((g * Math.PI) / 180), cy - r * Math.sin((g * Math.PI) / 180)]
/** Círculo em partes iguais. rot: textos; cheias: quantas pintadas */
export function roda(partes, { cheias = 0, rot = [], r = 52, seta = false } = {}) {
  const c0 = r + 4, a = 360 / partes
  let c = ''
  for (let i = 0; i < partes; i++) {
    const [x1, y1] = polar(c0, c0, r, 90 - i * a), [x2, y2] = polar(c0, c0, r, 90 - (i + 1) * a)
    c += `<path d="M${c0} ${c0}L${x1} ${y1}A${r} ${r} 0 ${a > 180 ? 1 : 0} 1 ${x2} ${y2}Z" fill="${i < cheias ? '#bdbdbd' : '#fff'}" stroke="${T}" stroke-width="1.5"/>`
    if (rot[i] !== undefined) { const [x, y] = polar(c0, c0, r * 0.66, 90 - (i + 0.5) * a); c += tx(x, y + 4, rot[i], 'class="b"') }
  }
  if (seta) c += `<path d="M${c0 - 4} ${c0}L${c0} ${c0 - r * 0.42}L${c0 + 4} ${c0}Z" fill="${T}"/><circle cx="${c0}" cy="${c0}" r="4" fill="${T}"/>`
  return svg(c0 * 2, c0 * 2, c)
}

/** Ângulo de g graus com um lado em "giro"; l = comprimentos dos lados */
export function angulo(g, { giro = 0, l = 80, l2 = l, nome = '', arco = true } = {}) {
  const pts = [[0, 0], polar(0, 0, l, giro), polar(0, 0, l2, giro + g), polar(0, 0, 24, giro + g / 2)]
  for (let k = 0; k <= g; k += 10) pts.push(polar(0, 0, 22, giro + k))
  const mx = Math.min(...pts.map((p) => p[0])) - 12, my = Math.min(...pts.map((p) => p[1])) - 8
  const w = Math.max(...pts.map((p) => p[0])) - mx + 8, h = Math.max(...pts.map((p) => p[1])) - my + (nome ? 24 : 8)
  const q = (p) => [p[0] - mx, p[1] - my], [o, a, b] = pts.slice(0, 3).map(q)
  let c = ln(...o, ...a) + ln(...o, ...b)
  if (arco && g === 90) { const s = 13, e = q(polar(0, 0, s, giro)), f = q(polar(0, 0, s * Math.SQRT2, giro + 45)), k = q(polar(0, 0, s, giro + 90)); c += `<polyline points="${e} ${f} ${k}" fill="none" stroke="${T}" stroke-width="1.3"/>` }
  else if (arco) { const e = q(polar(0, 0, 18, giro)), f = q(polar(0, 0, 18, giro + g)); c += `<path d="M${e}A18 18 0 ${g > 180 ? 1 : 0} 0 ${f}" fill="none" stroke="${T}" stroke-width="1.3"/>` }
  if (nome) c += tx(w / 2, h - 5, nome, 'class="b"')
  return svg(w, h, c)
}

/** Transferidor de 180° com semirretas em cada grau de "lados" */
export function transferidor(lados, nomes = []) {
  const R = 150, cx = 172, cy = 172
  let c = `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z" fill="#fff" stroke="${T}" stroke-width="1.5"/>`
  for (let g = 0; g <= 180; g++) {
    const t = g % 10 === 0 ? 14 : g % 5 === 0 ? 10 : 5
    c += `<path d="M${polar(cx, cy, R, g)}L${polar(cx, cy, R - t, g)}" stroke="${T}" stroke-width="${g % 10 ? 0.6 : 1.1}"/>`
    if (g % 10 === 0) { const [x, y] = polar(cx, cy, R - 24, g); c += tx(x, y + 3, g, 'class="mi"') }
  }
  lados.forEach((g, i) => { c += ln(cx, cy, ...polar(cx, cy, R + 6, g), 'stroke-width="2.2"'); const [x, y] = polar(cx, cy, R + 15, g); c += tx(x, y + 4, nomes[i] ?? '', 'class="b"') })
  return svg(344, 190, c + `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${T}"/>` + tx(cx, cy + 15, 'O', 'class="b"'))
}

export function colunas(dados, { max, passo, eixoY = '', eixoX = '', titulo = '', fonte = '', larg = 330, vazio = false }) {
  const h = 130, x0 = 48, y0 = 28 + h, W = larg - x0 - 10, bw = W / dados.length
  let c = titulo ? `<text x="${x0}" y="14" class="b">${titulo}</text>` : ''
  for (let v = 0; v <= max; v += passo) { const y = y0 - (v / max) * h; c += `<line x1="${x0}" y1="${y}" x2="${larg - 8}" y2="${y}" ${cinza()}/>` + `<text x="${x0 - 6}" y="${y + 4}" text-anchor="end" class="p">${num(v)}</text>` }
  dados.forEach(([n, v], i) => {
    if (!vazio) c += `<rect x="${x0 + i * bw + bw * 0.2}" y="${y0 - (v / max) * h}" width="${bw * 0.6}" height="${(v / max) * h}" fill="#bdbdbd" stroke="${T}" stroke-width="1.2"/>`
    if (!vazio || n) c += tx(x0 + (i + 0.5) * bw, y0 + 15, n, 'class="p"')
  })
  c += ln(x0, y0, larg - 6, y0) + ln(x0, 22, x0, y0)
  if (eixoY) c += `<text transform="translate(11 ${y0 - h / 2}) rotate(-90)" text-anchor="middle" class="p">${eixoY}</text>`
  if (eixoX) c += tx(x0 + W / 2, y0 + 31, eixoX, 'class="p"')
  if (fonte) c += `<text x="${x0}" y="${y0 + 46}" class="mi">${fonte}</text>`
  return svg(larg, y0 + (fonte ? 52 : eixoX ? 36 : 20), c)
}
export function linhas(dados, { max, passo, titulo = '', eixoY = '', eixoX = '', larg = 360 }) {
  const h = 120, x0 = 48, y0 = 28 + h, W = larg - x0 - 24, X = (i) => x0 + 12 + (i * W) / (dados.length - 1), Y = (v) => y0 - (v / max) * h
  let c = `<text x="${x0}" y="14" class="b">${titulo}</text>`
  for (let v = 0; v <= max; v += passo) c += `<line x1="${x0}" y1="${Y(v)}" x2="${larg - 6}" y2="${Y(v)}" ${cinza()}/><text x="${x0 - 6}" y="${Y(v) + 4}" text-anchor="end" class="p">${num(v)}</text>`
  c += `<polyline points="${dados.map((d, i) => X(i) + ',' + Y(d[1])).join(' ')}" fill="none" stroke="${T}" stroke-width="2"/>`
  dados.forEach(([n, v], i) => { c += `<circle cx="${X(i)}" cy="${Y(v)}" r="3.6" fill="${T}"/>` + tx(X(i), y0 + 15, n, 'class="p"') })
  c += ln(x0, y0, larg - 4, y0) + ln(x0, 22, x0, y0) + `<text transform="translate(11 ${y0 - h / 2}) rotate(-90)" text-anchor="middle" class="p">${eixoY}</text>` + tx(x0 + W / 2, y0 + 31, eixoX, 'class="p"')
  return svg(larg, y0 + 36, c)
}

/** Fluxograma: nós {id,x,y,t,k:'ini'|'op'|'dec',w,h} e setas [de,para,rótulo] (ortogonais) */
export function fluxo(nos, setas, w, h) {
  const n = Object.fromEntries(nos.map((o) => [o.id, { w: 120, h: 34, ...o }]))
  let c = `<defs><marker id="s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${T}"/></marker></defs>`
  for (const [a, b, r, via] of setas) {
    const A = n[a], B = n[b]
    let d, lx, ly
    if (via) { d = via; [lx, ly] = [via.lx, via.ly]; d = via.d }
    else if (Math.abs(A.x - B.x) < 2) { const s = B.y > A.y ? 1 : -1; d = `M${A.x} ${A.y + (s * A.h) / 2}V${B.y - (s * B.h) / 2}`; lx = A.x + 17; ly = (A.y + (s * A.h) / 2 + B.y - (s * B.h) / 2) / 2 + 4 }
    else if (Math.abs(A.y - B.y) < 2) { const s = B.x > A.x ? 1 : -1; d = `M${A.x + (s * A.w) / 2} ${A.y}H${B.x - (s * B.w) / 2}`; lx = (A.x + (s * A.w) / 2 + B.x - (s * B.w) / 2) / 2; ly = A.y - 6 }
    else { const s = B.x > A.x ? 1 : -1; d = `M${A.x + (s * A.w) / 2} ${A.y}H${B.x}V${B.y - (Math.sign(B.y - A.y) * B.h) / 2}`; lx = A.x + (s * A.w) / 2 + s * 16; ly = A.y - 6 }
    c += `<path d="${d}" fill="none" stroke="${T}" stroke-width="1.5" marker-end="url(#s)"/>` + (r ? tx(lx, ly, r, 'class="p b"') : '')
  }
  for (const o of Object.values(n)) {
    const { x, y, w: W, h: H } = o
    c += o.k === 'dec' ? pol([[x, y - H / 2], [x + W / 2, y], [x, y + H / 2], [x - W / 2, y]], 'fill="#fff"')
      : `<rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="${o.k === 'ini' ? H / 2 : 0}" fill="${o.k === 'ini' ? F : '#fff'}" stroke="${T}" stroke-width="1.6"/>`
    const L = String(o.t).split('\n')
    L.forEach((t, i) => (c += tx(x, y + 4 + (i - (L.length - 1) / 2) * 14, t, 'class="p"')))
  }
  return svg(w, h, c)
}

/** Balança de dois pratos com caixas */
export function balanca(esq, dir) {
  const prato = (cx, l) => {
    const w = 34, tot = l.length * (w + 4) - 4
    return `<path d="M${cx - 88} 60h176" stroke="${T}" stroke-width="3"/>` + ln(cx, 60, cx, 74) + l.map((t, i) => `<rect x="${cx - tot / 2 + i * (w + 4)}" y="26" width="${w}" height="32" rx="${/[a-z?]/i.test(t) ? 0 : 6}" fill="${/[a-z?]/i.test(t) ? '#cfcfcf' : '#fff'}" stroke="${T}" stroke-width="1.5"/>` + tx(cx - tot / 2 + i * (w + 4) + w / 2, 47, t, 'class="b"')).join('')
  }
  return svg(400, 108, prato(100, esq) + prato(300, dir) + `<path d="M100 74H300M200 74L184 104H216Z" stroke="${T}" stroke-width="2" fill="${F}"/>`)
}

/** Polígono regular com n lados */
export const regular = (n, r = 40, giro = 90 - (n % 2 ? 0 : 180 / n)) => Array.from({ length: n }, (_, i) => polar(r + 4, r + 4, r, giro + (360 * i) / n))
export const figPol = (p, extra = '', w, h) => svg(w ?? Math.max(...p.map((q) => q[0])) + 6, h ?? Math.max(...p.map((q) => q[1])) + 6, pol(p) + extra)
export const lado = (figs) => `<div class="figs">${figs.map((f, i) => `<figure>${f.f ?? f}${f.n === undefined ? '' : `<figcaption>${f.n}</figcaption>`}</figure>`).join('')}</div>`

/** Prisma ou pirâmide de base regular com n lados, em perspectiva simples */
export function solido(tipo, n) {
  const R = 42, k = 0.38, cx = 50, giro = n === 4 ? 25 : n === 3 ? 68 : n === 6 ? 12 : 105
  const b = Array.from({ length: n }, (_, i) => { const g = giro + (360 * i) / n; return [cx + R * Math.cos((g * Math.PI) / 180), R * k * Math.sin((g * Math.PI) / 180), Math.sin((g * Math.PI) / 180)] })
  const yb = 112, yt = 22, base = b.map((p) => [p[0], yb + p[1]]), topo = tipo === 'prisma' ? b.map((p) => [p[0], yt + p[1]]) : b.map(() => [cx, 8])
  const xs = b.map((p) => p[0]), im = xs.indexOf(Math.min(...xs)), iM = xs.indexOf(Math.max(...xs))
  // vértice atrás = parte de trás da base e não é extremo lateral
  const tras = b.map((p, i) => i !== im && i !== iM && p[1] < b[im][1] + ((b[iM][1] - b[im][1]) * (p[0] - xs[im])) / (xs[iM] - xs[im]))
  const seg = (p, q, t) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${t ? M : T}" stroke-width="${t ? 1.1 : 1.8}" ${t ? 'stroke-dasharray="4 3"' : ''} stroke-linecap="round"/>`
  let a = '', f = ''
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, meio = [(b[i][0] + b[j][0]) / 2, (b[i][1] + b[j][1]) / 2]
    const t = tras[i] || tras[j] || (n > 2 && meio[1] < b[im][1] + ((b[iM][1] - b[im][1]) * (meio[0] - xs[im])) / (xs[iM] - xs[im]) - 0.01) || (n === 3 && [i, j].includes(im) && [i, j].includes(iM))
    const s = seg(base[i], base[j], t); t ? (a += s) : (f += s)
    const v = seg(base[i], topo[i], tras[i]); tras[i] ? (a += v) : (f += v)
    if (tipo === 'prisma') f += seg(topo[i], topo[j], false)
  }
  return svg(100, 132, a + f, 26)
}
/** Bloco retangular de cubinhos a×b×c (c = altura) */
export function cubos(a, b, c, u = 17) {
  const p = u * 0.45, W = a * u + b * p, H = c * u + b * p
  let s = ''
  for (let i = 0; i < a; i++) for (let k = 0; k < c; k++) s += pol([[i * u, b * p + k * u], [(i + 1) * u, b * p + k * u], [(i + 1) * u, b * p + (k + 1) * u], [i * u, b * p + (k + 1) * u]], 'fill="#fff"')
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const y = b * p - j * p, x = i * u + j * p; s += pol([[x, y], [x + u, y], [x + u + p, y - p], [x + p, y - p]], `fill="${F}"`) }
  for (let j = 0; j < b; j++) for (let k = 0; k < c; k++) { const x = a * u + j * p, y = b * p - j * p + k * u; s += pol([[x, y], [x + p, y - p], [x + p, y - p + u], [x, y + u]], 'fill="#bdbdbd"') }
  return svg(W + 4, H + 4, `<g transform="translate(2 2)">${s}</g>`)
}
