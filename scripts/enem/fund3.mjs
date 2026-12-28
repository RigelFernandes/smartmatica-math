// Questões no padrão do ENEM criadas para o 7º, o 8º e o 9º ano do Ensino Fundamental.
// Cada questão = [enunciado, resposta certa, 'errada|errada|errada|errada', resolução]
import { fr, tabela, reta, malha, svg, ln, tx, pol } from '../exercicios/base.mjs'
import { bloco, barras, setores, regular, trig, trirr, circ, plano4, paralelas, altura, pw, rz, FIC } from '../exercicios/comum.mjs'
import { graf, sis } from '../exercicios/medio1.mjs'
const it = (s) => `<i class="v">${s}</i>`
const x = it('x'), y = it('y'), n = it('n')
const cod = (...l) => `<div class="cod">${l.join('\n')}</div>`

const enemF7 = {
  '01': [
    ['Três luzes de um enfeite piscam a cada 4, 6 e 10 segundos. Elas piscaram juntas agora. Em 5 minutos, contando a partir da próxima vez, elas piscam juntas', '5 vezes', '3 vezes|6 vezes|10 vezes|15 vezes', 'O menor múltiplo comum de 4, 6 e 10 é 60. 5 minutos são 300 s: 300 ÷ 60 = 5.'],
    ['Uma ONG recebeu 84 cadernos e 126 lápis e quer montar o maior número possível de kits iguais, sem sobras. Em cada kit haverá', '2 cadernos e 3 lápis', '4 cadernos e 6 lápis|6 cadernos e 9 lápis|3 cadernos e 2 lápis|12 cadernos e 18 lápis', 'O maior divisor comum de 84 e 126 é 42. 84 ÷ 42 = 2 e 126 ÷ 42 = 3.'],
  ],
  '02': [
    ['Um celular de R$ 1.200 teve aumento de 10% e, depois, desconto de 10% sobre o novo preço. O preço final é', 'R$ 1.188', 'R$ 1.080|R$ 1.200|R$ 1.212|R$ 1.320', '1.200 × 1,1 = 1.320. 1.320 × 0,9 = 1.188.'],
    ['Uma conta de R$ 250 foi paga com atraso, com multa de 2% e mais R$ 1,50 de juros. O valor pago foi', 'R$ 256,50', 'R$ 251,50|R$ 253,50|R$ 255,00|R$ 301,50', '0,02 × 250 = 5. 250 + 5 + 1,50 = 256,50.'],
  ],
  '03': [
    ['As temperaturas mínimas de cinco cidades, em °C, foram: −3, 2, −8, 0 e −5. Da mais fria para a mais quente, a terceira é', '−3', '−8|−5|0|2', '−8, −5, −3, 0, 2.'],
    ['Um mergulhador está a 12 m abaixo do nível do mar, e um pássaro voa 9 m acima. A distância vertical entre os dois é', '21 m', '3 m|9 m|12 m|108 m', 'De −12 a 9: 9 + 12 = 21.'],
  ],
  '04': [
    ['Um jogo dá 5 pontos por acerto e tira 3 pontos por erro. Quem acertou 4 e errou 9 tem saldo de', '−7 pontos', '−47 pontos|−5 pontos|7 pontos|47 pontos', '4 × 5 = 20 e 9 × 3 = 27. 20 − 27 = −7.'],
    ['Uma conta tinha saldo de −R$ 80. Houve um depósito de R$ 150 e duas compras de R$ 45. O saldo final é', '−R$ 20', '−R$ 140|R$ 20|R$ 25|R$ 140', '−80 + 150 = 70. 70 − 90 = −20.'],
  ],
  '05': [
    ['Para calcular 15% de 80, Ana fez 10% + 5%, e Beto fez 0,15 × 80. Sobre os resultados, é certo dizer que', 'os dois obtiveram 12', 'só Ana acertou, com 12|só Beto acertou, com 12|Ana obteve 12 e Beto, 1,2|os dois obtiveram 15', '10% de 80 é 8 e 5% é 4: 8 + 4 = 12. 0,15 × 80 = 12.'],
    ['Cinco canetas custam R$ 12,50. Para achar o preço de 20 canetas, qual cálculo NÃO dá certo?', '12,50 + 15', '12,50 × 4|(12,50 ÷ 5) × 20|2,50 × 20|12,50 + 12,50 + 12,50 + 12,50', 'São 4 grupos de 5: 4 × 12,50 = 50. Já 12,50 + 15 = 27,50.'],
  ],
  '06': [
    ['Problema 1: 3 pacotes custam R$ 21; quanto custam 8? Qual problema se resolve com os mesmos passos?', '4 horas de trabalho rendem R$ 60; quanto rendem 7 horas?', 'Um terreno tem 3 m por 21 m; qual é o perímetro?|João tem 3 anos e Ana, 21; qual é a diferença?|3 torneiras enchem um tanque em 21 min; em quanto tempo 7 enchem?|Em 21 alunos, 3 faltaram; quantos vieram?', 'Nos dois, acha-se o valor de 1 e depois se multiplica: 60 ÷ 4 = 15 e 7 × 15 = 105.'],
    ['Seis pintores pintam um muro em 10 dias. No mesmo ritmo, 4 pintores pintam o muro em', '15 dias', '6 dias|8 dias|12 dias|20 dias', '6 × 10 = 60 dias de trabalho de uma pessoa. 60 ÷ 4 = 15.'],
  ],
  '07': [
    ['Um algoritmo faz: leia N; multiplique por 3; some 4; se o resultado for par, divida por 2; escreva o resultado. Para N = 6, ele escreve', '11', '9|18|22|26', '6 × 3 = 18; 18 + 4 = 22, que é par; 22 ÷ 2 = 11.'],
    ['Um caixa calcula o frete assim: se a compra passa de R$ 200, o frete é grátis; se não, é de R$ 12 mais R$ 2 por quilômetro. Em uma compra de R$ 180, entregue a 9 km, o total é', 'R$ 210', 'R$ 180|R$ 192|R$ 198|R$ 201', '12 + 9 × 2 = 30. 180 + 30 = 210.'],
  ],
  '08': [
    ['A tabela mostra a fração das vagas ocupadas em cinco estacionamentos ' + FIC + '.' + tabela(['P', 'Q', 'R', 'S', 'T'], [[fr(2, 3), fr(5, 6), fr(3, 4), fr(7, 12), fr(1, 2)]]) + 'O mais cheio é o', 'Q', 'P|R|S|T', `Com denominador 12: ${fr(8, 12)}, ${fr(10, 12)}, ${fr(9, 12)}, ${fr(7, 12)}, ${fr(6, 12)}.`],
    [`Uma chave deve ter medida maior que ${fr(3, 8)} e menor que ${fr(1, 2)} de polegada. Ela pode ter`, `${fr(7, 16)} de polegada`, `${fr(5, 16)} de polegada|${fr(9, 16)} de polegada|${fr(5, 8)} de polegada|${fr(1, 4)} de polegada`, `${fr(3, 8)} = ${fr(6, 16)} e ${fr(1, 2)} = ${fr(8, 16)}. Entre elas está ${fr(7, 16)}.`],
  ],
  '09': [
    ['Em um time, 12 dos 30 jogadores são canhotos. A razão entre canhotos e destros é', fr(2, 3), `${fr(2, 5)}|${fr(3, 5)}|${fr(3, 2)}|${fr(5, 2)}`, `Destros: 30 − 12 = 18. ${fr(12, 18)} = ${fr(2, 3)}.`],
    ['Uma tinta verde é feita com azul e amarelo na razão de 3 para 7. Em 20 litros dessa tinta há', '6 litros de azul', '3 litros de azul|7 litros de azul|8 litros de azul|14 litros de azul', '3 + 7 = 10 partes. 20 ÷ 10 = 2. 3 × 2 = 6.'],
  ],
  10: [
    ['Na reta numérica, as marcas estão à mesma distância.' + reta(8, { 0: '−2', 4: '0', 8: '2' }, [{ v: 1, t: 'P' }]) + 'O ponto P representa o número', '−1,5', '−2,5|−1,25|−1|−0,5', 'Cada marca vale 0,5. P está uma marca depois de −2: −2 + 0,5 = −1,5.'],
    [`Qual destes números fica mais perto do zero?`, '−0,2', `0,25|−0,5|0,3|−1`, 'A distância até o zero é 0,2, a menor de todas.'],
  ],
  11: [
    [`Uma jarra tem ${fr(3, 4)} de litro de suco. Cada copo recebe ${fr(1, 8)} de litro. A jarra enche`, '6 copos', '3 copos|4 copos|8 copos|12 copos', '0,75 ÷ 0,125 = 6.'],
    [`Dois terços de um terreno são de plantação, e ${fr(3, 5)} da plantação são de milho. A fração do terreno com milho é`, fr(2, 5), `${fr(1, 5)}|${fr(5, 8)}|${fr(3, 5)}|${fr(19, 15)}`, `${fr(2, 3)} × ${fr(3, 5)} = ${fr(6, 15)} = ${fr(2, 5)}.`],
  ],
  12: [
    ['Um táxi cobra R$ 5,50 de bandeirada e R$ 2,40 por quilômetro. Uma corrida de 12,5 km custa', 'R$ 35,50', 'R$ 20,40|R$ 30,00|R$ 36,50|R$ 98,75', '12,5 × 2,40 = 30. 30 + 5,50 = 35,50.'],
    [`Um tanque de 60 L estava com ${fr(3, 4)} da capacidade. Foram gastos 17,5 L. Para encher o tanque faltam`, '32,5 L', '15 L|27,5 L|42,5 L|45 L', '60 × 0,75 = 45. 45 − 17,5 = 27,5. 60 − 27,5 = 32,5.'],
  ],
  13: [
    [`Uma academia cobra R$ 50 de matrícula e R$ 80 por mês. O valor total pago em ${n} meses é`, `50 + 80${n}`, `130${n}|80 + 50${n}|50${n} + 80${n}|50 × 80${n}`, 'A matrícula é paga uma vez, e a mensalidade, n vezes.'],
    [`Na fórmula P = 4${x}, que dá o perímetro do quadrado de lado ${x}, a letra ${x} é uma variável porque`, 'pode assumir vários valores', 'tem só um valor possível|é sempre igual a 4|não representa um número|vale sempre zero', 'O lado pode ter qualquer medida positiva. Em uma equação como 4x = 20, x seria uma incógnita.'],
  ],
  14: [
    ['Uma sequência começa com 3, e cada termo é o dobro do anterior menos 1. O quinto termo é', '33', '17|31|47|65', '3; 2 × 3 − 1 = 5; 2 × 5 − 1 = 9; 2 × 9 − 1 = 17; 2 × 17 − 1 = 33.'],
    ['Qual sequência permite achar o 100º termo direto pela posição, sem conhecer o 99º?', 'a dos quadrados: 1, 4, 9, 16, ...', 'a soma dos dois termos anteriores: 1, 1, 2, 3, 5, ...|a que lança um dado para definir o próximo termo|a dos números sorteados no bingo|nenhuma sequência permite isso', 'O termo da posição n é n². O 100º é 100 × 100 = 10.000.'],
  ],
  15: [
    [`Mesas de 4 lugares são unidas em fila. Com 1 mesa sentam 4 pessoas; com 2, sentam 6; com 3, sentam 8. Com ${n} mesas sentam`, `2${n} + 2`, `4${n}|2${n} + 4|${n} + 4|6${n} − 2`, 'Com n = 1: 2 + 2 = 4. Com n = 2: 4 + 2 = 6. Com n = 3: 6 + 2 = 8.'],
    [`O termo da posição ${n} de uma sequência é 5${n} − 3. O número 72 ocupa a posição`, '15', '13|14|16|357', '72 + 3 = 75. 75 ÷ 5 = 15.'],
  ],
  16: [
    [`Duas alunas escreveram o número de palitos de uma figura: 3(${n} + 1) + ${n} e 4${n} + 3. As expressões`, 'são equivalentes', 'são diferentes para todo valor de n|são iguais só para n = 1|são iguais só para n = 0|não podem ser comparadas', `3(${n} + 1) + ${n} = 3${n} + 3 + ${n} = 4${n} + 3.`],
    [`Um pedreiro cobra ${x} reais por dia. Em uma semana ele trabalhou 5 dias e, em outra, 3 dias, com desconto de R$ 40 no total. O valor recebido é`, `8${x} − 40`, `8${x} + 40|15${x} − 40|2${x} − 40|8${x} − 80`, `5${x} + 3${x} − 40 = 8${x} − 40.`],
  ],
  17: [
    ['Uma torneira que despeja 12 litros por minuto enche um tanque em 25 minutos. Outra, que despeja 20 litros por minuto, enche o mesmo tanque em', '15 minutos', '17 minutos|20 minutos|33 minutos|42 minutos', '12 × 25 = 300 litros. 300 ÷ 20 = 15.'],
    ['Um mapa usa 2 cm para representar 15 km. A distância de 7 cm no mapa corresponde a', '52,5 km', '20 km|45 km|105 km|210 km', '15 ÷ 2 = 7,5. 7 × 7,5 = 52,5.'],
  ],
  18: [
    ['Uma família tem 3 filhos. O do meio tem 4 anos a mais que o caçula, e o mais velho tem o dobro da idade do caçula. A soma das idades é 40 anos. O caçula tem', '9 anos', '8 anos|10 anos|12 anos|13 anos', 'x + (x + 4) + 2x = 40; 4x = 36; 36 ÷ 4 = 9.'],
    ['O plano A cobra R$ 30 por mês e R$ 0,50 por minuto. O plano B cobra R$ 50 por mês e R$ 0,30 por minuto. Os dois custam o mesmo com', '100 minutos', '20 minutos|50 minutos|80 minutos|200 minutos', '30 + 0,5x = 50 + 0,3x; 0,2x = 20; 20 ÷ 0,2 = 100.'],
  ],
  19: [
    ['Um triângulo tem vértices (1, 1), (4, 1) e (1, 3). Multiplicando todas as coordenadas por 2, obtém-se um triângulo', 'semelhante, com lados 2 vezes maiores', 'congruente, em outra posição|semelhante, com lados 4 vezes maiores|com ângulos 2 vezes maiores|refletido em relação à origem', 'As distâncias dobram, e os ângulos não mudam.'],
    ['Os vértices de um retângulo são (2, 1), (5, 1), (5, 3) e (2, 3). Multiplicando as coordenadas por −1, o retângulo fica', 'do mesmo tamanho, no terceiro quadrante', 'do mesmo tamanho, no segundo quadrante|menor, no terceiro quadrante|do mesmo tamanho, no quarto quadrante|maior, no primeiro quadrante', 'Todas as coordenadas ficam negativas, e as medidas dos lados não mudam.'],
    ['Um designer multiplicou por 3 as coordenadas dos vértices de um quadrado de área 4. A área do novo quadrado é', '36', '7|12|24|64', 'O lado passa de 2 para 3 × 2 = 6. 6 × 6 = 36.'],
  ],
  20: [
    ['Observe o ponto A no plano cartesiano.' + plano4({ m: 5, pontos: [{ x: 3, y: -2, n: 'A' }] }) + `O simétrico de A em relação ao eixo ${y} tem coordenadas`, '(−3, −2)', '(3, 2)|(−3, 2)|(−2, 3)|(2, −3)', 'A está em (3, −2). No eixo vertical, a reflexão troca só o sinal do primeiro número.'],
    ['Em um jogo, o herói está em (−4, 5) e a sua sombra é o simétrico em relação à origem. A sombra está em', '(4, −5)', '(−4, −5)|(4, 5)|(5, −4)|(−5, 4)', 'Em relação à origem, os dois sinais trocam.'],
    [`O simétrico do ponto (2, 6) em relação ao eixo ${x} e o próprio ponto estão a uma distância de`, '12 unidades', '4 unidades|6 unidades|8 unidades|36 unidades', 'O simétrico é (2, −6). De −6 a 6: 6 + 6 = 12.'],
  ],
  21: [
    ['Um papel de parede repete a mesma flor, sempre deslocada 10 cm para a direita, sem virar nem girar. Essa transformação é uma', 'translação', 'rotação|reflexão|ampliação|redução', 'A figura só desliza.'],
    ['Um cata-vento tem 4 pás iguais. Cada pá é obtida da anterior por uma', 'rotação de 90°', 'rotação de 45°|rotação de 180°|translação de 90 cm|reflexão no chão', '360 ÷ 4 = 90 graus.'],
  ],
  22: [
    ['Uma antena alcança todos os pontos a, no máximo, 8 km dela. O limite do alcance é uma', 'circunferência de raio 8 km', 'circunferência de diâmetro 8 km|circunferência de raio 16 km|reta de 8 km|região quadrada de lado 8 km', 'Os pontos à mesma distância do centro formam a circunferência, e a distância é o raio.'],
    ['Duas árvores estão a 10 m uma da outra. Um poste deve ficar a 6 m de cada uma. Desenhando uma circunferência de raio 6 m em torno de cada árvore, o número de posições possíveis para o poste é', '2', '0|1|3|4', 'Como 6 + 6 = 12 é maior que 10, as circunferências se cruzam em 2 pontos.'],
  ],
  23: [
    ['As ruas r e s são paralelas, cortadas pela avenida t.' + paralelas(65, { 1: '65°', 6: 'x' }) + 'A medida do ângulo x é', '115°', '25°|65°|90°|125°', 'O ângulo x é suplementar ao de 65°: 180 − 65 = 115.'],
    ['Duas paralelas são cortadas por uma transversal. Dois ângulos alternos internos medem 3x + 10 e 5x − 30 graus. O valor de x é', '20', '10|15|25|40', '3x + 10 = 5x − 30; 2x = 40; 40 ÷ 2 = 20.'],
    ['Duas faixas paralelas de uma pista são cortadas por outra faixa. Um dos oito ângulos formados mede 90°. Então, dos outros sete, medem 90°', 'os sete', 'só um|três|quatro|nenhum', 'Os ângulos são iguais ou suplementares: 180 − 90 = 90.'],
  ],
  24: [
    ['Um triângulo tem dois ângulos de 48° e 75°. O terceiro ângulo mede', '57°', '27°|67°|123°|237°', '48 + 75 = 123. 180 − 123 = 57.'],
    ['Com três varetas, quer-se montar um triângulo. Duas medem 7 cm e 10 cm. A terceira pode medir', '12 cm', '2 cm|3 cm|17 cm|20 cm', 'A medida deve ser maior que 10 − 7 = 3 e menor que 10 + 7 = 17.'],
    ['Em um triângulo isósceles, o ângulo entre os lados iguais mede 40°. Cada um dos outros dois ângulos mede', '70°', '40°|50°|80°|140°', '180 − 40 = 140. 140 ÷ 2 = 70.'],
  ],
  25: [
    ['Um portão de madeira em forma de retângulo recebe uma tábua na diagonal. A tábua serve para', 'formar triângulos, que não se deformam', 'deixar o portão mais leve|aumentar a área do portão|criar mais ângulos retos|transformar o retângulo em quadrado', 'O triângulo é a única figura com lados fixos que não muda de forma.'],
    ['Um quadro de 4 barras articuladas foi empurrado e se inclinou. O que mudou foi a medida', 'dos ângulos', 'dos lados|do perímetro|do número de lados|do número de vértices', 'As barras continuam com o mesmo tamanho. Os ângulos mudam.'],
    ['Para que um pentágono de barras articuladas fique rígido, dividido em triângulos por diagonais que saem de um mesmo vértice, são necessárias, no mínimo,', '2 barras', '1 barra|3 barras|4 barras|5 barras', 'De um vértice do pentágono saem 5 − 3 = 2 diagonais, que formam 3 triângulos.'],
  ],
  26: [
    ['Para construir um triângulo com lados de 6 cm, 5 cm e 4 cm, com régua e compasso, depois de traçar o lado de 6 cm deve-se', 'traçar arcos de raios 5 cm e 4 cm com centros nas pontas do lado', 'traçar um círculo de raio 6 cm no meio do lado|medir um ângulo de 90° em cada ponta|traçar duas paralelas ao lado|marcar o meio do lado e subir 5 cm', 'O terceiro vértice fica no cruzamento dos dois arcos.'],
    ['Um fluxograma testa três medidas a, b e c, com c a maior: “a + b > c?”. Se sim, escreve “forma triângulo”. Se não, escreve “não forma”. Para 3, 4 e 8, ele escreve', '“não forma”, pois 3 + 4 é menor que 8', '“forma triângulo”, pois 3 + 4 é menor que 8|“forma triângulo”, pois 8 é maior que 4|“não forma”, pois 3 é menor que 4|nada, pois faltam os ângulos', '3 + 4 = 7, que é menor que 8.'],
    ['Conhecendo um lado de 7 cm e os ângulos de 50° e 60° nas pontas dele, quantos triângulos diferentes, em forma e tamanho, podem ser construídos?', '1', '0|2|3|infinitos', 'Um lado e os dois ângulos das pontas definem um só triângulo.'],
  ],
  27: [
    ['O piso de uma praça usa pentágonos regulares como enfeite. Cada ângulo interno do pentágono regular mede', '108°', '72°|90°|120°|540°', 'A soma é 3 × 180 = 540. 540 ÷ 5 = 108.'],
    ['Um polígono regular tem ângulo externo de 30°. O número de lados é', '12', '6|8|10|30', '360 ÷ 30 = 12.'],
  ],
  28: [
    ['Um robô desenha um polígono regular com os comandos “ande 5 cm” e “gire 60° para a esquerda”, repetidos até voltar ao início. O número de repetições é', '6', '3|5|8|60', '360 ÷ 60 = 6: ele desenha um hexágono.'],
    ['Para desenhar um pentágono regular, um programa repete 5 vezes: ande 10 cm e gire', '72°', '36°|54°|108°|144°', 'O giro é o ângulo externo: 360 ÷ 5 = 72.'],
    ['Um programa repete: “ande L cm e gire 90°”, 4 vezes. Para obter um quadrado de 36 cm de perímetro, L deve ser', '9', '4|6|12|18', '36 ÷ 4 = 9.'],
  ],
  29: [
    ['Um caminhão-pipa leva 9 m³ de água. Ele vai encher galões de 20 litros. O número de galões é', '450', '45|180|4.500|18.000', '9 m³ são 9.000 litros. 9.000 ÷ 20 = 450.'],
    ['Um ciclista faz 18 km em 45 minutos. Na mesma velocidade, em 2 horas ele faz', '48 km', '24 km|36 km|40 km|81 km', '18 ÷ 45 = 0,4 km por minuto. 120 × 0,4 = 48.'],
  ],
  30: [
    ['Um aquário tem as medidas internas da figura.' + bloco('60 cm', '30 cm', '40 cm') + 'Ele está cheio até 75% da altura. O volume de água é', '54 litros', '18 litros|52 litros|72 litros|540 litros', '60 × 30 × 40 = 72.000 cm³, ou 72 litros. 0,75 × 72 = 54.'],
    ['Uma caixa cúbica de 1 m de aresta recebe caixas menores, cúbicas, de 20 cm de aresta. Cabem, no máximo,', '125 caixas', '5 caixas|25 caixas|50 caixas|100 caixas', '100 ÷ 20 = 5 em cada aresta. 5 × 5 × 5 = 125.'],
  ],
  31: [
    ['Um canteiro tem a forma do trapézio da figura.' + altura('trapézio', '6 m', '4 m', '10 m') + 'A área do canteiro é', '32 m²', '20 m²|24 m²|40 m²|64 m²', '(10 + 6) × 4 ÷ 2 = 32.'],
    ['Uma vela de barco triangular tem 5 m de base e 6 m de altura. O tecido custa R$ 40 por m². O tecido da vela custa', 'R$ 600', 'R$ 440|R$ 900|R$ 1.200|R$ 2.400', '5 × 6 ÷ 2 = 15 m². 15 × 40 = 600.'],
  ],
  32: [
    ['Um quadro retangular de 80 cm por 50 cm tem uma moldura de 5 cm de largura em toda a volta, por fora. A área da moldura é', '1.400 cm²', '650 cm²|675 cm²|1.300 cm²|5.400 cm²', 'Com moldura: 90 × 60 = 5.400. Sem: 80 × 50 = 4.000. 5.400 − 4.000 = 1.400.'],
    ['A fachada de uma casa é um retângulo de 8 m por 3 m com um triângulo em cima, de base 8 m e altura 2 m. A área da fachada é', '32 m²', '24 m²|28 m²|40 m²|48 m²', '8 × 3 = 24. 8 × 2 ÷ 2 = 8. 24 + 8 = 32.'],
  ],
  33: [
    ['Um aluno mediu o contorno e o diâmetro de vários objetos redondos e dividiu um pelo outro. Os resultados ficaram próximos de', '3,14', '1,57|2|6,28|9,86', 'A razão entre o comprimento da circunferência e o diâmetro é sempre π.'],
    ['Uma pista circular tem 50 m de raio. Usando 3,14 para π, 5 voltas correspondem a', '1.570 m', '314 m|785 m|1.250 m|3.140 m', '2 × 3,14 × 50 = 314. 5 × 314 = 1.570.'],
  ],
  34: [
    ['Uma tampinha foi lançada 200 vezes e caiu virada para cima 130 vezes. Com base nisso, a probabilidade de ela cair virada para baixo é estimada em', '35%', '30%|50%|65%|70%', '200 − 130 = 70. 70 ÷ 200 = 0,35.'],
    ['Ao lançar duas moedas, a probabilidade de sair pelo menos uma cara é', fr(3, 4), `${fr(1, 4)}|${fr(1, 2)}|${fr(1, 3)}|${fr(2, 3)}`, 'Há 4 resultados: CC, CK, KC e KK. Em 3 deles aparece cara.'],
  ],
  35: [
    ['As notas de um aluno foram 6, 8, 5 e 9. A nota da quinta prova, para que a média das cinco seja 7, deve ser', '7', '5|6|8|9', '5 × 7 = 35. 6 + 8 + 5 + 9 = 28. 35 − 28 = 7.'],
    ['Duas cidades tiveram estas temperaturas, em °C, em quatro horários: P: 18, 22, 26, 22; Q: 10, 20, 34, 24. As médias são iguais. A amplitude em Q é maior que em P em', '16 °C', '2 °C|8 °C|22 °C|24 °C', 'P: 26 − 18 = 8. Q: 34 − 10 = 24. 24 − 8 = 16. As duas médias são 22 °C.'],
  ],
  36: [
    ['Uma fábrica de fósforos quer saber quantos fósforos falham. O melhor é fazer uma pesquisa', 'amostral, porque o teste gasta o produto', 'censitária, porque o teste é barato|censitária, para testar todos os fósforos|amostral, só com os fósforos bons|por opinião dos vendedores', 'Se todos fossem testados, não sobraria nenhum para vender.'],
    ['Uma escola de 90 alunos quer escolher a cor do uniforme. Como todos podem responder em um dia, a pesquisa pode ser', 'censitária, com os 90 alunos', 'amostral, com 1 aluno|amostral, só com o 9º ano|censitária, com 10 alunos|amostral, só com os professores', 'Pesquisa censitária é a que ouve toda a população.'],
    ['Em uma cidade de 50.000 eleitores, foram ouvidos 400. Desses, 220 aprovam o prefeito. A estimativa para a cidade é de', '27.500 que aprovam', '220 que aprovam|400 que aprovam|22.500 que aprovam|49.780 que aprovam', '220 ÷ 400 = 0,55. 0,55 × 50.000 = 27.500.'],
  ],
  37: [
    ['O gráfico mostra os gastos de uma família ' + FIC + '.' + setores([['moradia', 35], ['comida', 30], ['transporte', 20], ['lazer', 15]]) + 'Os gastos somam R$ 4.000. A diferença entre moradia e lazer é', 'R$ 800', 'R$ 200|R$ 600|R$ 1.200|R$ 1.400', '35 − 15 = 20%. 0,2 × 4.000 = 800.'],
    ['Em um gráfico de setores, uma categoria ocupa um ângulo de 90°. Ela representa', '25% dos dados', '9% dos dados|45% dos dados|50% dos dados|90% dos dados', '90 ÷ 360 = 0,25.'],
  ],
}

const enemF8 = {
  '01': [
    ['A distância da Terra ao Sol é de cerca de 150 milhões de quilômetros. Em notação científica, essa distância, em km, é', `1,5 × ${pw(10, 8)}`, `1,5 × ${pw(10, 6)}|1,5 × ${pw(10, 7)}|15 × ${pw(10, 8)}|1,5 × ${pw(10, 9)}`, '150.000.000 tem 8 casas depois do 1.'],
    [`Uma bactéria se divide em duas a cada 20 minutos. A partir de uma, depois de 3 horas haverá`, pw(2, 9), `${pw(2, 3)}|${pw(2, 6)}|${pw(9, 2)}|${pw(2, 20)}`, '3 horas são 180 minutos: 180 ÷ 20 = 9 divisões.'],
  ],
  '02': [
    ['Uma praça quadrada tem 1.600 m² de área. O lado da praça mede', '40 m', '16 m|80 m|400 m|800 m', '40 × 40 = 1.600.'],
    [`O número ${pw(8, fr(1, 3))} é igual a`, '2', '4|8|24|64', 'É a raiz cúbica de 8: 2 × 2 × 2 = 8.'],
  ],
  '03': [
    ['As placas de uma cidade imaginária têm 2 letras (entre 26) seguidas de 3 algarismos, podendo repetir. O número de placas possíveis é', `${pw(26, 2)} × ${pw(10, 3)}`, `26 × 25 × 10 × 9 × 8|${pw(2, 26)} × ${pw(3, 10)}|2 × 26 + 3 × 10|${pw(26, 3)} × ${pw(10, 2)}`, 'São 26 opções para cada letra e 10 para cada algarismo.'],
    ['Quatro amigos vão ocupar 4 lugares numa fila de cinema. Ana e Beto querem ficar juntos. De quantas maneiras o grupo pode se sentar?', '12', '4|6|18|24', 'O par conta como um bloco: 3 × 2 × 1 = 6 ordens. O par pode trocar de lugar: 6 × 2 = 12.'],
  ],
  '04': [
    ['Um produto subiu 25% e passou a custar R$ 300. Antes do aumento ele custava', 'R$ 240', 'R$ 225|R$ 275|R$ 325|R$ 375', '300 ÷ 1,25 = 240.'],
    ['Em uma empresa, 60% dos funcionários são mulheres, e 30% das mulheres são engenheiras. As engenheiras são que porcentagem dos funcionários?', '18%', '20%|30%|50%|90%', '0,6 × 0,3 = 0,18.'],
  ],
  '05': [
    ['Uma calculadora mostra 0,4444... Na forma de fração, esse número é', fr(4, 9), `${fr(4, 10)}|${fr(44, 100)}|${fr(2, 5)}|${fr(4, 99)}`, 'x = 0,444...; 10x = 4,444...; 9x = 4.'],
    ['Qual fração gera uma dízima periódica?', fr(5, 6), `${fr(3, 4)}|${fr(7, 8)}|${fr(9, 20)}|${fr(11, 25)}`, '5 ÷ 6 = 0,8333... As outras têm só fatores 2 e 5 no denominador.'],
    ['A fração geratriz de 1,222... é', fr(11, 9), `${fr(12, 10)}|${fr(12, 9)}|${fr(122, 99)}|${fr(10, 9)}`, 'x = 1,222...; 10x = 12,222...; 9x = 11.'],
  ],
  '06': [
    [`O índice de massa corporal é a massa, em kg, dividida pelo quadrado da altura, em metro. Para uma pessoa de 64 kg e 1,60 m, o índice é`, '25', '20|24|30|40', '1,6 × 1,6 = 2,56. 64 ÷ 2,56 = 25.'],
    [`O custo, em reais, de ${x} camisetas é 15${x} + 120. O custo de cada camiseta, em um pedido de 40, é`, 'R$ 18', 'R$ 15|R$ 16|R$ 135|R$ 720', '15 × 40 + 120 = 720. 720 ÷ 40 = 18.'],
  ],
  '07': [
    ['Observe a reta.' + plano4({ m: 5, retas: [[1, 2]] }) + 'Uma equação dessa reta é', `${y} = ${x} + 2`, `${y} = ${x} − 2|${y} = 2${x}|${y} = −${x} + 2|${y} = 2${x} + 2`, 'A reta passa por (0, 2) e (−2, 0). Nos dois pontos, y é x mais 2.'],
    [`Um cinema vende meia-entrada a R$ 10 e inteira a R$ 20. As vendas de ${x} meias e ${y} inteiras somaram R$ 100. Qual par (${x}, ${y}) é possível?`, '(4, 3)', '(3, 4)|(5, 5)|(10, 1)|(2, 5)', '10 × 4 + 20 × 3 = 100.'],
  ],
  '08': [
    ['Em um sítio há galinhas e coelhos, num total de 35 cabeças e 94 pés. O número de coelhos é', '12', '10|17|23|24', 'Se fossem só galinhas: 35 × 2 = 70 pés. Sobram 94 − 70 = 24. Cada coelho tem 2 pés a mais: 24 ÷ 2 = 12.'],
    ['Dois lanches e um suco custam R$ 41. Um lanche e um suco custam R$ 25. O suco custa', 'R$ 9', 'R$ 7|R$ 8|R$ 12|R$ 16', 'Subtraindo: um lanche custa 41 − 25 = 16. Suco: 25 − 16 = 9.'],
  ],
  '09': [
    [`Um terreno quadrado foi comprado por 3 irmãos, e cada um ficou com 48 m². O lado do terreno, em metros, é a solução positiva de ${x}² = 144. Ele mede`, '12 m', '16 m|24 m|36 m|72 m', '3 × 48 = 144. 12 × 12 = 144.'],
    [`Uma pedra cai, e a distância percorrida, em metros, é d = 5t², com t em segundos. Para cair 80 m, ela leva`, '4 s', '5 s|8 s|16 s|40 s', '80 ÷ 5 = 16. 4 × 4 = 16.'],
    [`As soluções da equação 2${x}² = 50 são`, '5 e −5', 'só 5|só 25|25 e −25|10 e −10', `${x}² = 25. Tanto 5² quanto (−5)² são 25.`],
  ],
  10: [
    [`A figura da posição ${n} de uma sequência tem ${n}² + 1 pontos. A figura com 82 pontos ocupa a posição`, '9', '8|10|41|81', '82 − 1 = 81. 9 × 9 = 81.'],
    ['Os azulejos de uma sequência de figuras são 5, 8, 11, 14, ... O número de azulejos da 20ª figura é', '62', '59|60|65|100', '19 aumentos de 3: 19 × 3 = 57. 5 + 57 = 62.'],
  ],
  11: [
    ['Em uma sequência, cada termo, a partir do terceiro, é a soma dos dois anteriores. Os primeiros são 2 e 5. O sexto termo é', '31', '19|24|29|50', '2, 5, 7, 12, 19, 31.'],
    [`Uma dívida de R$ 1.000 segue a regra: a cada mês, soma-se 10% e pagam-se R$ 300. Depois do segundo pagamento, a dívida é de`, 'R$ 580', 'R$ 400|R$ 500|R$ 600|R$ 680', '1.000 × 1,1 − 300 = 800. 800 × 1,1 − 300 = 580.'],
  ],
  12: [
    ['Qual par de grandezas é inversamente proporcional?', 'velocidade e tempo, em uma mesma distância', 'litros e preço da gasolina|lado e perímetro do quadrado|horas e salário por hora trabalhada|idade e altura', 'Com o dobro da velocidade, o tempo cai à metade.'],
    ['Observe a tabela.' + tabela([x, '2', '4', '6'], [[y, '8', '32', '72']]) + `Sobre ${y} e ${x}, é certo dizer que`, `${y} é proporcional ao quadrado de ${x}`, `${y} é diretamente proporcional a ${x}|${y} é inversamente proporcional a ${x}|${y} é sempre 4 vezes ${x}|${y} não depende de ${x}`, '8 ÷ 4 = 2; 32 ÷ 16 = 2; 72 ÷ 36 = 2. A razão entre y e x² é sempre 2.'],
  ],
  13: [
    ['Cinco máquinas iguais produzem 600 peças em 4 horas. Oito dessas máquinas, em 6 horas, produzem', '1.440 peças', '900 peças|960 peças|1.200 peças|1.800 peças', '600 ÷ 5 ÷ 4 = 30 peças por máquina e por hora. 8 × 6 × 30 = 1.440.'],
    ['Uma ração alimenta 12 cães por 30 dias. Chegaram mais 6 cães. A mesma ração dura', '20 dias', '15 dias|24 dias|25 dias|45 dias', '12 × 30 = 360. 360 ÷ 18 = 20.'],
  ],
  14: [
    ['Um triângulo tem um lado de 8 cm entre ângulos de 40° e 60°. Outro também tem um lado de 8 cm entre ângulos de 40° e 60°. Os dois triângulos são', 'congruentes, pelo caso ângulo, lado, ângulo', 'só semelhantes, com lados diferentes|congruentes, pelo caso lado, lado, lado|diferentes, porque faltam dois lados|retângulos', 'Um lado e os dois ângulos junto a ele iguais garantem a congruência.'],
    ['Um papagaio de papel tem a forma de um losango. Suas varetas são as diagonais. Sobre as varetas, é certo que elas', 'se cruzam no meio, em ângulo reto', 'têm sempre o mesmo comprimento|são paralelas|se cruzam em ângulo de 45°|não se cruzam', 'As diagonais do losango são perpendiculares e se cortam ao meio.'],
    ['Em um paralelogramo, um ângulo mede 70°. Os outros três medem', '70°, 110° e 110°', '70°, 70° e 150°|110°, 110° e 110°|70°, 90° e 130°|20°, 70° e 200°', 'Os opostos são iguais, e os vizinhos somam 180°: 180 − 70 = 110.'],
  ],
  15: [
    ['Duas cidades vão construir um hospital à mesma distância das duas. Os locais possíveis formam', 'a mediatriz do segmento que liga as cidades', 'a bissetriz de um ângulo|uma circunferência com centro em uma delas|a estrada que liga as cidades|um triângulo equilátero', 'A mediatriz reúne os pontos à mesma distância das pontas do segmento.'],
    ['Para construir, com régua e compasso, um ângulo de 30°, pode-se', 'construir um ângulo de 60° e traçar a sua bissetriz', 'traçar a mediatriz de um segmento|construir um ângulo de 90° e traçar a sua bissetriz|traçar duas circunferências de mesmo centro|dividir um segmento em 30 partes', '60 ÷ 2 = 30. O ângulo de 60° vem do triângulo equilátero.'],
    ['Ao construir um triângulo equilátero sobre um segmento AB, traça-se a bissetriz do ângulo A. Ela forma com o lado AB um ângulo de', '30°', '15°|45°|60°|90°', 'O ângulo A mede 60°: 60 ÷ 2 = 30.'],
  ],
  16: [
    ['Um hexágono regular é construído em uma circunferência marcando-se arcos com a mesma abertura do compasso. Essa abertura é igual', 'ao raio da circunferência', 'ao diâmetro da circunferência|à metade do raio|ao comprimento da circunferência|ao dobro do diâmetro', 'O hexágono regular é formado por 6 triângulos equiláteros, e o lado é igual ao raio.'],
    ['Para desenhar um hexágono regular com esquadro e ângulo central, cada ângulo central deve medir', '60°', '45°|72°|90°|120°', '360 ÷ 6 = 60.'],
    ['Um hexágono regular foi construído em uma circunferência de 10 cm de raio. O perímetro dele é', '60 cm', '30 cm|50 cm|62,8 cm|120 cm', 'O lado é igual ao raio: 6 × 10 = 60.'],
  ],
  17: [
    ['Um poste deve ficar dentro de um terreno triangular, à mesma distância dos três lados. O ponto certo é o encontro das', 'bissetrizes', 'mediatrizes|alturas|medianas|diagonais', 'Cada ponto da bissetriz está à mesma distância dos dois lados do ângulo.'],
    ['Três casas ficam nos vértices de um triângulo. Um poço será cavado à mesma distância das três. Ele deve ficar no encontro das', 'mediatrizes', 'bissetrizes|alturas|medianas|bases', 'Cada ponto da mediatriz está à mesma distância de duas casas.'],
    ['Um cachorro está em um canto do quintal, entre dois muros que formam um ângulo de 90°. Ele anda sempre à mesma distância dos dois muros. O caminho dele forma com cada muro um ângulo de', '45°', '30°|60°|90°|180°', 'O caminho é a bissetriz: 90 ÷ 2 = 45.'],
  ],
  18: [
    ['Uma figura sofreu uma reflexão em uma reta vertical e, depois, outra reflexão na mesma reta. A figura final está', 'na posição original', 'girada 90°|de cabeça para baixo|deslocada para a direita|ampliada', 'A segunda reflexão desfaz a primeira.'],
    [`O ponto (2, 3) sofreu uma translação de 4 unidades para a direita e, depois, uma reflexão no eixo ${x}. Ele foi parar em`, '(6, −3)', '(−6, 3)|(6, 3)|(2, −7)|(−2, 3)', '2 + 4 = 6. A reflexão no eixo horizontal troca o sinal do 3.'],
  ],
  19: [
    ['Uma pizza de 40 cm de diâmetro custa R$ 60, e uma de 20 cm custa R$ 20. Comparando as áreas, a pizza maior', 'compensa, pois tem 4 vezes a área por 3 vezes o preço', 'não compensa, pois tem 2 vezes a área por 3 vezes o preço|não compensa, pois o preço é o triplo|tem o mesmo custo por área|compensa, pois tem 3 vezes a área pelo mesmo preço', 'Raios 20 e 10: 400 ÷ 100 = 4. Preço: 60 ÷ 20 = 3.'],
    ['Um jardim é um quadrado de 10 m de lado com um círculo de grama de 4 m de raio no centro. O resto é de areia. Usando 3 para π, a área de areia é', '52 m²', '48 m²|76 m²|84 m²|88 m²', '10 × 10 = 100. 3 × 4 × 4 = 48. 100 − 48 = 52.'],
  ],
  20: [
    ['Um reservatório de 2,4 m³ está cheio. Ele abastece uma casa que gasta 300 litros por dia. A água dura', '8 dias', '7 dias|12 dias|72 dias|80 dias', '2,4 × 1.000 = 2.400 litros. 2.400 ÷ 300 = 8.'],
    ['Uma caixa cúbica de 1 dm de aresta tem a capacidade de', '1 litro', '0,1 litro|10 litros|100 litros|1.000 litros', '1 dm³ é o mesmo que 1 litro.'],
  ],
  21: [
    ['Um tanque na forma de bloco retangular tem base de 2 m por 1,5 m. Foram colocados 1.800 litros de água. A altura da água é', '60 cm', '6 cm|18 cm|54 cm|90 cm', '1.800 litros são 1,8 m³. 2 × 1,5 = 3 m². 1,8 ÷ 3 = 0,6 m.'],
    ['Uma lata cilíndrica tem 10 cm de raio e 20 cm de altura. Usando 3 para π, a capacidade é', '6 litros', '0,6 litro|1,2 litro|2 litros|60 litros', '3 × 10 × 10 × 20 = 6.000 cm³, ou 6 litros.'],
  ],
  22: [
    ['Dois dados são lançados. A probabilidade de a soma ser 7 é', fr(1, 6), `${fr(1, 12)}|${fr(7, 36)}|${fr(1, 7)}|${fr(5, 36)}`, `São 6 × 6 = 36 resultados, e 6 deles somam 7: ${fr(6, 36)} = ${fr(1, 6)}.`],
    ['Uma senha de 2 algarismos diferentes é formada com 1, 2, 3, 4 e 5. A probabilidade de uma senha sorteada ser um número par é', '40%', '20%|25%|50%|60%', '5 × 4 = 20 senhas. Terminam em 2 ou 4: 2 × 4 = 8. 8 ÷ 20 = 0,4.'],
  ],
  23: [
    ['Para mostrar a participação de cada partido no total de cadeiras de uma câmara, em um único ano, o gráfico mais adequado é o de', 'setores', 'linhas|dispersão|linhas com dois eixos|área com vários anos', 'O gráfico de setores mostra as partes de um todo.'],
    ['Uma agência quer mostrar como a temperatura média variou nos 12 meses. O gráfico mais adequado é o de', 'linhas', 'setores|colunas sem ordem|setores, com 12 fatias|pictogramas de sol', 'A linha mostra a variação com o tempo.'],
  ],
  24: [
    ['A tabela mostra a altura de 40 alunos ' + FIC + '.' + tabela(['Altura (m)', 'Alunos'], [['1,40 a 1,49', 6], ['1,50 a 1,59', 14], ['1,60 a 1,69', 15], ['1,70 a 1,79', 5]]) + 'A porcentagem de alunos com 1,60 m ou mais é', '50%', '15%|20%|37,5%|87,5%', '15 + 5 = 20. 20 ÷ 40 = 0,5.'],
    ['Uma pesquisa tem 200 idades diferentes entre 10 e 59 anos. Agrupando em classes de 10 anos, o número de classes é', '5', '4|10|20|50', '10 a 19, 20 a 29, 30 a 39, 40 a 49 e 50 a 59.'],
  ],
  25: [
    ['Os salários de uma loja, em reais, são 1.500, 1.500, 1.600, 1.800 e 8.600. A medida que melhor representa o salário típico é', 'a mediana, de R$ 1.600', 'a média, de R$ 3.000|a amplitude, de R$ 7.100|o maior salário, de R$ 8.600|a média, de R$ 1.600', 'O salário de 8.600 puxa a média: 15.000 ÷ 5 = 3.000. A mediana é o valor do meio.'],
    ['Um time marcou, em 6 jogos: 0, 2, 1, 2, 4 e 3 gols. A média, a mediana e a moda são, nesta ordem,', '2, 2 e 2', '2, 1,5 e 2|2,4, 2 e 2|2, 2 e 4|3, 2 e 1', '0 + 2 + 1 + 2 + 4 + 3 = 12. 12 ÷ 6 = 2. Em ordem: 0, 1, 2, 2, 3, 4.'],
  ],
  26: [
    ['Uma fábrica testa uma peça a cada 100 que saem da máquina. Essa amostra é', 'sistemática', 'casual simples|estratificada|censitária|feita por sorteio', 'A escolha segue um intervalo fixo.'],
    ['Uma escola tem 300 alunos no Fundamental e 200 no Médio. Para uma amostra estratificada de 50 alunos, devem ser sorteados', '30 do Fundamental e 20 do Médio', '25 do Fundamental e 25 do Médio|50 do Fundamental|20 do Fundamental e 30 do Médio|40 do Fundamental e 10 do Médio', '50 ÷ 500 = 0,1. 0,1 × 300 = 30 e 0,1 × 200 = 20.'],
    ['Os nomes de todos os 800 moradores foram postos em uma urna, e 40 foram sorteados. Essa amostra é', 'casual simples', 'sistemática|estratificada|censitária|escolhida por conveniência', 'Todos têm a mesma chance de ser sorteados.'],
  ],
  27: [
    ['Um site perguntou aos seus visitantes se eles usam a internet todos os dias, e 98% disseram que sim. Não se pode concluir que 98% da população usa a internet todo dia porque', 'só responderam pessoas que já usam a internet', 'a porcentagem não é um número inteiro|toda pesquisa precisa ouvir a população inteira|a pergunta tem só duas respostas|98% é um valor alto demais para uma pesquisa', 'A amostra não representa quem não usa a internet.'],
    ['Um relatório informa: “foram ouvidos 500 jovens, e 65% praticam esporte”. O número de jovens ouvidos que NÃO praticam esporte é', '175', '35|65|325|435', '100 − 65 = 35%. 0,35 × 500 = 175.'],
    ['Um grupo vai pesquisar o tempo de sono dos alunos de uma escola com 6 turmas. A amostra que melhor representa a escola é', '10 alunos sorteados em cada turma', '60 alunos da turma mais nova|os 60 primeiros a chegar|60 alunos amigos do grupo|60 alunos que dormiram na aula', 'O sorteio em cada turma inclui todas as idades.'],
  ],
}

const enemF9 = {
  '01': [
    ['Um quadrado tem 1 m de lado. Um aluno tentou escrever a medida da diagonal como uma fração de números inteiros. Isso não é possível porque a medida é', `${rz(2)}, um número irracional`, `1,41, um número exato|${rz(4)}, um número inteiro|1,5, um número racional|2, um número par`, 'Por Pitágoras, d² = 1 + 1 = 2.'],
    ['Qual destes números é irracional?', rz(10), `${rz(9)}|0,333...|${fr(22, 7)}|2,5`, '10 não é um quadrado perfeito. As outras opções podem ser escritas como fração.'],
    ['Um segmento mede 3 cm e outro mede 7 cm. Usando como unidade um segmento de 1 cm, os dois têm medida inteira. Eles são', 'comensuráveis', 'incomensuráveis|irracionais|iguais|proporcionais a π', 'Há uma unidade que cabe um número inteiro de vezes nos dois.'],
  ],
  '02': [
    [`Na reta numérica, ${rz(20)} fica entre`, '4 e 5', '3 e 4|5 e 6|9 e 10|10 e 20', '4 × 4 = 16 e 5 × 5 = 25.'],
    [`Um quadrado tem 50 cm² de área. A melhor aproximação para o lado é`, '7,1 cm', '5,0 cm|6,5 cm|12,5 cm|25,0 cm', '7,1 × 7,1 = 50,41, bem perto de 50.'],
    [`Colocando em ordem crescente os números π, ${rz(8)} e 3, obtém-se`, `${rz(8)}, 3, π`, `3, ${rz(8)}, π|π, 3, ${rz(8)}|3, π, ${rz(8)}|${rz(8)}, π, 3`, 'A raiz de 8 é menor que a de 9, que é 3. E π é cerca de 3,14.'],
  ],
  '03': [
    [`O valor de ${pw(27, fr(2, 3))} é`, '9', '3|6|18|81', 'A raiz cúbica de 27 é 3, e 3 × 3 = 9.'],
    [`A expressão ${pw(5, fr(1, 2))} × ${pw(5, fr(1, 2))} é igual a`, '5', `${rz(10)}|${pw(5, fr(1, 4))}|10|25`, 'Somando os expoentes, 0,5 + 0,5 = 1.'],
  ],
  '04': [
    [`Um grão de areia tem ${pw(10, -3)} g. Um saco de 20 kg tem cerca de`, `2 × ${pw(10, 7)} grãos`, `2 × ${pw(10, 1)} grãos|2 × ${pw(10, 4)} grãos|2 × ${pw(10, 5)} grãos|2 × ${pw(10, 9)} grãos`, '20 kg são 20.000 g. 20.000 ÷ 0,001 = 20.000.000.'],
    [`O volume de um disco rígido é de 2 × ${pw(10, 12)} bytes, e cada foto ocupa 5 × ${pw(10, 6)} bytes. Cabem no disco`, '400 mil fotos', '4 mil fotos|40 mil fotos|2,5 milhões de fotos|4 milhões de fotos', '2.000.000 ÷ 5 = 400.000, pois 2 × 10¹² tem 2 milhões de vezes 10⁶.'],
  ],
  '05': [
    ['O preço de um produto teve dois aumentos seguidos de 20%. O aumento total foi de', '44%', '20%|40%|42%|400%', '1,2 × 1,2 = 1,44.'],
    ['Uma loja deu desconto de 30% e, sobre o preço já reduzido, mais 10% para quem paga à vista. Quem paga à vista tem desconto total de', '37%', '33%|40%|63%|70%', '0,7 × 0,9 = 0,63. 100 − 63 = 37.'],
  ],
  '06': [
    ['O gráfico mostra a altura de uma vela acesa em função do tempo.' + graf({ x: [0, 10, 2], y: [0, 20, 5], ex: 'tempo (h)', ey: 'altura (cm)', f: [[(v) => 20 - 2 * v, 0, 10]] }) + 'Depois de 7 horas, a altura da vela é', '6 cm', '3 cm|7 cm|13 cm|14 cm', 'Ela perde 20 ÷ 10 = 2 cm por hora. 20 − 14 = 6.'],
    [`Um plano de internet cobra R$ 40 fixos e R$ 5 por gigabyte. O valor V, em função do número ${x} de gigabytes, e o consumo de quem pagou R$ 75 são`, `V = 40 + 5${x} e 7 gigabytes`, `V = 45${x} e 2 gigabytes|V = 5 + 40${x} e 7 gigabytes|V = 40 + 5${x} e 15 gigabytes|V = 40${x} + 5 e 2 gigabytes`, '75 − 40 = 35. 35 ÷ 5 = 7.'],
  ],
  '07': [
    ['Um município tem 90.000 habitantes e 450 km² de área. A densidade demográfica é de', '200 habitantes por km²', '0,005 habitante por km²|20 habitantes por km²|450 habitantes por km²|2.000 habitantes por km²', '90.000 ÷ 450 = 200.'],
    ['Um carro percorre 270 km em 3 horas e 45 minutos, com 22,5 litros de combustível. A velocidade média e o consumo médio são', '72 km/h e 12 km/L', '78 km/h e 12 km/L|72 km/h e 10 km/L|90 km/h e 12 km/L|60 km/h e 22,5 km/L', '3h45 são 3,75 h: 270 ÷ 3,75 = 72. 270 ÷ 22,5 = 12.'],
  ],
  '08': [
    ['Três sócios investiram R$ 20 mil, R$ 30 mil e R$ 50 mil. Um lucro de R$ 18 mil será dividido em partes proporcionais. O maior sócio recebe', 'R$ 9.000', 'R$ 3.600|R$ 5.400|R$ 6.000|R$ 10.000', '20 + 30 + 50 = 100. 50 ÷ 100 = 0,5. 0,5 × 18.000 = 9.000.'],
    ['Oito operários constroem 200 m de muro em 10 dias. Para construir 300 m em 6 dias, no mesmo ritmo, são necessários', '20 operários', '7 operários|12 operários|16 operários|25 operários', '200 ÷ 8 ÷ 10 = 2,5 m por operário por dia. 300 ÷ 6 ÷ 2,5 = 20.'],
  ],
  '09': [
    ['Um terreno retangular tem 5 m a mais no comprimento do que na largura, e a sua área é de 84 m². A largura mede', '7 m', '5 m|6 m|12 m|14 m', 'x(x + 5) = 84. Com x = 7: 7 × 12 = 84.'],
    [`A expressão ${x}² − 9, fatorada, é`, `(${x} + 3)(${x} − 3)`, `(${x} − 3)²|(${x} + 9)(${x} − 1)|(${x} + 3)²|${x}(${x} − 9)`, `(${x} + 3)(${x} − 3) = ${x}² − 3${x} + 3${x} − 9.`],
  ],
  10: [
    ['Duas paralelas r e s são cortadas por t.' + paralelas(70, { 1: 'a', 5: 'b' }) + 'Para provar que a = b, usa-se o fato de que os ângulos a e b são', 'correspondentes', 'suplementares|complementares|opostos pelo vértice|alternos externos', 'Estão na mesma posição em relação às paralelas e à transversal.'],
    ['Por um vértice de um triângulo, traçou-se uma paralela ao lado oposto. Os três ângulos formados junto a essa reta são iguais aos ângulos do triângulo. Isso prova que a soma deles é', '180°', '90°|270°|360°|540°', 'Os três ângulos juntos formam meia-volta.'],
    ['Em um poste, dois fios paralelos são cortados por um cabo. Um ângulo colateral interno mede o dobro do outro. O menor mede', '60°', '45°|90°|100°|120°', 'Os colaterais internos somam 180°: 180 ÷ 3 = 60.'],
  ],
  11: [
    ['Um arco de circunferência mede 80°. O ângulo inscrito que enxerga esse arco mede', '40°', '20°|80°|100°|160°', 'O ângulo inscrito é a metade do arco: 80 ÷ 2 = 40.'],
    ['Um triângulo está inscrito em uma circunferência, e um dos seus lados é o diâmetro. O ângulo oposto a esse lado mede', '90°', '30°|45°|60°|180°', 'O diâmetro determina um arco de 180°: 180 ÷ 2 = 90.'],
  ],
  12: [
    ['Um poste de 6 m projeta uma sombra de 4 m. No mesmo instante, um prédio projeta uma sombra de 18 m. A altura do prédio é', '27 m', '12 m|20 m|24 m|36 m', '6 ÷ 4 = 1,5. 18 × 1,5 = 27.'],
    ['Dois triângulos são semelhantes, com razão 3 entre os lados. Se o menor tem 5 cm² de área, o maior tem', '45 cm²', '8 cm²|15 cm²|25 cm²|125 cm²', 'A razão entre as áreas é 3 × 3 = 9. 9 × 5 = 45.'],
  ],
  13: [
    ['Em um triângulo retângulo, a altura relativa à hipotenusa a divide em partes de 4 cm e 9 cm. Essa altura mede', '6 cm', '5 cm|6,5 cm|13 cm|36 cm', 'h² = 4 × 9 = 36. 6 × 6 = 36.'],
    ['Um triângulo retângulo tem catetos de 6 cm e 8 cm. A altura relativa à hipotenusa mede', '4,8 cm', '2,4 cm|5 cm|7 cm|10 cm', 'A hipotenusa mede 10. 6 × 8 = 48 e 48 ÷ 10 = 4,8.'],
    ['No triângulo retângulo de hipotenusa 25 cm, a projeção de um cateto sobre ela mede 9 cm. Esse cateto mede', '15 cm', '12 cm|16 cm|17 cm|20 cm', 'O quadrado do cateto é 25 × 9 = 225. 15 × 15 = 225.'],
  ],
  14: [
    ['Uma escada está apoiada em uma parede.' + trirr('5 m', '12 m', '?', 60, 120) + 'O comprimento da escada é', '13 m', '7 m|15 m|17 m|60 m', '5 × 5 + 12 × 12 = 169. 13 × 13 = 169.'],
    ['Uma tela de TV retangular tem 80 cm de largura e 60 cm de altura. A diagonal mede', '100 cm', '70 cm|120 cm|140 cm|480 cm', '80 × 80 + 60 × 60 = 10.000. 100 × 100 = 10.000.'],
  ],
  15: [
    ['Um algoritmo constrói um polígono regular: trace uma circunferência; marque o centro; repita N vezes: marque um ponto na circunferência e gire 360° ÷ N. Para N = 8, cada giro é de', '45°', '8°|60°|72°|135°', '360 ÷ 8 = 45.'],
    ['Para construir um quadrado inscrito em uma circunferência com régua e compasso, basta traçar', 'dois diâmetros perpendiculares e unir as pontas', 'um diâmetro e unir as pontas ao centro|três raios com ângulos de 120°|quatro arcos com abertura igual ao raio|duas cordas paralelas quaisquer', 'As pontas dos dois diâmetros dividem a circunferência em 4 partes iguais.'],
    ['Um fluxograma desenha um polígono regular repetindo “ande 3 cm; gire o ângulo externo” até fechar. O contorno teve 36 cm. O ângulo externo usado foi de', '30°', '12°|36°|45°|150°', '36 ÷ 3 = 12 lados. 360 ÷ 12 = 30.'],
  ],
  16: [
    ['No plano cartesiano de um mapa, em km, duas cidades estão em (1, 2) e (7, 10). A distância em linha reta entre elas é', '10 km', '6 km|8 km|14 km|100 km', '7 − 1 = 6 e 10 − 2 = 8. 6 × 6 + 8 × 8 = 100. 10 × 10 = 100.'],
    ['Um posto será construído no ponto médio entre (−2, 5) e (8, 1). As coordenadas do posto são', '(3, 3)', '(5, 2)|(6, 6)|(5, −2)|(3, 2)', '−2 + 8 = 6 e 6 ÷ 2 = 3. 5 + 1 = 6 e 6 ÷ 2 = 3.'],
  ],
  17: [
    ['Um cone está apoiado sobre a base. A vista de frente e a vista de cima são, nesta ordem,', 'um triângulo e um círculo', 'um círculo e um triângulo|dois triângulos|dois círculos|um triângulo e um quadrado', 'De frente se vê o contorno triangular, e de cima, o círculo da base.'],
    ['Uma pilha tem 3 cubos em fila no chão e 1 cubo sobre o do meio. A vista de cima mostra', '3 quadrados em fila', '4 quadrados em fila|1 quadrado|2 quadrados, um sobre o outro|4 quadrados formando um T', 'De cima, o cubo mais alto cobre o do meio: aparecem só 3 quadrados.'],
  ],
  18: [
    [`Um nanômetro é ${pw(10, -9)} m. Um vírus de 100 nanômetros mede, em metro,`, pw(10, -7), `${pw(10, -11)}|${pw(10, -9)}|${pw(10, -8)}|${pw(10, -2)}`, '100 é 10². Somando os expoentes: 2 − 9 = −7.'],
    [`A luz percorre 3 × ${pw(10, 5)} km por segundo. Em 5 minutos, ela percorre`, `9 × ${pw(10, 7)} km`, `1,5 × ${pw(10, 6)} km|9 × ${pw(10, 5)} km|9 × ${pw(10, 6)} km|1,5 × ${pw(10, 7)} km`, '5 minutos são 300 s. 300.000 × 300 = 90.000.000.'],
  ],
  19: [
    ['Um silo cilíndrico tem 4 m de diâmetro e 10 m de altura. Usando 3 para π, o volume é', '120 m³', '60 m³|80 m³|240 m³|480 m³', 'O raio é 2 m. 3 × 2 × 2 × 10 = 120.'],
    ['Um prisma tem como base um triângulo retângulo de catetos 3 cm e 4 cm e tem altura de 10 cm. O volume é', '60 cm³', '17 cm³|40 cm³|70 cm³|120 cm³', '3 × 4 ÷ 2 = 6. 6 × 10 = 60.'],
  ],
  20: [
    ['Uma urna tem 3 bolas vermelhas e 2 azuis. Duas bolas são retiradas, uma depois da outra, sem devolver a primeira. A probabilidade de as duas serem vermelhas é', '30%', '24%|36%|50%|60%', `${fr(3, 5)} × ${fr(2, 4)} = ${fr(6, 20)}. 6 ÷ 20 = 0,3.`],
    ['Um atleta acerta 80% dos lances livres, e um lance não influencia o outro. A probabilidade de ele errar dois lances seguidos é', '4%', '16%|20%|40%|64%', '0,2 × 0,2 = 0,04.'],
  ],
  21: [
    ['Um anúncio mostra as vendas de dois anos em colunas: 98 e 100 mil unidades. A coluna do segundo ano tem o triplo da altura da primeira. O leitor pode ser enganado porque o eixo vertical', 'provavelmente não começa no zero', 'está na vertical|começa no zero|tem números inteiros|está sem cor', 'De 98 para 100 o aumento é de cerca de 2%. A altura só triplica se o eixo começar perto de 98.'],
    ['Um gráfico de setores de uma revista traz as fatias 45%, 35% e 30%. O erro do gráfico é que', 'a soma das partes passa de 100%', 'há só três fatias|a maior fatia é menor que 50%|faltam os números inteiros|as fatias deveriam ser iguais', '45 + 35 + 30 = 110.'],
    ['Para mostrar que a produção dobrou, um jornal desenhou uma caixa com o dobro da largura e o dobro da altura. O desenho exagera porque a área ficou', '4 vezes maior', '2 vezes maior|3 vezes maior|8 vezes maior|do mesmo tamanho', '2 × 2 = 4.'],
  ],
  22: [
    ['A tabela mostra as exportações de um país ' + FIC + '.' + tabela(['Ano', '2021', '2022', '2023', '2024'], [['Bilhões de dólares', 40, 52, 47, 61]]) + 'Para destacar a tendência ao longo dos anos, o gráfico mais adequado é o de', 'linhas', 'setores|setores, um para cada ano|pictogramas sem escala|dispersão entre países', 'A linha mostra subidas e descidas com o tempo.'],
    ['Um relatório tem a média de cada turma e quer mostrar qual delas foi melhor. O gráfico de colunas foi escolhido em vez do de setores porque as médias', 'não são partes de um mesmo total', 'são sempre números inteiros|são sempre iguais|não podem ser comparadas|somam 100%', 'O gráfico de setores serve para partes de um todo.'],
  ],
  23: [
    ['Alunos querem pesquisar os hábitos de leitura dos jovens da cidade. Eles ouviram só quem estava na biblioteca. O principal problema da pesquisa é que', 'a amostra não representa todos os jovens', 'foram ouvidas pessoas demais|a biblioteca é um lugar silencioso|a pergunta é sobre leitura|os jovens sabem ler', 'Quem vai à biblioteca tende a ler mais do que os outros.'],
    ['Uma pesquisa com 250 pessoas mostrou que 90 usam bicicleta. No bairro há 6.000 moradores. A estimativa de moradores que usam bicicleta é', '2.160', '90|1.600|2.400|5.750', '90 ÷ 250 = 0,36. 0,36 × 6.000 = 2.160.'],
    ['Em um relatório de pesquisa, a parte que explica como as pessoas foram escolhidas e quais perguntas foram feitas é', 'a metodologia', 'a conclusão|o título|a capa|a lista de autores', 'A metodologia descreve como a pesquisa foi feita.'],
  ],
}
const doAno = (ano, o) => Object.fromEntries(Object.entries(o).map(([k, q]) => [`EF0${ano}MA${k}`, q]))
export default { ...doAno(7, enemF7), ...doAno(8, enemF8), ...doAno(9, enemF9) }
