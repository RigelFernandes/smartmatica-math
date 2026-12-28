// Depois do build: cria um index.html por rota (com título e descrição próprios),
// o 404.html e o sitemap. Assim links diretos funcionam no GitHub Pages.
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const SITE = 'https://math.smartmatica.com'
const dist = new URL('../dist/', import.meta.url)
const base = await readFile(new URL('index.html', dist), 'utf8')
const bncc = JSON.parse(await readFile(new URL('../src/data/bncc.json', import.meta.url)))
const medio = JSON.parse(await readFile(new URL('../src/data/bncc-medio.json', import.meta.url)))
const e = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const rotas = [
  { r: 'ensino-fundamental', t: 'Ensino Fundamental: método e oportunidades', d: 'Conheça o método SmartMatICA e as provas para tentar no Ensino Fundamental: olimpíadas de matemática, Colégio Pedro II e Colégio Militar.' },
  { r: 'ensino-medio', t: 'Ensino Médio: método e oportunidades', d: 'Conheça o método SmartMatICA e as provas para tentar no Ensino Médio: PISM, ENEM, UERJ, ITA, IME, AFA, EsPCEx, Escola Naval e olimpíadas.' },
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((a) => ({ r: `${a}-ano`, t: `Matemática do ${a}º ano`, d: `Assuntos de matemática do ${a}º ano do Ensino Fundamental, de acordo com a BNCC.` })),
  ...bncc.map((h) => ({ r: `${h.ano}-ano/${h.codigo}`, t: `${h.titulo} (${h.codigo})`, d: h.texto })),
  ...[1, 2, 3].flatMap((a) => [
    { r: `${a}-ano-medio`, t: `Matemática do ${a}º ano do Ensino Médio`, d: `Assuntos de matemática do ${a}º ano do Ensino Médio, de acordo com a BNCC.` },
    // cada ano tem os seus PDFs, por isso cada página é o seu próprio endereço principal
    ...medio.map((h) => ({ r: `${a}-ano-medio/${h.codigo}`, t: `${h.titulo} (${h.codigo}), ${a}º ano do Ensino Médio`, d: h.texto })),
  ]),
]
for (const { r, t, d, principal = r } of rotas) {
  const html = base
    .replace(/<title>.*?<\/title>/, () => `<title>${e(t)} | SmartMatICA</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + e(d))
    .replace('</head>', () => `<link rel="canonical" href="${SITE}/${principal}/" /></head>`)
  await mkdir(new URL(`${r}/`, dist), { recursive: true })
  await writeFile(new URL(`${r}/index.html`, dist), html)
}
await writeFile(new URL('404.html', dist), base)
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...rotas.filter((x) => !x.principal || x.principal === x.r).map((x) => x.r + '/')].map((r) => `<url><loc>${SITE}/${r}</loc></url>`).join('\n')}\n</urlset>\n`)
console.log(`${rotas.length} rotas, 404.html e sitemap.xml criados`)
