import bncc from './data/bncc.json'
import medio from './data/bncc-medio.json'
import listas from './data/listas.json'
import pism from './data/pism.json'
import enem from './data/enem.json'

export const HOME = import.meta.env.VITE_HOME_URL ?? 'https://smartmatica.com'
export const ORDEM = ['Números', 'Álgebra', 'Geometria', 'Grandezas e medidas', 'Probabilidade e estatística']

const fundamental = bncc.map((h) => ({ ...h, serie: `${h.ano}-ano` }))
// o Ensino Médio repete as mesmas habilidades nos três anos, mas cada ano tem os seus PDFs
const doMedio = [1, 2, 3].flatMap((ano) => medio.map((h) => ({ ...h, ano, objetos: [], serie: `${ano}-ano-medio` })))

// chave dos PDFs: "EF06MA16" no Fundamental e "1-ano-medio/EM13MAT302" no Médio
const chave = (h) => (h.codigo.startsWith('EM') ? `${h.serie}/${h.codigo}` : h.codigo)
export const habilidades = [...fundamental, ...doMedio].map((h) => ({ ...h, chave: chave(h), listas: listas[chave(h)] ?? [], pism: pism[chave(h)] ?? null, enem: enem[chave(h)] ?? null, rota: `/${h.serie}/${h.codigo}` }))

const criarAno = (ano, id, nome, unidades) => {
  const hs = habilidades.filter((h) => h.serie === id)
  return {
    id,
    ano,
    nome,
    rota: `/${id}`,
    habilidades: hs,
    comListas: hs.filter((h) => h.listas.length).length,
    comEnem: hs.filter((h) => h.enem).length,
    unidades: unidades.map((u) => ({ nome: u, habilidades: hs.filter((h) => h.unidade === u) })).filter((u) => u.habilidades.length),
  }
}

const COMPETENCIAS = [...new Set(medio.map((h) => h.unidade))]
export const etapas = [
  { id: 'ensino-fundamental', rota: '/ensino-fundamental', nome: 'Ensino Fundamental', anos: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((a) => criarAno(a, `${a}-ano`, `${a}º ano`, ORDEM)) },
  { id: 'ensino-medio', rota: '/ensino-medio', nome: 'Ensino Médio', anos: [1, 2, 3].map((a) => criarAno(a, `${a}-ano-medio`, `${a}º ano do Ensino Médio`, COMPETENCIAS)) },
]
export const anos = etapas.flatMap((e) => e.anos)

export const porCodigo = (c) => habilidades.find((h) => h.codigo === c?.toUpperCase())
export const porRota = (serie, codigo) => habilidades.find((h) => h.serie === serie && h.codigo === codigo?.toUpperCase())
const arquivo = (h, nome, gabarito) => `${import.meta.env.BASE_URL}pdfs/${h.chave}/${h.codigo}-${nome}${gabarito ? '-gabarito' : ''}.pdf`
export const pdf = (h, lista, gabarito) => arquivo(h, `lista-${lista}`, gabarito)
/** prova: 'pism' ou 'enem' */
export const pdfProva = (h, prova, gabarito) => arquivo(h, prova, gabarito)

const limpo = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
// na busca, cada habilidade do Ensino Médio aparece uma vez só (e abre no 1º ano)
const indice = habilidades.filter((h) => porCodigo(h.codigo) === h).map((h) => [limpo([h.codigo, h.titulo, h.texto, ...h.objetos].join(' ')), h])
export const buscar = (q) => {
  const ps = limpo(q).split(/\s+/).filter(Boolean)
  if (!ps.length) return []
  const achados = indice.filter(([t]) => ps.every((p) => t.includes(p))).map(([, h]) => h)
  // primeiro o que bate no código ou no título, depois o que já tem listas
  const peso = (h) => (ps.every((p) => limpo(h.codigo + ' ' + h.titulo).includes(p)) ? 0 : 2) + (h.listas.length ? 0 : 1)
  return achados.sort((a, b) => peso(a) - peso(b))
}
