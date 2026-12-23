import bncc from './data/bncc.json'
import listas from './data/listas.json'

export const HOME = import.meta.env.VITE_HOME_URL ?? 'https://smartmatica.com'
export const ORDEM = ['Números', 'Álgebra', 'Geometria', 'Grandezas e medidas', 'Probabilidade e estatística']

export const habilidades = bncc.map((h) => ({ ...h, listas: listas[h.codigo] ?? [], rota: `/${h.ano}-ano/${h.codigo}` }))

export const anos = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((ano) => {
  const hs = habilidades.filter((h) => h.ano === ano)
  return {
    ano,
    rota: `/${ano}-ano`,
    habilidades: hs,
    comListas: hs.filter((h) => h.listas.length).length,
    unidades: ORDEM.map((u) => ({ nome: u, habilidades: hs.filter((h) => h.unidade === u) })).filter((u) => u.habilidades.length),
  }
})

export const porCodigo = (c) => habilidades.find((h) => h.codigo === c?.toUpperCase())
export const pdf = (codigo, lista, gabarito) => `${import.meta.env.BASE_URL}pdfs/${codigo}/${codigo}-lista-${lista}${gabarito ? '-gabarito' : ''}.pdf`

const limpo = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const indice = habilidades.map((h) => [limpo([h.codigo, h.titulo, h.texto, ...h.objetos].join(' ')), h])
export const buscar = (q) => {
  const ps = limpo(q).split(/\s+/).filter(Boolean)
  if (!ps.length) return []
  const achados = indice.filter(([t]) => ps.every((p) => t.includes(p))).map(([, h]) => h)
  // primeiro o que bate no código ou no título, depois o que já tem listas
  const peso = (h) => (ps.every((p) => limpo(h.codigo + ' ' + h.titulo).includes(p)) ? 0 : 2) + (h.listas.length ? 0 : 1)
  return achados.sort((a, b) => peso(a) - peso(b))
}
