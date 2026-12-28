// Gera mapa-fundamental.csv: cada questão antiga do ENEM, o primeiro ano em que dá para resolvê-la e as habilidades.
//   node scripts/enem/mapa.mjs
import { writeFileSync } from 'node:fs'
import antigas from './antigas.mjs'
import dificuldade from './dificuldade.mjs'
import mapa from './fundamental.mjs'

const linhas = Object.keys(antigas).sort().map((id) => {
  const cods = Object.keys(mapa).filter((k) => mapa[k].includes(id)).sort()
  const anos = [...new Set(cods.map((k) => k[3]))]
  return [id.slice(0, 4), id.slice(5), antigas[id][0], ['fácil', 'média', 'difícil'][dificuldade[id] - 1], anos[0] ? `${anos[0]}º ano` : 'só no Ensino Médio', anos.map((a) => a + 'º').join(', '), cods.join(', ')]
})
const csv = [['Prova', 'Questão', 'Gabarito', 'Dificuldade', 'A partir do', 'Aparece nos anos', 'Habilidades'], ...linhas].map((l) => l.join(';')).join('\r\n')
writeFileSync(new URL('./mapa-fundamental.csv', import.meta.url), '\ufeff' + csv + '\r\n')
console.log(linhas.length, 'questões;', Object.entries(linhas.reduce((s, l) => ({ ...s, [l[4]]: (s[l[4]] ?? 0) + 1 }), {})).map((x) => x.join(': ')).join('; '))
