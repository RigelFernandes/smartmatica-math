// 1º ano (EF01MA01 a EF01MA22)
import { num, reais, eLista, itens, resp, lac, tabela, NOMES, reta, lado, malha } from './base.mjs'
import { nv, serie, VF, escolha, pessoal, ordenar, sequencia, probSoma, TIPOS, colecao, fila, dourado, dinheiro, somaD, relogio, digital, MESES, SEMANA, diaSem, calendario, forma, esp, mapa, barras, tema, lerGrafico, contarDados, quadradinhos, doAno } from './comum.mjs'

const NF = { bola: 'bolas', estrela: 'estrelas', quadrado: 'quadrados', triangulo: 'triângulos', peixe: 'peixes' }
const q2 = (r, max, min = 3) => r.distintos(2, () => r.int(min, max))
const OBJ = [['bola de futebol', 'esfera'], ['dado', 'cubo'], ['lata de milho', 'cilindro'], ['casquinha de sorvete', 'cone'], ['caixa de sapato', 'bloco retangular'], ['laranja', 'esfera'], ['chapéu de festa', 'cone'], ['copo reto', 'cilindro'], ['tijolo', 'bloco retangular'], ['caixa de leite', 'bloco retangular'], ['bola de gude', 'esfera'], ['rolo de papel', 'cilindro']]
const PLANAS = ['círculo', 'quadrado', 'retângulo', 'triângulo']
const cena = (r) => { const l = r.varios(['gato', 'bola', 'flor', 'livro', 'copo', 'pião', 'boné'], 5); return { l, f: tabela(['', '', '', '', ''], [l]).replace(/<thead>.*?<\/thead>/, '') } }

export default doAno(1, 5, {
  '01': [
    (r) => escolha(r, 'O número indica quantidade, ordem ou código? Escreva.', 4, [['5 maçãs na cesta ', 'quantidade'], ['2º lugar na corrida ', 'ordem'], ['número do telefone ', 'código'], ['30 crianças na sala ', 'quantidade'], ['placa do carro ', 'código'], ['3º andar do prédio ', 'ordem'], ['número da casa ', 'código'], ['1ª pessoa da fila ', 'ordem'], ['12 ovos na caixa ', 'quantidade'], ['número da camisa do jogador ', 'código']].map(([a, b]) => [a + lac(50), b])),
    (r, n) => { const k = nv(n, 5, 7, 9), l = r.varios(NOMES, k), i = r.int(1, k - 1), j = r.int(0, k - 1); return [`Veja a fila, da primeira para a última pessoa: ${l.join(', ')}.` + itens(['Quem é a 1ª pessoa da fila?', `Em que lugar está ${l[i]}?`, 'Quantas pessoas há na fila?', `Quem está no ${j + 1}º lugar?`]), resp([l[0], `${i + 1}º lugar`, k, l[j]]), 10] },
    (r, n) => { const t = r.um(TIPOS), k = r.int(nv(n, 4, 8, 12), nv(n, 9, 15, 20)); return [`Conte e escreva quantos são.` + colecao(k, t) + `<p>São ${lac(16)}.</p>`, `${k} ${NF[t]}`, 0] },
    (r) => pessoal(r, [['Escreva três números que você vê na sua casa. Diga para que serve cada um.', 'Resposta pessoal. Exemplos: relógio, número da casa, controle da TV, preço em embalagens.'], ['Desenhe quantas pessoas moram com você. Escreva o número.'], ['Desenhe 3 lugares onde encontramos números na rua.', 'Resposta pessoal. Exemplos: placas, ônibus, casas.']], 45),
    (r, n) => { const k = nv(n, 6, 8, 10), t = r.um(TIPOS), i = r.distintos(2, () => r.int(1, k)); return [`Pinte a ${i[0]}ª figura de azul e a ${i[1]}ª figura de vermelho. Comece a contar pela esquerda.` + fila(Array(k).fill(t)), `Azul: a ${i[0]}ª figura; vermelho: a ${i[1]}ª figura.`, 4] },
  ],
  '02': [
    (r, n) => { const k = r.int(nv(n, 6, 12, 21), nv(n, 12, 20, 34)), t = r.um(TIPOS); return ['Faça grupos de 10 com um lápis. Quantos grupos de 10? Quantos sobraram? Quantos são no total?' + colecao(k, t, 9), `${Math.floor(k / 10)} ${Math.floor(k / 10) === 1 ? 'grupo' : 'grupos'} de 10, sobram ${k % 10}. Total: ${k}.`, 10] },
    (r, n) => { const k = r.int(nv(n, 3, 5, 8), nv(n, 5, 8, 12)); return [`Conte de 2 em 2. Quantos sapatos são?` + colecao(k * 2, 'quadrado', 2 * Math.min(k, 6)) + '<p>(Cada quadrado é um sapato.)</p>', `${k} pares, ${k * 2} sapatos`, 10] },
    (r, n) => { const p = nv(n, 2, 5, 10), m = r.int(4, 7), s = sequencia(r, p, p, m + 2); return [`Conte de ${p} em ${p} e complete: ${s.t}`, s.a, 6] },
    (r, n) => { const [a, b] = q2(r, nv(n, 6, 9, 12), 3); return [`Ligue cada bola a uma estrela. Sobrou alguma figura? Quantas?` + colecao(a, 'bola', 12) + '<br>' + colecao(b, 'estrela', 12), `${Math.abs(a - b) === 1 ? 'Sobrou' : 'Sobraram'} ${Math.abs(a - b)} ${Math.abs(a - b) === 1 ? (a > b ? 'bola' : 'estrela') : a > b ? 'bolas' : 'estrelas'}`, 6] },
    (r, n) => { const k = r.int(nv(n, 8, 15, 25), nv(n, 14, 24, 40)); return ['Olhe rápido e escreva quantas figuras você acha que há. Depois conte todas.' + colecao(k, r.um(TIPOS), 10) + `<p>Acho que são ${lac(14)}. Contei ${lac(14)}.</p>`, `Contagem: ${k}`, 0] },
  ],
  '03': [
    (r, n) => { const m = nv(n, 9, 14, 20), [a, b] = q2(r, m, 3), [s, t] = r.varios(TIPOS, 2); return ['Que grupo tem mais? Marque com um X.' + lado([{ f: colecao(a, s, 7, 20), n: 'grupo 1 (&nbsp;&nbsp;)' }, { f: colecao(b, t, 7, 20), n: 'grupo 2 (&nbsp;&nbsp;)' }]), `Grupo ${a > b ? 1 : 2} (${a} e ${b})`, 0] },
    (r, n) => { const a = r.int(4, nv(n, 8, 12, 18)), k = r.int(-2, 2), b = a + k; return ['Compare e complete com: tem mais, tem menos ou tem a mesma quantidade.' + lado([{ f: colecao(a, 'peixe', 6, 22), n: 'peixes' }, { f: colecao(b, 'bola', 6, 22), n: 'bolas' }]) + `<p>O grupo de peixes ${lac(80)}</p>`, k === 0 ? `tem a mesma quantidade (${a})` : `tem ${k < 0 ? 'mais' : 'menos'} (${a} peixes e ${b} bolas)`, 0] },
    (r, n) => { const a = r.int(3, nv(n, 7, 10, 14)); return [`Desenhe um grupo de bolinhas com a mesma quantidade de estrelas.` + colecao(a, 'estrela', 14), `${a} bolinhas`, 28] },
    (r, n) => { const c = r.int(4, nv(n, 8, 12, 16)), k = r.int(1, 4), s = r.sim(); return [`Há ${c} crianças e ${s ? c + k : c - k} cadeiras. Há cadeira para todas as crianças? Desenhe para descobrir.`, s ? `Sim, e ${k === 1 ? 'sobra 1' : `sobram ${k}`}` : `Não, ${k === 1 ? 'falta 1' : `faltam ${k}`}`, 32] },
    (r, n) => { const a = r.int(3, nv(n, 7, 10, 14)), k = r.int(1, 4); return [`Desenhe um grupo com ${k} ${k > 1 ? 'triângulos' : 'triângulo'} a mais do que a quantidade abaixo.` + colecao(a, 'triangulo', 12), `${a + k} triângulos`, 28] },
  ],
  '04': [
    (r, n) => { const k = r.int(nv(n, 11, 25, 45), nv(n, 24, 44, 80)); return ['Conte as figuras. Dica: cada linha completa tem 10.' + colecao(k, r.um(TIPOS), 10, 20) + `<p>Total: ${lac(16)}</p>`, k, 0] },
    (r, n) => { const k = r.int(nv(n, 11, 25, 50), nv(n, 25, 50, 99)); return ['Cada barra vale 10 e cada cubinho vale 1. Que número é este?' + dourado(k), `${Math.floor(k / 10)} dezenas e ${k % 10} unidades: ${k}`, 8] },
    (r, n) => { const a = r.int(1, nv(n, 20, 60, 90)), s = sequencia(r, a, 1, 9, 4); return [`Complete a contagem: ${s.t}`, s.a, 6] },
    (r, n) => { const m = r.distintos(4, () => r.int(1, nv(n, 30, 60, 100))); return ['Que número vem logo antes? E logo depois?' + tabela(['Antes', 'Número', 'Depois'], m.map((x) => ['', x, ''])), m.map((x) => `${x - 1}, ${x}, ${x + 1}`).join('; '), 0] },
    (r, n) => { const d = r.int(1, nv(n, 3, 6, 9)), u = r.int(1, 9); return [`Em um jogo, cada saquinho tem 10 fichas. ${r.um(NOMES)} tem ${d} ${d > 1 ? 'saquinhos' : 'saquinho'} e ${u} ${u > 1 ? 'fichas soltas' : 'ficha solta'}. Quantas fichas são?`, d * 10 + u, 24] },
  ],
  '05': [
    (r, n) => serie(r, 'Circule o número maior de cada par.', 4, () => { const [a, b] = q2(r, nv(n, 20, 60, 99), 1); return [`${a} &nbsp; ou &nbsp; ${b}`, Math.max(a, b)] }, 4, 4),
    (r, n) => ordenar(r, r.distintos(nv(n, 3, 4, 5), () => r.int(1, nv(n, 20, 60, 99)))),
    (r, n) => { const b = nv(n, 0, r.int(1, 4) * 10, r.int(5, 8) * 10), p = r.varios([1, 2, 3, 4, 6, 7, 8, 9], 3).sort((x, y) => x - y); return ['Escreva os números que faltam na reta: A, B e C.' + reta(10, { 0: b, 5: b + 5, 10: b + 10 }, p.map((v, i) => ({ v, t: 'ABC'[i] }))), p.map((v, i) => `${'ABC'[i]} = ${b + v}`).join('; '), 8] },
    (r, n) => { const [a, b] = q2(r, nv(n, 20, 50, 99), 5), [p, q] = r.varios(NOMES, 2); return [`${p} fez ${a} pontos e ${q} fez ${b} pontos. Quem fez mais pontos?`, a > b ? p : q, 16] },
    (r, n) => { const a = r.int(5, nv(n, 15, 50, 85)); return [`Escreva três números maiores que ${a} e menores que ${a + nv(n, 10, 8, 5)}.`, `Três destes: ${Array.from({ length: nv(n, 9, 7, 4) }, (_, i) => a + i + 1).join(', ')}`, 14] },
  ],
  '06': [
    (r, n) => serie(r, 'Calcule.', 6, () => { const m = nv(n, 5, 8, 10), a = r.int(1, m), b = r.int(1, n < 2 ? m : 9); return [`${a} + ${b} = ${lac(12)}`, a + b] }, 3),
    (r, n) => { const s = r.int(nv(n, 5, 8, 10), nv(n, 7, 10, 15)); return [`Escreva três somas diferentes com resultado ${s}.`, `Exemplos: ${[1, 2, 3].map((k) => `${s - k} + ${k}`).join(', ')}`, 24] },
    (r, n) => { const a = r.int(2, nv(n, 5, 8, 10)), b = r.int(1, nv(n, 4, 6, 9)); return ['Quantas figuras são ao todo? Escreva a conta.' + lado([colecao(a, 'bola', 5, 22), colecao(b, 'bola', 5, 22)]), `${a} + ${b} = ${a + b}`, 12] },
    (r, n) => serie(r, 'Que número falta para completar 10?', 4, () => { const a = r.int(1, 9); return [`${a} + ${lac(10)} = 10`, 10 - a] }, 2),
    (r, n) => serie(r, 'Calcule os dobros.', 4, () => { const a = r.int(1, nv(n, 5, 8, 10)); return [`${a} + ${a} = ${lac(12)}`, 2 * a] }, 4),
    (r, n) => { const a = r.int(2, nv(n, 5, 7, 9)), b = r.int(2, nv(n, 4, 6, 9)); return [`${r.um(NOMES)} jogou dois dados especiais e tirou ${a} e ${b}. Quantos pontos fez?`, `${a} + ${b} = ${a + b} pontos`, 18] },
  ],
  '07': [
    (r, n) => serie(r, 'Complete como no exemplo: 23 = 20 + 3.', 4, () => { const x = r.int(1, nv(n, 3, 6, 9)) * 10 + r.int(1, 9); return [`${x} = ${lac(12)} + ${lac(12)}`, `${Math.floor(x / 10) * 10} + ${x % 10}`] }, 2),
    (r, n) => serie(r, 'Que número é formado?', 4, () => { const d = r.int(1, nv(n, 3, 6, 9)) * 10, u = r.int(1, 9); return [`${d} + ${u} = ${lac(14)}`, d + u] }, 4),
    (r, n) => { const x = r.int(nv(n, 11, 25, 40), nv(n, 25, 50, 99)); return ['Quantas dezenas e quantas unidades há? Que número é?' + dourado(x), `${Math.floor(x / 10)} dezenas, ${x % 10} unidades; número ${x}`, 8] },
    (r, n) => { const x = r.int(nv(n, 10, 20, 40), nv(n, 19, 40, 80)); return [`Mostre duas maneiras diferentes de formar o número ${x} usando somas.`, `Exemplos: ${x - 5} + 5; ${x - 1} + 1`, 24] },
    (r, n) => { const x = r.int(1, nv(n, 3, 5, 9)) * 10 + r.int(1, 9); return [`Desenhe barras (10) e cubinhos (1) para formar o número ${x}.`, `${Math.floor(x / 10)} barras e ${x % 10} cubinhos. ${dourado(x)}`, 34] },
  ],
  '08': [
    (r, n) => probSoma(r, 2, nv(n, 10, 20, 60), 34, 4), (r, n) => probSoma(r, 2, nv(n, 12, 25, 80), 34, 4),
    (r, n) => { const a = r.int(5, nv(n, 9, 14, 18)), b = r.int(1, 4); return [`Havia ${a} peixes no aquário. ${b} ${b > 1 ? 'foram' : 'foi'} para outro aquário. Risque e descubra quantos ficaram.` + colecao(a, 'peixe', 9, 26), `${a} − ${b} = ${a - b}`, 10] },
    (r, n) => { const a = r.int(2, nv(n, 6, 9, 12)), b = r.int(2, nv(n, 4, 8, 12)); return [`Junte os dois grupos. Quantas estrelas são?` + lado([colecao(a, 'estrela', 6, 22), colecao(b, 'estrela', 6, 22)]), `${a} + ${b} = ${a + b}`, 12] },
    (r, n) => { const a = r.int(6, nv(n, 10, 20, 40)), b = r.int(1, 5); return [`Invente uma história para a conta ${a} − ${b}. Desenhe e responda.`, `Resposta pessoal. ${a} − ${b} = ${a - b}`, 44] },
  ],
  '09': [
    (r) => { const p = r.um(PLANAS), l = r.mistura([p, p, ...r.varios(PLANAS.filter((x) => x !== p), 3)]); return [`Pinte todas as figuras que são ${p}s.` + lado(l.map((x, i) => forma(x, r.int(0, 3) * 15, r.um([50, 64, 78]), '#fff'))), `Posições: ${eLista(l.map((x, i) => x === p && `${i + 1}ª`).filter(Boolean))}`, 0] },
    (r, n) => { const s = r.mistura([34, 48, 62, 76, 90].slice(0, nv(n, 3, 4, 5))), f = r.um(PLANAS), o = [...s].sort((a, b) => a - b); return ['Numere as figuras da menor para a maior.' + lado(s.map((x) => ({ f: forma(f, 0, x), n: '(&nbsp;&nbsp;&nbsp;)' }))), s.map((x) => o.indexOf(x) + 1).join(', '), 0] },
    (r) => { const g = r.um([['maçã, banana, uva', 'cenoura'], ['camisa, calça, meia', 'panela'], ['lápis, caderno, borracha', 'sapato'], ['gato, cachorro, coelho', 'mesa'], ['bola, boneca, pião', 'garfo'], ['prato, copo, colher', 'travesseiro']]), l = r.mistura([...g[0].split(', '), g[1]]); return [`Qual objeto não faz parte do grupo: ${l.join(', ')}? Por quê?`, `${g[1]}, porque não tem a mesma função ou tipo dos outros`, 20] },
    (r) => pessoal(r, [['Junte 6 objetos da sua casa. Separe por tamanho. Desenhe os dois grupos.'], ['Junte tampinhas ou lápis. Separe por cor. Desenhe os grupos e escreva quantos há em cada um.'], ['Desenhe 3 objetos do mais curto para o mais comprido.']], 48),
    (r) => { const a = r.varios(PLANAS, 2), l = r.mistura([[a[0], F0], [a[0], P0], [a[1], F0], [a[1], P0], [a[0], P0]]); return ['Separe as figuras em dois grupos: pintadas e não pintadas. Quantas há em cada grupo?' + lado(l.map(([f, c]) => forma(f, 0, 58, c))), `Pintadas: ${l.filter((x) => x[1] === P0).length}. Não pintadas: ${l.filter((x) => x[1] === F0).length}.`, 12] },
  ],
  '10': [
    (r, n) => { const p = r.varios(TIPOS, nv(n, 2, 3, 3)), m = n > 2 ? [p[0], p[0], p[1], p[2]] : p, l = Array.from({ length: 10 }, (_, i) => m[i % m.length]), f = r.varios([5, 6, 7, 8, 9], 2).sort(); return ['Descubra o segredo e desenhe as figuras que faltam.' + fila(l.map((x, i) => (f.includes(i) ? '?' : x)), 32), f.map((i) => `${i + 1}ª: ${l[i] === 'triangulo' ? 'triângulo' : l[i]}`).join('; '), 6] },
    (r, n) => { const p = nv(n, 1, 2, r.um([5, 10])), s = sequencia(r, r.int(1, 10) * (n > 2 ? p : 1), p, 8, 3); return [`Complete a sequência: ${s.t}`, `${s.a} (aumenta de ${p} em ${p})`, 6] },
    (r, n) => { const p = nv(n, 1, 1, 2), a = r.int(nv(n, 10, 20, 30), nv(n, 20, 40, 60)), s = sequencia(r, a, -p, 7, 3); return [`Conte para trás e complete: ${s.t}`, `${s.a} (diminui de ${p} em ${p})`, 6] },
    (r, n) => { const a = r.int(1, 3), p = r.int(1, 2); return ['Quantas bolinhas terá a próxima figura? Desenhe.' + lado([0, 1, 2].map((i) => colecao(a + p * i, 'bola', 4, 20))), `${a + 3 * p} bolinhas (aumenta ${p} a cada figura)`, 24] },
    (r) => pessoal(r, [['Invente uma sequência com 2 formas que se repetem. Desenhe pelo menos 8 figuras.'], ['Invente uma sequência de números que aumenta de 2 em 2. Escreva 6 números.', 'Resposta pessoal. Confira se cada número é o anterior mais 2.'], ['Faça uma sequência com palmas e pulos. Desenhe o segredo dela.']], 36),
  ],
  '11': [
    (r) => { const { l, f } = cena(r), i = r.int(1, 3); return ['Os objetos estão na prateleira, vistos de frente por você.' + f + itens([`Que objeto está logo à direita de “${l[i]}”?`, `Que objeto está logo à esquerda de “${l[i]}”?`, 'Que objeto está bem no meio?']), resp([l[i + 1], l[i - 1], l[2]]), 8] },
    (r) => pessoal(r, [['Sente-se em uma cadeira. Desenhe o que está na sua frente e o que está atrás de você.'], ['Contorne sua mão direita no papel. Escreva D nela.'], ['Desenhe você. Coloque uma árvore à sua direita e uma casa à sua esquerda.']], 60),
    (r) => escolha(r, 'Complete olhando ao seu redor.', 3, [['À minha direita há ', 'pessoal'], ['À minha esquerda há ', 'pessoal'], ['Atrás de mim há ', 'pessoal'], ['Na minha frente há ', 'pessoal'], ['Em cima da mesa há ', 'pessoal']].map(([a, b]) => [a + lac(70), b])),
    (r) => { const [a, b, c, d] = r.varios(NOMES, 4); return [`Em uma fila, ${a} está na frente de ${b}. ${c} está atrás de ${b}. Escreva a ordem da fila.`, `${a}, ${b}, ${c}`, 24] },
    (r) => { const c = r.um(['vermelho', 'azul', 'verde']), t = r.um(TIPOS), k = r.int(4, 7); return [`Pinte de ${c} a figura que está mais à direita. Faça um X na que está mais à esquerda.` + fila(Array(k).fill(t)), `${c}: a última figura; X: a primeira figura`, 4] },
  ],
  '12': [
    (r) => { const P = r.distintos(4, () => [r.int(0, 3), r.int(0, 3)], String), L = r.varios(['casa', 'flor', 'gato', 'bola', 'sol'], 4), M = P.map(([x, y], i) => ({ x, y, t: L[i] })), a = M[0], b = M.find((m, i) => i && m.x !== a.x), v = M.find((m, i) => i && m.y !== a.y); if (!b || !v) return null; return ['Observe o quadro.' + mapa(4, 4, M, 40) + itens([`“${b.t}” está à direita ou à esquerda de “${a.t}”?`, `“${v.t}” está mais em cima ou mais embaixo que “${a.t}”?`]), resp([b.x > a.x ? 'à direita' : 'à esquerda', v.y > a.y ? 'mais em cima' : 'mais embaixo']), 8] },
    (r) => { const [a, b, c] = r.varios(['a bola', 'o gato', 'o livro', 'a mochila'], 3); return [`Desenhe uma mesa. Depois desenhe ${a} em cima da mesa, ${b} embaixo da mesa e ${c} ao lado da mesa.`, 'Desenho pessoal. Confira a posição de cada objeto em relação à mesa.', 62] },
    (r) => { const { l, f } = cena(r), i = r.int(1, 3); return ['Olhe a prateleira.' + f + itens([`“${l[i]}” está entre quais objetos?`, `Quantos objetos estão à direita de “${l[i]}”?`]), resp([`${l[i - 1]} e ${l[i + 1]}`, 4 - i]), 10] },
    (r) => { const [p, q] = r.varios(NOMES, 2); return [`${p} e ${q} estão de frente um para o outro. A janela fica à direita de ${p}. De que lado ela fica para ${q}? Brinque com alguém para descobrir.`, `À esquerda de ${q}. Quando duas pessoas estão frente a frente, direita e esquerda se invertem.`, 22] },
    (r) => escolha(r, 'Complete com: em cima, embaixo, dentro ou fora.', 3, [['O tapete fica ' + lac(30) + ' da mesa.', 'embaixo'], ['O chapéu fica ' + lac(30) + ' da cabeça.', 'em cima'], ['O leite fica ' + lac(30) + ' da geladeira.', 'dentro'], ['Quem está na rua está ' + lac(30) + ' de casa.', 'fora'], ['O telhado fica ' + lac(30) + ' da casa.', 'em cima']]),
  ],
  '13': [
    (r) => { const l = r.varios(['esfera', 'cone', 'cilindro', 'bloco retangular'], 4); return ['Ligue ou escreva o nome de cada figura: esfera, cone, cilindro, bloco retangular.' + lado(l.map((x) => ({ f: esp(x), n: lac(30) }))), resp(l), 0] },
    (r) => escolha(r, 'Com que figura cada objeto se parece: esfera, cone, cilindro, cubo ou bloco retangular?', 4, OBJ.map(([a, b]) => [`${a}: ${lac(46)}`, b])),
    (r) => { const f = r.um(['esfera', 'cone', 'cilindro', 'bloco retangular']), c = OBJ.filter((x) => x[1] === f).map((x) => x[0]); return [`Desenhe dois objetos que se parecem com esta figura.` + lado([esp(f)]), `Exemplos: ${c.join(', ')} (${f})`, 40] },
    (r) => VF(r, 3, [['A bola rola com facilidade.', true], ['A caixa de sapato rola como a bola.', false], ['A lata tem duas partes redondas e planas.', true], ['O cone tem uma ponta.', true], ['A esfera tem pontas.', false], ['O tijolo se parece com um cilindro.', false, 'parece um bloco retangular']]),
    (r) => { const l = r.varios(['esfera', 'cone', 'cilindro', 'bloco retangular', 'cubo'], 3), o = l.map((f) => r.um(OBJ.filter((x) => x[1] === f))), m = r.mistura([0, 1, 2]); return ['Ligue o objeto à figura.' + `<table class="liga">${l.map((_, i) => `<tr><td>${o[i][0]} •</td><td>• &nbsp; ${esp(l[m[i]])}</td></tr>`).join('')}</table>`, o.map((x) => x.join(': ')).join('; '), 0] },
  ],
  '14': [
    (r) => { const l = r.mistura(PLANAS); return ['Escreva o nome de cada figura.' + lado(l.map((x) => ({ f: forma(x, r.int(0, 5) * 15), n: lac(26) }))), resp(l), 0] },
    (r, n) => { const l = Array.from({ length: nv(n, 6, 8, 10) }, () => r.um(PLANAS)), c = PLANAS.map((p) => l.filter((x) => x === p).length); return ['Conte quantas figuras há de cada tipo.' + lado(l.map((x) => forma(x, r.int(0, 5) * 15, 50))) + tabela(PLANAS, [['&nbsp;', '', '', '']]), PLANAS.map((p, i) => `${p}: ${c[i]}`).join('; '), 0] },
    (r) => escolha(r, 'Que figura aparece no contorno da parte de baixo de cada objeto?', 3, [['lata', 'círculo'], ['dado', 'quadrado'], ['caixa de sapato', 'retângulo'], ['copo', 'círculo'], ['cone de festa', 'círculo'], ['caixa de leite deitada', 'retângulo']].map(([a, b]) => [`${a}: ${lac(40)}`, b])),
    (r) => pessoal(r, [['Desenhe uma casa usando quadrado, triângulo e retângulo. Pinte cada tipo de figura de uma cor.'], ['Desenhe um robô usando as quatro figuras: círculo, quadrado, retângulo e triângulo.'], ['Desenhe um trem usando retângulos e círculos. Conte quantas figuras usou.']], 70),
    (r) => escolha(r, 'Quem sou eu?', 3, [['Tenho 3 lados. ', 'triângulo'], ['Sou redondo e não tenho lados. ', 'círculo'], ['Tenho 4 lados iguais e cantos retos. ', 'quadrado'], ['Tenho 2 lados compridos, 2 curtos e cantos retos. ', 'retângulo']].map(([a, b]) => [a + lac(40), b])),
  ],
  '15': [
    (r) => { const l = r.distintos(3, () => r.int(3, 14)); return ['Pinte o lápis mais comprido. Faça um X no mais curto.' + l.map((x) => barraL(x)).join(''), `Mais comprido: ${l.indexOf(Math.max(...l)) + 1}º; mais curto: ${l.indexOf(Math.min(...l)) + 1}º`, 0] },
    (r) => escolha(r, 'Circule o objeto mais pesado de cada par.', 4, [['pena ou tijolo', 'tijolo'], ['melancia ou uva', 'melancia'], ['formiga ou cavalo', 'cavalo'], ['folha de papel ou livro', 'livro'], ['ônibus ou bicicleta', 'ônibus'], ['lápis ou mochila cheia', 'mochila cheia'], ['balão ou bola de boliche', 'bola de boliche']], 2, 4),
    (r) => escolha(r, 'Onde cabe mais água?', 4, [['copo ou balde', 'balde'], ['colher ou xícara', 'xícara'], ['piscina ou banheira', 'piscina'], ['garrafa grande ou copo', 'garrafa grande'], ['panela ou caixa-d’água', 'caixa-d’água']], 2, 4),
    (r) => { const [a, b, c] = r.varios(NOMES, 3); return [`${a} é mais alto que ${b}. ${c} é mais baixo que ${b}. Escreva os nomes do mais alto para o mais baixo. Desenhe para ajudar.`.replace('mais alto que', 'maior que').replace('mais baixo que', 'menor que').replace('do mais alto para o mais baixo', 'do maior para o menor'), `${a}, ${b}, ${c}`, 36] },
    (r) => pessoal(r, [['Procure em casa um objeto mais comprido e outro mais curto que seu lápis. Desenhe os três.'], ['Procure dois livros. Qual é o mais grosso? Qual é o mais fino? Desenhe.'], ['Pegue dois potes. Descubra com água em qual cabe mais. Desenhe o que você fez.']], 46),
  ],
  '16': [
    (r) => { const a = r.um([['Acordar', 'Tomar café da manhã', 'Almoçar', 'Jantar', 'Dormir'], ['Vestir o uniforme', 'Ir para a escola', 'Lanchar no recreio', 'Voltar para casa', 'Contar como foi o dia'], ['Encher a banheira', 'Tomar banho', 'Enxugar o corpo', 'Vestir o pijama', 'Ir para a cama']]), o = r.mistura([0, 1, 2, 3, 4]); return ['Numere de 1 a 5 na ordem em que acontece.' + `<ul class="vf">${o.map((i) => `<li>(&nbsp;&nbsp;&nbsp;&nbsp;) ${a[i]}</li>`).join('')}</ul>`, `De cima para baixo: ${o.map((i) => i + 1).join(', ')}`, 0] },
    (r) => pessoal(r, [['Desenhe três coisas que você faz de manhã, à tarde e à noite.'], ['Desenhe o que você faz antes de dormir, na ordem certa.'], ['Desenhe o começo, o meio e o fim do seu dia de hoje.']], 60),
    (r) => { const h = r.varios([[7, 'acordar'], [12, 'almoçar'], [3, 'lanchar'], [8, 'jantar'], [9, 'dormir'], [10, 'brincar']], 3); return ['Que horas são? Escreva embaixo de cada relógio.' + lado(h.map(([x, t]) => ({ f: relogio(x), n: `${t}: ${lac(20)}` }))), resp(h.map(([x]) => `${x} horas`)), 0] },
    (r) => escolha(r, 'Complete com manhã, tarde ou noite.', 4, [['Tomo café quando acordo, de ', 'manhã'], ['A lua e as estrelas aparecem no céu à ', 'noite'], ['Depois do almoço começa a ', 'tarde'], ['O sol nasce de ', 'manhã'], ['Vou dormir à ', 'noite']].map(([a, b]) => [a + lac(30), b])),
    (r) => { const a = r.um([['calçar os sapatos', 'calçar as meias'], ['comer o bolo', 'assar o bolo'], ['escovar os dentes', 'colocar creme dental na escova'], ['atravessar a rua', 'olhar para os dois lados']]), s = r.sim(); return [`O que acontece primeiro: ${s ? a[0] : a[1]} ou ${s ? a[1] : a[0]}?`, a[1], 16] },
  ],
  '17': [
    (r) => { const i = r.int(0, 6), d = SEMANA[i], a = SEMANA[(i + 6) % 7], b = SEMANA[(i + 1) % 7]; return [`Se hoje é ${d}, que dia foi ontem? E que dia será amanhã?`, `Ontem: ${a}. Amanhã: ${b}.`, 20] },
    (r) => { const i = r.int(0, 11); return [`Que mês vem antes de ${MESES[i]}? E depois?`, `${MESES[(i + 11) % 12]} e ${MESES[(i + 1) % 12]}`, 18] },
    (r) => { const k = r.varios([1, 2, 3, 4, 5], 3).sort(); return ['Complete os dias da semana na ordem.' + `<p>${SEMANA.map((s, i) => (k.includes(i) ? lac(32) : s)).join(', ')}</p>`, k.map((i) => SEMANA[i]).join(', '), 4] },
    (r) => { const m = r.int(0, 11), a = 2027; const d = diaSem(a, m, 1), dom = Array.from({ length: 31 }, (_, i) => i + 1).filter((x) => x <= 28 && diaSem(a, m, x) === 0); return ['Observe o calendário.' + calendario(a, m) + itens(['Em que dia da semana cai o dia 1?', 'Escreva dois dias que são domingo.']), resp([SEMANA[d], `dois destes: ${dom.join(', ')}`]), 6] },
    (r) => escolha(r, 'Responda.', 4, [['Quantos dias tem uma semana?', 7], ['Quantos meses tem um ano?', 12], ['Qual é o primeiro mês do ano?', 'janeiro'], ['Qual é o último mês do ano?', 'dezembro'], ['Quais são os dias do fim de semana?', 'sábado e domingo'], ['Em que mês você faz aniversário?', 'resposta pessoal']].map(([a, b]) => [`${a} ${lac(40)}`, b])),
  ],
  '18': [
    (r) => { const m = r.int(0, 11), d = r.int(2, 28); return [`Escreva a data ${String(d).padStart(2, '0')}/${String(m + 1).padStart(2, '0')}/2027 com o nome do mês.`, `${d} de ${MESES[m]} de 2027`, 16] },
    (r) => { const m = r.int(0, 11), d = r.int(2, 28); return [`Escreva a data ${d} de ${MESES[m]} de 2027 usando só números.`, `${String(d).padStart(2, '0')}/${String(m + 1).padStart(2, '0')}/2027`, 16] },
    (r) => { const m = r.int(0, 11), k = r.distintos(2, () => r.int(1, 28)); return ['Use o calendário.' + calendario(2027, m) + itens(k.map((d) => `Em que dia da semana cai o dia ${d}?`)), resp(k.map((d) => SEMANA[diaSem(2027, m, d)])), 6] },
    (r) => pessoal(r, [['Escreva a data de hoje: dia, mês e ano. Que dia da semana é?'], ['Escreva a data do seu aniversário neste ano. Descubra em que dia da semana ela cai.'], ['Pergunte a data de aniversário de duas pessoas da sua casa e escreva.']], 32),
    (r) => { const m = r.int(0, 11), f = r.distintos(5, () => r.int(3, 27)).sort((a, b) => a - b); return ['Complete os números que faltam no calendário.' + calendario(2027, m, f), f.join(', '), 0] },
  ],
  '19': [
    (r, n) => { const l = r.distintos(3, () => r.um([2, 5, 10, 20, 50])); return ['Escreva o valor de cada cédula, da menor para a maior.' + dinheiro(l), [...l].sort((a, b) => a - b).map((x) => `${x} reais`).join(', '), 14] },
    (r, n) => { const l = r.varios(nv(n, [1, 1, 2, 2, 5], [1, 2, 5, 5, 10], [2, 5, 10, 10, 20]), nv(n, 3, 3, 4)); return ['Quanto dinheiro há?' + dinheiro(l) + `<p>${lac(20)} reais</p>`, `${somaD(l)} reais`, 0] },
    (r, n) => { const p = r.int(3, nv(n, 8, 15, 30)); return [`Um brinquedo custa ${p} reais. Desenhe moedas e cédulas para pagar o valor certo.`, `Resposta pessoal. O total deve ser ${p} reais.`, 36] },
    (r, n) => { const a = r.varios([1, 2, 2, 5], nv(n, 2, 3, 3)), t = somaD(a), p = Math.max(1, t + r.int(-2, 2)); return [`${r.um(NOMES)} tem este dinheiro. Dá para comprar um lanche de ${p} ${p > 1 ? 'reais' : 'real'}?` + dinheiro(a), t >= p ? `Sim, tem ${t} reais${t > p ? ` e ${t - p === 1 ? 'sobra 1' : 'sobram ' + (t - p)}` : ''}` : `Não, tem ${t} reais e ${p - t === 1 ? 'falta 1' : 'faltam ' + (p - t)}`, 14] },
    (r) => escolha(r, 'Complete.', 3, [['Uma cédula de 5 reais vale ' + lac(12) + ' moedas de 1 real.', 5], ['Uma cédula de 2 reais vale ' + lac(12) + ' moedas de 1 real.', 2], ['Uma cédula de 10 reais vale ' + lac(12) + ' cédulas de 5 reais.', 2], ['Uma cédula de 10 reais vale ' + lac(12) + ' cédulas de 2 reais.', 5], ['Uma cédula de 20 reais vale ' + lac(12) + ' cédulas de 10 reais.', 2]]),
  ],
  '20': [
    (r) => escolha(r, 'Escreva C (acontecerá com certeza), T (talvez aconteça) ou I (é impossível).', 4, [['Depois da noite vem o dia. ', 'C'], ['Vai chover amanhã. ', 'T'], ['Um gato vai falar português. ', 'I'], ['Vou ver um cachorro na rua hoje. ', 'T'], ['Uma pedra vai virar passarinho. ', 'I'], ['Depois de segunda-feira vem terça-feira. ', 'C'], ['Vou ganhar o próximo jogo. ', 'T'], ['O mês de maio vem depois de abril. ', 'C'], ['Vou voar batendo os braços. ', 'I']].map(([a, b]) => [a + lac(10), b])),
    (r) => { const a = r.int(4, 7); return [`Em um saco há só ${a} bolas azuis. Vou tirar uma sem olhar.` + itens(['A bola será azul: certeza, talvez ou impossível?', 'A bola será vermelha: certeza, talvez ou impossível?']), resp(['certeza', 'impossível']), 12] },
    (r) => { const a = r.int(2, 5), b = r.int(2, 5); return [`Um saco tem ${a} bolas azuis e ${b} verdes. Vou tirar uma sem olhar.` + itens(['Será azul: certeza, talvez ou impossível?', 'Será azul ou verde: certeza, talvez ou impossível?', 'Será amarela: certeza, talvez ou impossível?']), resp(['talvez', 'certeza', 'impossível']), 12] },
    (r) => pessoal(r, [['Desenhe algo que com certeza vai acontecer amanhã.', 'Resposta pessoal. Exemplo: o sol vai nascer.'], ['Desenhe algo que talvez aconteça no fim de semana.', 'Resposta pessoal. Exemplo: visitar um amigo.'], ['Desenhe algo impossível de acontecer.', 'Resposta pessoal. Exemplo: um peixe dirigir um carro.']], 48),
    (r) => { const k = r.um([['sair o número 3', 'talvez'], ['sair o número 9', 'impossível'], ['sair um número menor que 7', 'certeza'], ['sair o número 6', 'talvez'], ['sair o número 0', 'impossível']]); return [`Vou jogar um dado comum, com números de 1 a 6. ${k[0].replace(/^s/, 'S')}: certeza, talvez ou impossível?`, k[1], 16] },
  ],
  '21': [
    (r, n) => lerGrafico(r, nv(n, 6, 8, 12), 1), 
    (r, n) => { const d = tema(r, nv(n, 6, 10, 15)); return [`Leia a tabela “${d.t}”.` + tabela([d.x, d.u], d.c.map((x, i) => [x, d.v[i]])) + itens(['Qual tem o maior número?', 'Qual tem o menor número?', `Quanto vale “${d.c[2]}”?`]), resp([d.mx, d.mn, d.v[2]]), 8] },
    (r, n) => { const d = tema(r, nv(n, 5, 7, 8)); return ['Pinte um quadradinho para cada voto da tabela e monte o gráfico.' + tabela(d.c, [d.v]) + barras(d.t, d.c, d.c.map(() => 8), 'quantidade', '', { max: 8, passo: 1, vazio: true }), `Alturas das colunas: ${d.c.map((x, i) => `${x} ${d.v[i]}`).join(', ')}`, 0] },
    (r, n) => { const d = tema(r, nv(n, 6, 8, 10)); return ['Olhe o gráfico e complete a tabela.' + barras(d.t, d.c, d.v, 'quantidade', '') + tabela(d.c, [d.c.map(() => '&nbsp;')]), d.c.map((x, i) => `${x}: ${d.v[i]}`).join('; '), 0] },
    (r, n) => { const d = tema(r, nv(n, 5, 7, 9)), [i, j] = r.varios([0, 1, 2, 3], 2); return [`Veja a tabela “${d.t}”. Quanto “${d.c[i]}” e “${d.c[j]}” somam juntos?` + tabela([d.x, d.u], d.c.map((x, i) => [x, d.v[i]])), `${d.v[i]} + ${d.v[j]} = ${d.v[i] + d.v[j]}`, 16] },
  ],
  22: { n: 4, t: [
    (r, n) => contarDados(r, nv(n, 3, 4, 6)), (r, n) => contarDados(r, nv(n, 3, 4, 5), true),
    (r) => { const p = r.um([['Qual é a sua fruta preferida?', ['Banana', 'Maçã', 'Uva', 'Outra']], ['Qual é a sua cor preferida?', ['Azul', 'Verde', 'Vermelho', 'Outra']], ['Você prefere gato ou cachorro?', ['Gato', 'Cachorro', 'Os dois', 'Nenhum']], ['Do que você mais gosta de brincar?', ['Bola', 'Corda', 'Boneco', 'Outra']]]), k = r.int(6, 10); return [`Pergunte a ${k} pessoas: “${p[0]}” Faça um risquinho para cada resposta.` + tabela(['Resposta', 'Risquinhos', 'Total'], p[1].map((x) => [x, '', ''])) + '<p>Qual foi a resposta mais escolhida? ' + lac(50) + '</p>', `Resposta pessoal. A soma dos totais deve ser ${k}.`, 0] },
    (r) => pessoal(r, [['Faça uma pesquisa: quantas pessoas da sua casa gostam de banana? E de laranja? Desenhe o resultado.'], ['Conte quantas portas e quantas janelas há na sua casa. Desenhe um gráfico com quadradinhos.'], ['Observe a rua por 5 minutos com um adulto. Quantos carros passaram? E quantas motos? Desenhe o resultado.']], 60),
  ] },
})
const F0 = '#fff', P0 = '#bdbdbd'
function barraL(k) { return `<svg class="fig" viewBox="0 0 ${k * 26 + 24} 22" style="width:${k * 8 + 7}mm"><rect x="1" y="3" width="${k * 26}" height="16" fill="#fff" stroke="#1c1c1c" stroke-width="1.6"/><path d="M${k * 26 + 1} 3L${k * 26 + 22} 11L${k * 26 + 1} 19Z" fill="#bdbdbd" stroke="#1c1c1c" stroke-width="1.6"/></svg>` }
