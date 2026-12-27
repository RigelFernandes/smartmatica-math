// Modelos e figuras usados em vários anos escolares.
// Um modelo devolve [pergunta, resposta, espaço em mm].
import { num, reais, fr, eLista, itens, resp, lac, tabela, vf, NOMES, svg, ln, tx, pol, colunas, regular, solido } from './base.mjs'

const T = '#1c1c1c', F = '#e4e4e4', C = '#bdbdbd'
export const nv = (n, ...v) => v[Math.min(n, v.length) - 1]
export const V = (b) => (b ? 'V' : 'F')
/** Várias perguntas do mesmo tipo: fn devolve [texto, resposta] */
export const serie = (r, q, k, fn, col = 1, e = 0) => { const l = r.distintos(k, fn, (x) => x[0]); return [q + itens(l.map((x) => x[0]), col), resp(l.map((x) => x[1])), e] }
export const VF = (r, k, l, q = 'Marque V (verdadeiro) ou F (falso).') => { const s = r.varios(l, k); return [q + vf(s.map((x) => x[0])), s.map((x) => V(x[1]) + (x[2] ? ` (${x[2]})` : '')).join('; '), 0] }
/** Escolhe k itens de uma lista fixa [texto, resposta] */
export const escolha = (r, q, k, l, col = 1, e = 0) => { const s = r.varios(l, k); return [q + itens(s.map((x) => x[0]), col), resp(s.map((x) => x[1])), e] }
export const pessoal = (r, l, e = 40) => { const x = r.um(l); return [x[0], x[1] ?? 'Resposta pessoal.', x[2] ?? e] }
export const ordenar = (r, l, q, f = num) => { const cres = r.sim(), s = [...l].sort((a, b) => a - b); if (!cres) s.reverse(); return [`${q ?? 'Escreva os números'} em ordem ${cres ? 'crescente (do menor para o maior)' : 'decrescente (do maior para o menor)'}: ${l.map((x) => f(x)).join(' &nbsp; ')}`, s.map((x) => f(x)).join(', '), 14] }
export const sequencia = (r, a, p, k, falta = 3, f = num) => { const l = Array.from({ length: k }, (_, i) => a + p * i), m = r.varios([...Array(k - 2).keys()].map((i) => i + 2), falta); return { t: l.map((x, i) => (m.includes(i) ? lac(14) : f(x))).join(', &nbsp;'), a: m.sort((x, y) => x - y).map((i) => f(l[i])).join(', '), l } }

// ---------- problemas ----------
const COISAS = ['figurinhas', 'bolinhas de gude', 'adesivos', 'lápis de cor', 'conchas', 'cartas', 'selos']
const pl = (k, s) => (k === 1 ? { figurinhas: 'figurinha', 'bolinhas de gude': 'bolinha de gude', adesivos: 'adesivo', 'lápis de cor': 'lápis de cor', conchas: 'concha', cartas: 'carta', selos: 'selo' }[s] ?? s : s)
export const qtd = (k, s) => `${num(k)} ${pl(k, s)}`
/** Problema de adição ou subtração com números de min a max */
export const probSoma = (r, min, max, e = 26, tipos = 6) => {
  const [p, q] = r.varios(NOMES, 2), c = r.um(COISAS), k = r.int(0, tipos - 1), b = r.int(min, Math.floor(max * 0.45)), a = r.int(b + 1, Math.max(b + 2, Math.floor(max * 0.55)))
  return [
    [`${p} tem ${qtd(a, c)} e ${q} tem ${qtd(b, c)}. Quantos itens os dois têm juntos?`, `${num(a)} + ${num(b)} = ${num(a + b)} ${c}`],
    [`${p} tinha ${qtd(a, c)} e deu ${num(b)} para ${q}. Com quantos itens ${p} ficou?`, `${num(a)} − ${num(b)} = ${qtd(a - b, c)}`],
    [`${p} tinha ${qtd(a, c)} e ganhou mais ${num(b)}. Com quantos itens ficou?`, `${num(a)} + ${num(b)} = ${num(a + b)} ${c}`],
    [`Em uma caixa há ${num(a + b)} ${c}. Dessas peças, ${num(a)} são novas e as outras são usadas. Quantas são usadas?`, `${num(a + b)} − ${num(a)} = ${num(b)}`],
    [`${p} tem ${qtd(a, c)} e ${q} tem ${num(b)}. Quem tem mais? Quantos a mais?`, `${p}, com ${num(a - b)} a mais (${num(a)} − ${num(b)})`],
    [`${p} quer juntar ${num(a + b)} ${c} e já tem ${num(a)}. Quantos itens faltam?`, `${num(a + b)} − ${num(a)} = ${num(b)}`],
  ][k].concat(e)
}
export const probMult = (r, fat, maxB, e = 26) => {
  const a = r.um(fat), b = r.int(2, maxB), p = r.um(NOMES), t = num(a * b)
  return r.um([
    [`Uma caixa tem ${num(b)} bombons. Quantos bombons há em ${a} caixas iguais?`, `${a} × ${num(b)} = ${t} bombons`],
    [`${p} organizou cadeiras em ${a} fileiras com ${num(b)} cadeiras cada uma. Quantas cadeiras usou?`, `${a} × ${num(b)} = ${t} cadeiras`],
    [`Cada pacote custa ${reais(b)}. Quanto custam ${a} pacotes?`, `${a} × ${num(b)} = ${reais(a * b)}`],
    [`Uma parede tem ${a} linhas de azulejos, com ${num(b)} azulejos em cada linha. Quantos azulejos são ao todo?`, `${a} × ${num(b)} = ${t} azulejos`],
    [`${p} lê ${num(b)} páginas por dia. Quantas páginas lê em ${a} dias?`, `${a} × ${num(b)} = ${t} páginas`],
  ]).concat(e)
}
export const probDiv = (r, divs, maxQ, comResto, e = 26) => {
  const d = r.um(divs), q = r.int(2, maxQ), s = comResto ? r.int(1, d - 1) : 0, t = d * q + s, R = s ? ` e ${s === 1 ? 'sobra 1' : `sobram ${s}`}` : ''
  return r.um([
    [`${num(t)} balas serão repartidas igualmente entre ${d} crianças. Quantas balas cada uma recebe?${s ? ' Quantas sobram?' : ''}`, `${num(t)} ÷ ${d} = ${num(q)}${R}`],
    [`Uma padaria tem ${num(t)} pães e coloca ${d} em cada saco. Quantos sacos ficam cheios?${s ? ' Quantos pães sobram?' : ''}`, `${num(t)} ÷ ${d} = ${num(q)} sacos${R}`],
    [`${r.um(NOMES)} vai guardar ${num(t)} livros em ${d} prateleiras, com a mesma quantidade em cada uma. Quantos livros ficam em cada prateleira?${s ? ' Quantos sobram?' : ''}`, `${num(t)} ÷ ${d} = ${num(q)} livros${R}`],
  ]).concat(e)
}

// ---------- contagem e dinheiro ----------
const PECAS = {
  bola: (x, y, s) => `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.4}" fill="${C}" stroke="${T}" stroke-width="1.3"/>`,
  estrela: (x, y, s) => pol(Array.from({ length: 10 }, (_, i) => { const g = (-90 + i * 36) * Math.PI / 180, R = s * (i % 2 ? 0.2 : 0.46); return [x + s / 2 + R * Math.cos(g), y + s / 2 + R * Math.sin(g)] }), 'fill="#fff"'),
  quadrado: (x, y, s) => `<rect x="${x + s * 0.13}" y="${y + s * 0.13}" width="${s * 0.74}" height="${s * 0.74}" fill="#fff" stroke="${T}" stroke-width="1.5"/>`,
  triangulo: (x, y, s) => pol([[x + s * 0.5, y + s * 0.1], [x + s * 0.92, y + s * 0.88], [x + s * 0.08, y + s * 0.88]]),
  peixe: (x, y, s) => `<path d="M${x + s * 0.06} ${y + s / 2}Q${x + s * 0.34} ${y + s * 0.08} ${x + s * 0.6} ${y + s / 2}L${x + s * 0.8} ${y + s * 0.25}V${y + s * 0.75}L${x + s * 0.6} ${y + s / 2}Q${x + s * 0.34} ${y + s * 0.92} ${x + s * 0.06} ${y + s / 2}Z" fill="#fff" stroke="${T}" stroke-width="1.4"/><circle cx="${x + s * 0.28}" cy="${y + s * 0.45}" r="1.6"/>`,
}
export const TIPOS = Object.keys(PECAS)
export const colecao = (k, tipo = 'bola', col = 10, s = 24) => svg(col * s + 2, Math.ceil(k / col) * s + 2, Array.from({ length: k }, (_, i) => PECAS[tipo](1 + (i % col) * s, 1 + Math.floor(i / col) * s, s)).join(''))
/** Sequência de peças; '?' vira um espaço em branco */
export const fila = (l, s = 30) => svg(l.length * (s + 6) + 2, s + 4, l.map((t, i) => (t === '?' ? `<path d="M${2 + i * (s + 6)} ${s}h${s - 2}" stroke="${T}" stroke-width="1.6"/>` : PECAS[t](1 + i * (s + 6), 1, s))).join(''))
/** Material dourado: placas (100), barras (10) e cubinhos (1) */
export const dourado = (v) => { const c = Math.floor(v / 100), d = Math.floor(v / 10) % 10, u = v % 10, z = 5; let x = 1, s = ''; const g = (x, y, a, b) => `<path d="${Array.from({ length: a + 1 }, (_, i) => `M${x + i * z} ${y}v${b * z}`).join('')}${Array.from({ length: b + 1 }, (_, i) => `M${x} ${y + i * z}h${a * z}`).join('')}" fill="none" stroke="${T}" stroke-width=".7"/>`; for (let i = 0; i < c; i++, x += 58) s += g(x, 1, 10, 10); for (let i = 0; i < d; i++, x += 10) s += g(x, 1, 1, 10); x += 6; for (let i = 0; i < u; i++) s += g(x + (i % 3) * 9, 1 + Math.floor(i / 3) * 9, 1, 1); return svg(x + 30, 54, s, (x + 30) * 0.36) }
export const dinheiro = (l) => { let x = 2, s = ''; for (const v of l) { if (v >= 2) { s += `<rect x="${x}" y="8" width="74" height="36" fill="#fff" stroke="${T}" stroke-width="1.6"/><rect x="${x + 4}" y="12" width="66" height="28" fill="none" stroke="#999"/>` + tx(x + 37, 31, `R$ ${v}`, 'class="b"'); x += 82 } else { s += `<circle cx="${x + 23}" cy="26" r="22" fill="${F}" stroke="${T}" stroke-width="1.6"/>` + (v === 1 ? tx(x + 23, 30, 'R$ 1', 'class="p b"') : tx(x + 23, 26, Math.round(v * 100), 'class="p b"') + tx(x + 23, 37, 'cent.', 'class="mi"')); x += 52 } } return svg(x, 52, s, x * 0.27) }
export const somaD = (l) => +l.reduce((a, b) => a + b, 0).toFixed(2)
export const relogio = (h, m = 0, vazio = false) => { let c = `<circle cx="50" cy="50" r="46" fill="#fff" stroke="${T}" stroke-width="2"/>`; const q = (R, g) => [50 + R * Math.sin((g * Math.PI) / 180), 50 - R * Math.cos((g * Math.PI) / 180)]; for (let i = 0; i < 60; i++) { const a = q(46, i * 6), b = q(i % 5 ? 44 : 42, i * 6); c += `<path d="M${a}L${b}" stroke="${T}"/>` } for (let i = 1; i <= 12; i++) { const [x, y] = q(35, i * 30); c += tx(x, y + 4, i, 'class="p"') } if (!vazio) c += `<path d="M50 50L${q(20, (h % 12) * 30 + m / 2)}" stroke="${T}" stroke-width="4" stroke-linecap="round"/><path d="M50 50L${q(30, m * 6)}" stroke="${T}" stroke-width="2" stroke-linecap="round"/>`; return svg(100, 100, c + '<circle cx="50" cy="50" r="3"/>', 29) }
export const hh = (h, m = 0) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
export const digital = (h, m = 0) => svg(84, 36, `<rect x="2" y="2" width="80" height="32" rx="5" fill="#fff" stroke="${T}" stroke-width="2"/><text x="42" y="25" text-anchor="middle" style="font-size:20px" class="b">${h === null ? ':' : hh(h, m)}</text>`, 26)
export const hm = (t) => `${Math.floor(t / 60)}h${t % 60 ? String(t % 60).padStart(2, '0') : ''}`
export const dur = (t) => [Math.floor(t / 60) && `${Math.floor(t / 60)} h`, t % 60 && `${t % 60} min`].filter(Boolean).join(' ')
export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
export const SEMANA = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado']
export const diaSem = (a, m, d) => new Date(Date.UTC(a, m, d)).getUTCDay()
export const ultimo = (a, m) => new Date(Date.UTC(a, m + 1, 0)).getUTCDate()
export const calendario = (a, m, falta = []) => { const i = diaSem(a, m, 1), c = [...Array(i).fill(''), ...Array.from({ length: ultimo(a, m) }, (_, k) => (falta.includes(k + 1) ? '&nbsp;' : k + 1))]; while (c.length % 7) c.push(''); const L = []; for (let k = 0; k < c.length; k += 7) L.push(c.slice(k, k + 7)); return `<p><b>${MESES[m].replace(/^./, (x) => x.toUpperCase())} de ${a}</b></p>` + tabela(['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], L) }

// ---------- formas ----------
export const forma = (nome, giro = 0, s = 70, fill = F) => { const m = s / 2, k = s * 0.42, a = { círculo: `<circle cx="${m}" cy="${m}" r="${k}" fill="${fill}" stroke="${T}" stroke-width="1.8"/>`, quadrado: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [x * k * 0.72, y * k * 0.72]), retângulo: [[-1, -0.5], [1, -0.5], [1, 0.5], [-1, 0.5]].map(([x, y]) => [x * k * 0.95, y * k * 0.95]), triângulo: [[0, -0.95], [0.85, 0.6], [-0.85, 0.6]].map(([x, y]) => [x * k, y * k]), trapézio: [[-0.5, -0.5], [0.5, -0.5], [1, 0.5], [-1, 0.5]].map(([x, y]) => [x * k, y * k]), paralelogramo: [[-0.5, -0.5], [1, -0.5], [0.5, 0.5], [-1, 0.5]].map(([x, y]) => [x * k, y * k]), losango: [[0, -1], [0.65, 0], [0, 1], [-0.65, 0]].map(([x, y]) => [x * k, y * k]) }[nome]; if (typeof a === 'string') return svg(s, s, a); const g = (giro * Math.PI) / 180; return svg(s, s, pol(a.map(([x, y]) => [m + x * Math.cos(g) - y * Math.sin(g), m + x * Math.sin(g) + y * Math.cos(g)]), `fill="${fill}"`)) }
export const esp = (nome) => { const p = (d, x = '') => `<path d="${d}" fill="none" stroke="${T}" stroke-width="1.8" stroke-linejoin="round" ${x}/>`, D = 'stroke-dasharray="4 3" stroke-width="1.1"'
  return { esfera: () => svg(100, 100, `<circle cx="50" cy="50" r="42" fill="#fff" stroke="${T}" stroke-width="1.8"/>` + p('M8 50A42 13 0 0 0 92 50') + p('M8 50A42 13 0 0 1 92 50', D), 25), cone: () => svg(90, 110, p('M8 88L45 6L82 88') + p('M8 88A37 12 0 0 0 82 88') + p('M8 88A37 12 0 0 1 82 88', D), 23), cilindro: () => svg(80, 110, `<ellipse cx="40" cy="16" rx="34" ry="11" fill="#fff" stroke="${T}" stroke-width="1.8"/>` + p('M6 16V92A34 11 0 0 0 74 92V16') + p('M6 92A34 11 0 0 1 74 92', D), 21), cubo: () => svg(100, 100, p('M4 30H66V94H4ZM4 30L30 6H92L66 30M92 6V70L66 94') + p('M30 6V70H92M30 70L4 94', D), 24), 'bloco retangular': () => svg(140, 86, p('M4 28H106V80H4ZM4 28L32 6H134L106 28M134 6V58L106 80') + p('M32 6V58H134M32 58L4 80', D), 33), pirâmide: () => solido('pirâmide', 4) }[nome]() }
/** Bloco com medidas nas arestas */
export const bloco = (a, b, c) => svg(236, 128, `<path d="M20 44H140V108H20ZM20 44L56 14H176L140 44M176 14V78L140 108" fill="none" stroke="${T}" stroke-width="1.8" stroke-linejoin="round"/>` + tx(80, 123, a, 'class="p"') + `<text x="162" y="103" class="p">${b}</text><text x="180" y="50" class="p">${c}</text>`, 65)
/** Planificações: prisma/pirâmide de base k, cilindro ou cone */
export const planif = (tipo, k = 4) => { const s = tipo === 'prisma' ? 26 : 34; let c = ''
  if (tipo === 'cilindro') return svg(150, 124, `<rect x="4" y="38" width="138" height="48" fill="#fff" stroke="${T}" stroke-width="1.6"/><circle cx="73" cy="18" r="17" fill="${F}" stroke="${T}" stroke-width="1.6"/><circle cx="73" cy="106" r="17" fill="${F}" stroke="${T}" stroke-width="1.6"/>`, 38)
  if (tipo === 'cone') return svg(130, 124, `<path d="M65 4L20 76A84 84 0 0 0 110 76Z" fill="#fff" stroke="${T}" stroke-width="1.6"/><circle cx="65" cy="105" r="16" fill="${F}" stroke="${T}" stroke-width="1.6"/>`, 34)
  const poli = (x1, y1, x2, y2, dir) => { const L = [[x1, y1], [x2, y2]]; let g = Math.atan2(y2 - y1, x2 - x1); for (let i = 0; i < k - 2; i++) { g += (dir * 2 * Math.PI) / k; const q = L.at(-1); L.push([q[0] + s * Math.cos(g), q[1] + s * Math.sin(g)]) } return L }
  if (tipo === 'prisma') { const h = k === 4 && 0 ? s : 44, y0 = 62; for (let i = 0; i < k; i++) c += `<rect x="${4 + i * s}" y="${y0}" width="${s}" height="${h}" fill="#fff" stroke="${T}" stroke-width="1.6"/>`; const m = Math.floor((k - 1) / 2), x = 4 + m * s, A = poli(x, y0, x + s, y0, -1), B = poli(x, y0 + h, x + s, y0 + h, 1); c += pol(A) + pol(B); const xs = [...A, ...B].map((p) => p[0]), mx = Math.min(0, ...xs) - 4, w = Math.max(k * s + 8, ...xs) - mx + 4; return svg(w, 168, `<g transform="translate(${-mx} 0)">${c}</g>`, w * 0.3) }
  const R = s / 2 / Math.sin(Math.PI / k), cx = 80, P = Array.from({ length: k }, (_, i) => { const g = (-90 + 180 / k + (360 * i) / k) * Math.PI / 180; return [cx + R * Math.cos(g), cx + R * Math.sin(g)] }); c = pol(P); P.forEach((p, i) => { const q = P[(i + 1) % k], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = Math.hypot(m[0] - cx, m[1] - cx), H = 40; c += pol([p, q, [m[0] + ((m[0] - cx) / d) * H, m[1] + ((m[1] - cx) / d) * H]], 'fill="#fff"') }); return svg(160, 160, c, 42) }
/** Desenho livre de pontos ligados, com rótulos [[x,y,texto]] */
export const des = (w, h, polis, rot = [], mm, extra = '') => svg(w, h, polis.map((p) => pol(p)).join('') + extra + rot.map(([x, y, t, k = '']) => tx(x, y, t, `class="p ${k}"`)).join(''), mm)
export const quadradinhos = (c, l) => svg(c * 16 + 2, l * 16 + 2, Array.from({ length: c + 1 }, (_, i) => `<path d="M${1 + i * 16} 1v${l * 16}" stroke="#bbb"/>`).join('') + Array.from({ length: l + 1 }, (_, i) => `<path d="M1 ${1 + i * 16}h${c * 16}" stroke="#bbb"/>`).join(''))
/** Mapa em malha com lugares {x,y,t}; letras nas colunas e números nas linhas */
export const mapa = (c, l, lug, u = 34, caminho) => { const w = u < 25 ? u : Math.max(u, 46), X = (x) => 24 + x * w, Y = (y) => 4 + (l - 1 - y) * u; let s = ''; for (let i = 0; i < c; i++) { s += tx(X(i) + w / 2, l * u + 19, 'ABCDEFGHIJ'[i], 'class="p b"'); for (let j = 0; j < l; j++) s += `<rect x="${X(i)}" y="${Y(j)}" width="${w}" height="${u}" fill="#fff" stroke="#999"/>` } for (let j = 0; j < l; j++) s += tx(12, Y(j) + u / 2 + 4, j + 1, 'class="p b"'); if (caminho) s += `<polyline points="${caminho.map(([x, y]) => `${X(x) + w / 2},${Y(y) + u / 2}`).join(' ')}" fill="none" stroke="${T}" stroke-width="2.6"/>`; for (const o of lug) s += tx(X(o.x) + w / 2, Y(o.y) + u / 2 + 4, o.t, 'class="mi b halo"'); return svg(26 + c * w, l * u + 24, s) }

/** Plano cartesiano com quatro quadrantes. retas: [a,b] de y=ax+b */
export const plano4 = ({ m = 6, polis = [], pontos = [], retas = [], curva, u = 17 }) => { const o = m * u + 14, X = (x) => o + x * u, Y = (y) => o - y * u; let s = ''; for (let i = -m; i <= m; i++) s += `<path d="M${X(i)} ${Y(m)}V${Y(-m)}M${X(-m)} ${Y(i)}H${X(m)}" stroke="#d0d0d0"/>`; s += ln(X(-m) - 6, Y(0), X(m) + 9, Y(0)) + ln(X(0), Y(-m) + 6, X(0), Y(m) - 9) + `<path d="M${X(m) + 13} ${Y(0)}l-7 -3.5v7zM${X(0)} ${Y(m) - 13}l-3.5 7h7z"/>`; for (let i = -m; i <= m; i++) if (i && (m < 7 || i % 2 === 0)) s += tx(X(i), Y(0) + 12, num(i), 'class="mi halo"') + `<text x="${X(0) - 5}" y="${Y(i) + 3.5}" text-anchor="end" class="mi halo">${num(i)}</text>`; for (const p of polis) s += pol(p.map(([x, y]) => [X(x), Y(y)]), `fill="${F}" fill-opacity=".7"`); for (const [a, b] of retas) { const P = []; for (let x = -m; x <= m; x += 0.05) if (Math.abs(a * x + b) <= m + 0.001) P.push([X(x), Y(a * x + b)]); s += ln(...P[0], ...P.at(-1), 'style="stroke-width:2.2"') } if (curva) { const P = []; for (let x = -m; x <= m; x += 0.1) { const y = curva(x); if (Math.abs(y) <= m) P.push(`${X(x)},${Y(y)}`) } s += `<polyline points="${P.join(' ')}" fill="none" stroke="${T}" stroke-width="2.2"/>` } for (const p of pontos) s += (p.s ? '' : `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.4"/>`) + `<text x="${X(p.x) + 5}" y="${Y(p.y) - 5}" class="b halo">${p.n ?? ''}</text>`; return svg(2 * o + 4, 2 * o, s, (2 * o) * 0.3) }

// ---------- estatística ----------
export const FIC = '(dados fictícios)'
export const TEMAS = [
  ['Fruta preferida', ['Banana', 'Maçã', 'Uva', 'Manga'], 'crianças', 'Fruta'], ['Animal preferido', ['Gato', 'Cachorro', 'Peixe', 'Pássaro'], 'crianças', 'Animal'], ['Brincadeira preferida', ['Pega-pega', 'Bola', 'Corda', 'Queimada'], 'crianças', 'Brincadeira'],
  ['Livros lidos por turma', ['Turma A', 'Turma B', 'Turma C', 'Turma D'], 'livros', 'Turma'], ['Material reciclado', ['Papel', 'Plástico', 'Metal', 'Vidro'], 'quilogramas', 'Material'], ['Árvores plantadas', ['Março', 'Abril', 'Maio', 'Junho'], 'árvores', 'Mês'],
]
const passo = (m) => [1, 2, 5, 10, 20, 50, 100, 200, 500].find((p) => m / p <= 8)
export const barras = (tit, c, v, eixoY, eixoX, o = {}) => { const m = Math.max(...v), p = passo(m); return colunas(c.map((x, i) => [x, v[i]]), { max: Math.ceil(m / p) * p, passo: p, titulo: tit, eixoY, eixoX, larg: Math.max(330, c.length * 72 + 60), ...o }) }
export const tema = (r, max, min = 1) => { const [t, c, u, x] = r.um(TEMAS), v = r.distintos(c.length, () => r.int(min, max)); return { t, c, u, x, v, tot: v.reduce((a, b) => a + b), mx: c[v.indexOf(Math.max(...v))], mn: c[v.indexOf(Math.min(...v))] } }
export const lerGrafico = (r, max, min, extra) => { const d = tema(r, max, min), [i, j] = r.varios([0, 1, 2, 3], 2).sort((a, b) => d.v[b] - d.v[a]); return [`Observe o gráfico ${FIC}.` + barras(d.t, d.c, d.v, d.u, d.x) + itens([`Qual coluna é a mais alta? E a mais baixa?`, `Quanto vale a coluna “${d.c[i]}”?`, `Quanto “${d.c[i]}” tem a mais que “${d.c[j]}”?`, ...(extra ? [`Qual é o total de ${d.u}?`] : [])]), resp([`${d.mx}; ${d.mn}`, num(d.v[i]), `${num(d.v[i])} − ${num(d.v[j])} = ${num(d.v[i] - d.v[j])}`, ...(extra ? [num(d.tot)] : [])]), 16] }
export const dupla = (r, max, min = 2) => { const [t, c, , x] = r.um(TEMAS.slice(0, 3)), k = r.varios(c, 3), v = k.map(() => [r.int(min, max), r.int(min, max)]), s = v.map((a) => a[0] + a[1]), m = Math.max(...s), i = r.int(0, 2); return [`A tabela mostra a pesquisa “${t}” em duas turmas ${FIC}.` + tabela([x, 'Turma A', 'Turma B'], k.map((y, j) => [y, ...v[j]])) + itens([`Quantas crianças da Turma B escolheram “${k[i]}”?`, `Quantas crianças, das duas turmas juntas, escolheram “${k[i]}”?`, 'Qual foi a escolha mais votada no total?']), resp([v[i][1], `${v[i][0]} + ${v[i][1]} = ${s[i]}`, `${eLista(k.filter((_, j) => s[j] === m))} (${m})`]), 14] }
export const pictograma = (r, k, max) => { const d = r.um(TEMAS), v = d[1].map(() => r.int(1, max)); return [`No gráfico, cada estrela vale ${k} ${d[2]} ${FIC}.` + `<p><b>${d[0]}</b></p>` + tabela([d[3], d[2]], d[1].map((c, i) => [c, fila(Array(v[i]).fill('estrela'), 20)])) + itens([`Quanto vale cada linha?`, `Qual é o total?`]), resp([d[1].map((c, i) => `${c} ${v[i] * k}`).join(', '), num(v.reduce((a, b) => a + b) * k)]), 12] }
export const contarDados = (r, k, grafico) => { const d = r.um(TEMAS.slice(0, 3)), c = d[1], v = c.map(() => r.int(1, k)), l = r.mistura(c.flatMap((x, i) => Array(v[i]).fill(x))); return [`Estas foram as respostas de uma pesquisa: ${l.join(', ')}. Complete a tabela${grafico ? ' e pinte as colunas do gráfico' : ''}.` + tabela([d[3], 'Marcas (|||)', 'Total'], c.map((x) => [x, '', ''])) + (grafico ? barras(d[0], c, c.map(() => k), 'quantidade', '', { max: k, passo: 1, vazio: true }) : ''), c.map((x, i) => `${x}: ${v[i]}`).join('; ') + `. Total: ${l.length}.`, 0] }
/** Gráfico de setores com % */
export const setores = (l, R = 58, rotulos = true) => { const o = R + 6; let g = -90, s = ''; l.forEach(([t, p], i) => { const a = (p * 360) / 100, q = (z, k = R) => [o + k * Math.cos((z * Math.PI) / 180), o + k * Math.sin((z * Math.PI) / 180)]; s += `<path d="M${o} ${o}L${q(g)}A${R} ${R} 0 ${a > 180 ? 1 : 0} 1 ${q(g + a)}Z" fill="${['#fff', '#d9d9d9', '#a6a6a6', '#7d7d7d', '#ececec'][i % 5]}" stroke="${T}" stroke-width="1.4"/>`; if (rotulos) { const [x, y] = q(g + a / 2, R * 0.66); s += tx(x, y + 4, p + '%', 'class="p b halo"') } s += `<rect x="${o * 2 + 12}" y="${14 + i * 20}" width="12" height="12" fill="${['#fff', '#d9d9d9', '#a6a6a6', '#7d7d7d', '#ececec'][i % 5]}" stroke="${T}"/><text x="${o * 2 + 30}" y="${24 + i * 20}" class="p">${t}</text>`; g += a }); return svg(o * 2 + 160, o * 2, s) }
export { regular }
/** Junta os modelos de um ano: { '01': [modelos], '02': { n, t } } */
export const doAno = (ano, n, o) => Object.fromEntries(Object.entries(o).map(([k, t]) => [`EF0${ano}MA${k}`, Array.isArray(t) ? { n, t } : t]))

// "1 dezenas" vira "1 dezena"
const SING = { unidades: 'unidade', dezenas: 'dezena', centenas: 'centena', reais: 'real', casas: 'casa', quadradinhos: 'quadradinho', quadrados: 'quadrado', centavos: 'centavo', horas: 'hora', dias: 'dia', barras: 'barra', cubinhos: 'cubinho', caixas: 'caixa', grupos: 'grupo', cartas: 'carta', pontos: 'ponto', bolas: 'bola', bolinhas: 'bolinha', peixes: 'peixe', copos: 'copo', ovos: 'ovo', colheres: 'colher', pães: 'pão', livros: 'livro', palitos: 'palito', triângulos: 'triângulo', estrelas: 'estrela', números: 'número', objetos: 'objeto', crianças: 'criança', pessoas: 'pessoa', estudantes: 'estudante', meses: 'mês', semanas: 'semana', décimos: 'décimo', partes: 'parte', fatias: 'fatia', possibilidades: 'possibilidade', maneiras: 'maneira', litros: 'litro', metros: 'metro', quilogramas: 'quilograma', páginas: 'página', cadeiras: 'cadeira' }
const RX = new RegExp('(?<![\\d.,/])1 (' + Object.keys(SING).join('|') + ')(?![a-zà-ú])', 'g')
export const singular = (s) => s.replace(RX, (_, p) => '1 ' + SING[p])

// ---------- anos finais ----------
/** ax + b com sinais e coeficientes arrumados */
export const lin = (a, b = 0, v = 'x') => { const t = []; if (a) t.push((a < 0 ? '−' : '') + (Math.abs(a) === 1 ? '' : num(Math.abs(a))) + v); if (b || !t.length) t.push(t.length ? `${b < 0 ? '−' : '+'} ${num(Math.abs(b))}` : num(b)); return t.join(' ') }
/** ax² + bx + c */
export const quad = (a, b, c) => { const s = (k, t) => ` ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 && t ? '' : num(Math.abs(k))}${t}`; return (a === 1 ? '' : a === -1 ? '−' : num(a)) + 'x²' + (b ? s(b, 'x') : '') + (c ? s(c, '') : '') }
/** número entre parênteses se for negativo */
export const par = (x) => (x < 0 ? `(${num(x)})` : num(x))
export const pt = (x, y) => `(${num(x)}, ${num(y)})`
export const pw = (b, e) => `${b}<sup>${typeof e === 'number' ? num(e) : e}</sup>`
export const rz = (x, k = '') => `${k ? `<sup>${k}</sup>` : ''}√<span style="border-top:.28mm solid #1c1c1c;padding:0 .6mm">${x}</span>`
/** Paralelas r e s cortadas por t. rot: { 1..8: texto }. 1 e 5 em cima à esquerda, seguindo o sentido horário */
export const paralelas = (g, rot) => { const k = 1 / Math.tan((g * Math.PI) / 180), y1 = 46, y2 = 116, X = (y) => 130 - (y - 81) * k; let s = ln(12, y1, 248, y1) + ln(12, y2, 248, y2) + ln(X(12), 12, X(150), 150) + tx(254, y1 + 4, 'r', 'class="it"') + tx(254, y2 + 4, 's', 'class="it"') + tx(X(12) + 9, 16, 't', 'class="it"'); const off = (i, y) => { const m = [(180 + g) / 2, g / 2, (g - 180) / 2 , 180 + g / 2][i] * Math.PI / 180, d = [1, 3].includes(i) ? 15 + 420 / g : 15 + 420 / (180 - g); return [X(y) + d * Math.cos(m), y - d * Math.sin(m) + 4] }; for (const [i, t] of Object.entries(rot)) { const q = +i - 1; const i4 = q % 4, yy = q < 4 ? y1 : y2; if (String(t).length > 1) { const dir = i4 === 1 || i4 === 2, yb = i4 < 2 ? yy - 7 : yy + 16, xs = [X(yb), X(yb - 9)]; s += `<text x="${dir ? Math.max(...xs) + 5 : Math.min(...xs) - 5}" y="${yb}" text-anchor="${dir ? 'start' : 'end'}" class="p b">${t}</text>` } else { const [x, y] = off(i4, yy); s += tx(x, y, t, 'class="p b halo"') } } return svg(262, 160, s, 72) }
/** Triângulo pelos três vértices, com rótulos nos vértices (dentro) e nos lados */
export const trig = (P, vert = [], lados = [], mm, extra = '') => { const c = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 18, w = Math.max(...xs) - x0 + 30, h = Math.max(...ys) - y0 + 20; let s = pol(P, 'fill="#fff"'); vert.forEach((t, i) => { if (t !== undefined) { const d = Math.hypot(c[0] - P[i][0], c[1] - P[i][1]), k = (String(t).length > 1 ? 31 : 24) / d; s += tx(P[i][0] + (c[0] - P[i][0]) * k, P[i][1] + (c[1] - P[i][1]) * k + 4, t, 'class="p"') } }); lados.forEach((t, i) => { const a = P[i], b = P[(i + 1) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = [b[1] - a[1], a[0] - b[0]], L = Math.hypot(...n), z = (m[0] - c[0]) * n[0] + (m[1] - c[1]) * n[1] > 0 ? 1 : -1; if (t) s += tx(m[0] + (z * n[0] * 15) / L, m[1] + (z * n[1] * 13) / L + 4, t, 'class="p"') }); return svg(w, h, `<g transform="translate(${-x0} ${-y0})">${s}${extra}</g>`, mm ?? w * 0.3) }
/** Triângulo retângulo com catetos na horizontal (a) e na vertical (b) */
export const trirr = (la, lb, lh, a = 110, b = 74) => trig([[0, b], [a, b], [0, 0]], [], [la, lh, lb], undefined, `<path d="M0 ${b - 11}h11v11" fill="none" stroke="#1c1c1c" stroke-width="1.2"/>`)
/** Paralelogramo, trapézio, losango ou triângulo com altura e medidas */
export const altura = (tipo, b, h, B, l) => { const F = { triângulo: [[10, 80], [130, 80], [50, 14]], paralelogramo: [[10, 80], [110, 80], [140, 20], [40, 20]], trapézio: [[10, 80], [140, 80], [104, 20], [44, 20]] }[tipo], x = { triângulo: 50, paralelogramo: 40, trapézio: 44 }[tipo], y = F.at(-1)[1]; return svg(156, 100, pol(F, 'fill="#fff"') + `<path d="M${x} ${y}V80" stroke="#1c1c1c" stroke-dasharray="4 3"/><path d="M${x} 72h8v8" fill="none" stroke="#1c1c1c"/>` + tx(75, 95, tipo === 'trapézio' ? B : b, 'class="p"') + `<text x="${x + 11}" y="56" class="p">${h}</text>` + (tipo === 'trapézio' ? tx(74, 14, b, 'class="p"') : ''), 46) }
export const circ = (rot, r = 44, diam = false) => svg(r * 2 + 12, r * 2 + 12, `<circle cx="${r + 6}" cy="${r + 6}" r="${r}" fill="#fff" stroke="#1c1c1c" stroke-width="1.8"/>` + ln(diam ? 6 : r + 6, r + 6, 2 * r + 6, r + 6) + `<circle cx="${r + 6}" cy="${r + 6}" r="2.5"/>` + tx(diam ? r + 6 : r * 1.5 + 6, r, rot, 'class="p"'))
/** Fluxograma em blocos verticais só com texto */
export const passos = (l) => `<ul class="vf">${l.map((x) => `<li>(&nbsp;&nbsp;&nbsp;&nbsp;) ${x}</li>`).join('')}</ul>`
export const embaralha = (r, q, l) => { const o = r.mistura(l.map((_, i) => i)); return [q + passos(o.map((i) => l[i])), `De cima para baixo: ${o.map((i) => i + 1).join(', ')}`, 0] }
export const media = (l) => l.reduce((a, b) => a + b, 0) / l.length
export const mediana = (l) => { const s = [...l].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2 }
export const moda = (l) => { const c = {}; l.forEach((x) => (c[x] = (c[x] ?? 0) + 1)); const m = Math.max(...Object.values(c)); return m === 1 ? [] : Object.keys(c).filter((k) => c[k] === m).map(Number).sort((a, b) => a - b) }
