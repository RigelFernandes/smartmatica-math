// Questões no padrão do ENEM criadas para o 4º, o 5º e o 6º ano do Ensino Fundamental.
// Cada questão = [enunciado, resposta certa, 'errada|errada|errada|errada', resolução]
import { fr, tabela, reta, malha, barra, plano, svg, ln, tx } from '../exercicios/base.mjs'
import { dinheiro, digital, forma, esp, bloco, planif, mapa, barras, setores, regular, trig, trirr, des, FIC } from '../exercicios/comum.mjs'
import { graf } from '../exercicios/medio1.mjs'
const it = (s) => `<i class="v">${s}</i>`
const x = it('x')
const lado = (...l) => `<div class="figs">${l.join('')}</div>`
const cod = (...l) => `<div class="cod">${l.join('\n')}</div>`
/** ângulo de g graus com o vértice à esquerda */
const ang = (g, rot = '') => { const r = (g * Math.PI) / 180, a = 90, y = 14 + a * Math.sin(Math.min(r, Math.PI / 2)), x0 = 14 + Math.max(0, -a * Math.cos(r)), m = r / 2; return svg(x0 + a + 14, y + 12, ln(x0, y, x0 + a, y) + ln(x0, y, x0 + a * Math.cos(r), y - a * Math.sin(r)) + `<path d="M${x0 + 20} ${y}A20 20 0 0 0 ${x0 + 20 * Math.cos(r)} ${y - 20 * Math.sin(r)}" fill="none" stroke="#1c1c1c"/>` + tx(x0 + 38 * Math.cos(m), y - 38 * Math.sin(m) + 4, rot, 'class="p b"')) }

const enemF4 = {
  '01': [
    ['O estádio de uma cidade recebeu trinta e cinco mil e sessenta torcedores. No placar, esse número aparece como', '35.060', '3.560|35.006|35.600|350.060', 'Trinta e cinco mil é 35.000. 35.000 + 60 = 35.060.'],
    ['A tabela mostra a população de cinco municípios ' + FIC + '.' + tabela(['Município', 'Habitantes'], [['P', '48.920'], ['Q', '49.208'], ['R', '48.290'], ['S', '49.028'], ['T', '48.902']]) + 'Em ordem crescente de população, o terceiro município é', 'P', 'Q|R|S|T', '48.290 (R), 48.902 (T), 48.920 (P), 49.028 (S), 49.208 (Q).'],
  ],
  '02': [
    ['O número 52.407 pode ser escrito como', '5 × 10.000 + 2 × 1.000 + 4 × 100 + 7', '5 × 1.000 + 2 × 100 + 4 × 10 + 7|5 × 10.000 + 2 × 1.000 + 4 × 10 + 7|5 × 10.000 + 2 × 100 + 4 × 10 + 7|52 × 1.000 + 47', '50.000 + 2.000 + 400 + 7 = 52.407.'],
    ['Um banco recebeu 6 pacotes com 1.000 moedas, 13 rolos com 100 moedas e 5 moedas soltas. O total de moedas é', '7.305', '6.135|6.305|7.035|61.305', '6.000 + 1.300 + 5 = 7.305.'],
    ['Quantas notas de R$ 100 são necessárias para formar R$ 24.000?', '240', '24|204|2.400|24.000', '24.000 ÷ 100 = 240.'],
  ],
  '03': [
    ['Uma campanha quer juntar 10.000 garrafas. Foram entregues 3.450 em maio e 4.275 em junho. Ainda faltam', '2.275 garrafas', '1.275 garrafas|2.725 garrafas|3.275 garrafas|7.725 garrafas', '3.450 + 4.275 = 7.725. 10.000 − 7.725 = 2.275.'],
    ['O marcador de um carro indicava 28.640 km antes da viagem e 29.115 km depois. A viagem teve', '475 km', '375 km|525 km|585 km|1.475 km', '29.115 − 28.640 = 475.'],
  ],
  '04': [
    ['Uma pessoa sabe que 24 × 15 = 360. Sem fazer outra conta, ela descobre que 360 ÷ 15 é', '24', '15|25|34|345', 'A divisão desfaz a multiplicação: 360 ÷ 15 = 24.'],
    ['Para conferir a conta 802 − 357 = 445, basta verificar se', '445 + 357 = 802', '802 + 357 = 445|445 − 357 = 802|802 + 445 = 357|445 × 357 = 802', 'A adição desfaz a subtração: 445 + 357 = 802.'],
    ['Uma caixa registrou 8 × 25 = 200. Usando esse resultado, 16 × 25 é igual a', '400', '208|225|250|2.000', '16 é o dobro de 8: 2 × 200 = 400.'],
  ],
  '05': [
    ['Para calcular 4 × 37 × 25 de cabeça, o melhor começo é', '4 × 25 = 100', '4 × 37 = 148|37 × 25 = 925|4 + 25 = 29|37 + 25 = 62', 'A ordem não altera o produto. Com 100, basta fazer 100 × 37 = 3.700.'],
    ['Qual conta tem o mesmo resultado de 12 × 99?', '12 × 100 − 12', '12 × 100 + 12|12 × 100 − 1|12 × 90 + 9|12 + 99', '99 é 100 − 1. Então 12 × 99 = 1.200 − 12 = 1.188.'],
    ['Um salão tem 6 filas com 40 cadeiras azuis e 6 filas com 10 cadeiras brancas. O total de cadeiras é dado por', '6 × (40 + 10)', '6 × 40 + 10|6 + 40 + 10|(6 + 40) × 10|6 × 40 × 10', '6 × 40 + 6 × 10 = 6 × 50 = 300.'],
  ],
  '06': [
    ['Um prédio tem 12 andares, com 8 apartamentos em cada andar. Em cada apartamento há 2 varandas. O número de varandas é', '192', '96|104|160|196', '12 × 8 = 96 e 96 × 2 = 192.'],
    ['Três ingressos de cinema custam R$ 54. Pelo mesmo preço unitário, 7 ingressos custam', 'R$ 126', 'R$ 58|R$ 108|R$ 162|R$ 378', '54 ÷ 3 = 18. 7 × 18 = 126.'],
  ],
  '07': [
    ['Uma escola vai levar 250 alunos a um museu em ônibus de 42 lugares. O número mínimo de ônibus é', '6', '5|7|8|42', '250 ÷ 42 dá 5 e sobram 40 alunos. É preciso mais um ônibus: 5 + 1 = 6.'],
    ['Uma doceira fez 384 brigadeiros e colocou 16 em cada caixa. Quantas caixas ela encheu?', '24', '14|22|26|34', '384 ÷ 16 = 24.'],
  ],
  '08': [
    ['Uma lanchonete oferece 4 tipos de sanduíche e 3 tipos de suco. De quantas maneiras se pode escolher um sanduíche e um suco?', '12', '4|7|9|24', '4 × 3 = 12.'],
    ['Com os algarismos 1, 5 e 8, sem repetir, quantos números de dois algarismos podem ser formados?', '6', '3|5|8|9', '15, 18, 51, 58, 81 e 85.'],
  ],
  '09': [
    ['A figura representa uma jarra de 1 litro, com a parte escura cheia de suco.' + barra(1, 4) + 'A fração do litro que tem suco é', fr(1, 4), `${fr(1, 2)}|${fr(1, 3)}|${fr(1, 5)}|${fr(1, 10)}`, 'São 4 partes iguais, e 1 está cheia.'],
    ['Entre as frações abaixo, a maior é', fr(1, 2), `${fr(1, 3)}|${fr(1, 4)}|${fr(1, 5)}|${fr(1, 10)}`, 'Quanto menos partes, maior é cada uma. Com 2 partes, cada uma é a maior.'],
    ['Um centavo é que fração do real?', fr(1, 100), `${fr(1, 2)}|${fr(1, 5)}|${fr(1, 10)}|${fr(1, 4)}`, '1 real tem 100 centavos. Um centavo é uma parte em 100.'],
  ],
  10: [
    ['Uma fruta custa R$ 0,75. Esse valor corresponde a', '7 décimos e 5 centésimos de real', '7 reais e 5 centavos|75 décimos de real|7 centésimos e 5 décimos de real|75 reais', 'R$ 0,75 são 75 centavos: 7 moedas de 10 centavos (décimos) e 5 de 1 centavo (centésimos).'],
    ['Quatro preços foram anotados: R$ 3,08, R$ 3,80, R$ 3,18 e R$ 3,81. O menor é', 'R$ 3,08', 'R$ 3,80|R$ 3,18|R$ 3,81|R$ 3,88', 'Todos têm 3 reais. O 3,08 tem zero décimos.'],
  ],
  11: [
    ['Uma luz pisca de 8 em 8 segundos. A primeira piscada foi aos 8 segundos. Em qual destes instantes ela também pisca?', 'aos 56 segundos', 'aos 50 segundos|aos 54 segundos|aos 60 segundos|aos 62 segundos', 'Ela pisca nos múltiplos de 8, e 7 × 8 = 56.'],
    ['Na sequência dos múltiplos de 6 (6, 12, 18, ...), o décimo número é', '60', '16|54|66|106', '10 × 6 = 60.'],
  ],
  12: [
    ['Os dias de um mês foram numerados. O dia 1 caiu em um sábado. Que dia da semana é o dia 22?', 'sábado', 'domingo|segunda-feira|quinta-feira|sexta-feira', '1, 8, 15 e 22 têm resto 1 na divisão por 7: caem no mesmo dia da semana.'],
    ['Qual grupo tem só números que deixam resto 2 na divisão por 5?', '7, 12, 27', '5, 10, 25|2, 5, 8|7, 14, 21|12, 15, 22', '7 = 5 + 2; 12 = 10 + 2; 27 = 25 + 2.'],
  ],
  13: [
    ['Pensei em um número, somei 48 e obtive 130. O número em que pensei é', '82', '72|92|172|178', '130 − 48 = 82.'],
    ['Um número foi multiplicado por 7, e o resultado foi 98. Para voltar ao número, é preciso', 'dividir 98 por 7', 'multiplicar 98 por 7|somar 7 a 98|subtrair 7 de 98|dividir 7 por 98', 'A divisão desfaz a multiplicação: 98 ÷ 7 = 14.'],
    ['Uma torneira despejou 36 litros em um tanque, que ficou com 90 litros. Depois, a água foi dividida igualmente em 6 baldes. Antes da torneira, o tanque tinha', '54 litros', '15 litros|46 litros|84 litros|126 litros', '90 − 36 = 54. A parte dos baldes não muda essa resposta.'],
  ],
  14: [
    ['Uma balança está equilibrada, com 5 kg de cada lado. Para continuar equilibrada, quem põe 2 kg em um lado deve', 'pôr 2 kg no outro lado', 'tirar 2 kg do outro lado|pôr 5 kg no outro lado|pôr 4 kg no outro lado|não mexer no outro lado', '5 + 2 = 7 dos dois lados.'],
    ['Sabendo que 18 + 7 = 25, qual igualdade também é verdadeira?', '18 + 7 − 5 = 25 − 5', '18 + 7 − 5 = 25|18 + 7 = 25 − 5|18 + 7 + 5 = 25|18 + 7 − 5 = 25 + 5', 'Tirando 5 dos dois lados, a igualdade continua: 20 = 20.'],
    ['Dois irmãos têm a mesma quantia. Cada um gasta R$ 12 e depois ganha R$ 20. No fim, eles', 'continuam com quantias iguais', 'ficam com quantias diferentes|ficam sem dinheiro|têm R$ 8 cada um|têm R$ 32 cada um', 'As mesmas mudanças dos dois lados mantêm a igualdade.'],
  ],
  15: [
    ['Que número torna verdadeira a igualdade 35 + __ = 60?', '25', '15|30|35|95', '60 − 35 = 25.'],
    ['Seis caixas têm a mesma quantidade de livros e 72 livros ao todo: 6 × __ = 72. Em cada caixa há', '12 livros', '11 livros|13 livros|66 livros|78 livros', '72 ÷ 6 = 12.'],
    ['Que número torna verdadeira a igualdade 80 − __ = 20 + 15?', '45', '35|50|60|65', '20 + 15 = 35. 80 − 35 = 45.'],
  ],
  16: [
    ['O mapa mostra parte de um bairro.' + mapa(5, 4, [{ x: 0, y: 0, t: 'casa' }, { x: 4, y: 0, t: 'feira' }, { x: 2, y: 2, t: 'banco' }, { x: 4, y: 3, t: 'clube' }]) + 'Quem sai do banco, anda 2 quadrados para a direita e 1 para cima chega', 'ao clube', 'à feira|à casa|ao banco|à saída do mapa', 'O banco está em C3. Dois à direita: E3. Um para cima: E4, onde fica o clube.'],
    ['Um drone está em B2. Ele anda 3 quadrados para a direita, 2 para cima e 1 para a esquerda. Ele para em', 'D4', 'B4|C3|D2|E4', 'B2 vai para E2, depois para E4 e, por fim, para D4.'],
  ],
  17: [
    ['Ao montar esta planificação, obtém-se um' + planif('prisma', 3), 'prisma de base triangular', 'prisma de base quadrada|cubo|cilindro|cone', 'São 2 triângulos (as bases) e 3 retângulos (os lados).'],
    ['Uma caixa de presente tem a forma de uma pirâmide de base quadrada. Quantas arestas ela tem?', '8', '4|5|6|12', 'São 4 arestas na base e 4 que sobem até a ponta: 4 + 4 = 8.'],
  ],
  18: [
    ['Qual destas figuras tem quatro ângulos retos?', 'retângulo', 'triângulo|trapézio|losango|hexágono', 'O retângulo tem 4 cantos retos.'],
    ['Às 3 horas em ponto, os ponteiros do relógio formam um ângulo', 'reto', 'menor que o reto|maior que o reto|de uma volta inteira|que não se pode ver', 'O ponteiro das horas está no 3 e o dos minutos, no 12: um quarto de volta.'],
    ['Quantos ângulos retos há neste triângulo?' + trirr('', '', ''), '1', '0|2|3|4', 'Só o canto marcado com o quadradinho é reto.'],
  ],
  19: [
    ['Qual destas letras maiúsculas tem um eixo de simetria vertical?', 'A', 'F|G|L|P', 'Dobrando o A ao meio na vertical, os dois lados coincidem.'],
    ['Um quadrado tem quantos eixos de simetria?', '4', '1|2|3|8', 'São 2 pelos meios dos lados e 2 pelas diagonais: 2 + 2 = 4.'],
    ['Uma figura foi refletida em um espelho e gerou a sua imagem. Em relação à figura, a imagem tem', 'a mesma forma e o mesmo tamanho', 'a mesma forma e o dobro do tamanho|a metade do tamanho|outra forma|mais lados', 'A reflexão não muda a forma nem o tamanho.'],
  ],
  20: [
    ['Um terreno retangular tem 25 m de frente e 40 m de fundo. Para cercá-lo com uma volta de arame, são necessários', '130 m de arame', '65 m de arame|90 m de arame|105 m de arame|1.000 m de arame', '25 + 40 + 25 + 40 = 130.'],
    ['Um elevador leva no máximo 600 kg. Já entraram 7 pessoas com 70 kg cada uma. Ainda pode entrar, no máximo,', '110 kg', '10 kg|90 kg|120 kg|490 kg', '7 × 70 = 490. 600 − 490 = 110.'],
    ['Uma garrafa de 2 litros de suco enche copos de 250 mL. Quantos copos ela enche?', '8', '4|6|10|20', '2 litros são 2.000 mL. 2.000 ÷ 250 = 8.'],
  ],
  21: [
    ['Cada quadradinho da malha tem 1 cm² de área.' + malha(9, 6, [[[1, 1], [7, 1], [7, 3], [4, 3], [4, 5], [1, 5]]]) + 'A área da figura, em cm², é', '18', '12|16|20|24', 'Parte de cima: 6 × 2 = 12. Parte de baixo: 3 × 2 = 6. 12 + 6 = 18.'],
    ['Observe a malha.' + malha(8, 5, [[[1, 4], [7, 4], [4, 1]]]) + 'A área do triângulo, em quadradinhos, é', '9', '6|12|15|18', 'São 6 quadradinhos inteiros e 6 metades, que valem 3: 6 + 3 = 9.'],
    ['Um piso retangular foi coberto por 9 fileiras de 14 lajotas quadradas de 1 m² cada uma. Um tapete cobre 26 m² desse piso. Quantos m² ficam descobertos?', '100', '23|46|126|152', '9 × 14 = 126. 126 − 26 = 100.'],
  ],
  22: [
    ['Um corredor largou às 7h45 e terminou a prova às 9h10. O tempo de prova foi de', '1h25', '1h15|1h35|2h15|2h25', 'Das 7h45 às 8h45 passa 1 hora. Até as 9h10, mais 25 minutos.'],
    ['Uma música tem 3 minutos e 20 segundos. Em segundos, ela tem', '200', '180|320|340|3.020', '3 × 60 = 180. 180 + 20 = 200.'],
  ],
  23: [
    ['Às 6 horas, o termômetro marcava 14 °C. Ao meio-dia, marcava 27 °C. A temperatura subiu', '13 °C', '7 °C|12 °C|23 °C|41 °C', '27 − 14 = 13.'],
    ['Em qual destas situações a temperatura fica mais perto de 100 °C?', 'água fervendo na panela', 'gelo no congelador|banho morno|corpo de uma pessoa saudável|sorvete na taça', 'A água ferve a cerca de 100 °C no nível do mar.'],
  ],
  24: [
    ['O gráfico mostra a temperatura máxima de cinco dias ' + FIC + '.' + barras('Temperatura máxima', ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'], [28, 31, 26, 24, 30], '°C', 'dia') + 'Entre qual dia e o dia seguinte houve a maior mudança?', 'quinta e sexta', 'segunda e terça|terça e quarta|quarta e quinta|segunda e sexta', 'Mudanças: 3, 5, 2 e 6. A maior é de 24 para 30: 30 − 24 = 6.'],
    ['Em um dia, a temperatura mínima foi de 12 °C e a máxima foi de 25 °C. No dia seguinte, a mínima subiu 3 °C e a máxima caiu 2 °C. No segundo dia, a diferença entre a máxima e a mínima foi de', '8 °C', '5 °C|12 °C|13 °C|18 °C', 'Mínima: 12 + 3 = 15. Máxima: 25 − 2 = 23. 23 − 15 = 8.'],
  ],
  25: [
    ['Uma mochila de R$ 120 está com desconto de R$ 25. Quem paga com uma nota de R$ 100 recebe de troco', 'R$ 5', 'R$ 15|R$ 20|R$ 45|R$ 95', '120 − 25 = 95. 100 − 95 = 5.'],
    ['Uma bicicleta custa R$ 600 à vista ou 5 parcelas de R$ 135. Quem escolhe pagar em parcelas paga a mais', 'R$ 75', 'R$ 35|R$ 65|R$ 135|R$ 675', '5 × 135 = 675. 675 − 600 = 75.'],
  ],
  26: [
    ['Em um sorteio há 20 bilhetes. Ana comprou 6, Davi 4, Gabi 7 e Téo 3. Quem tem maior chance de ganhar?', 'Gabi', 'Ana|Davi|Téo|todos têm a mesma chance', 'Gabi tem mais bilhetes: 7.'],
    ['Ao jogar um dado comum, é mais provável sair', 'um número maior que 2', 'o número 6|um número par|um número menor que 3|um número ímpar', 'Maior que 2: 3, 4, 5 e 6, ou seja, 4 resultados. Par: 3. Ímpar: 3. Menor que 3: 2.'],
    ['Uma urna tem 8 bolas pretas e 5 brancas. Quantas bolas brancas devem ser colocadas para que as duas cores tenham a mesma chance de sair?', '3', '2|5|8|13', '8 − 5 = 3.'],
  ],
  27: [
    ['A tabela mostra as doações de uma campanha ' + FIC + '.' + tabela(['Turma', 'Arroz (kg)', 'Feijão (kg)'], [['4º A', 45, 30], ['4º B', 38, 41], ['4º C', 52, 22]]) + 'A turma que doou mais alimentos no total foi', '4º B, com 79 kg', '4º A, com 75 kg|4º C, com 74 kg|4º C, com 52 kg|4º B, com 41 kg', '45 + 30 = 75; 38 + 41 = 79; 52 + 22 = 74.'],
    ['Em um gráfico com desenhos, cada árvore desenhada representa 50 árvores plantadas. Um bairro tem 7 desenhos e meio. Nesse bairro foram plantadas', '375 árvores', '57 árvores|350 árvores|400 árvores|750 árvores', '7 × 50 = 350. Meio desenho vale 25: 350 + 25 = 375.'],
  ],
  28: [
    ['Qual destas perguntas tem como resposta um número (variável numérica)?', 'Quantos irmãos você tem?', 'Qual é a sua cor preferida?|Em que bairro você mora?|Qual esporte você pratica?|Qual é o seu mês de aniversário?', 'A quantidade de irmãos é um número. As outras respostas são categorias.'],
    ['Uma turma perguntou a idade de 30 alunos: 12 têm 9 anos, 15 têm 10 anos e os outros têm 11 anos. No gráfico, a coluna dos 11 anos deve ter altura', '3', '2|5|11|27', '12 + 15 = 27. 30 − 27 = 3.'],
    ['Para comparar os votos de meninas e de meninos em cada fruta, o gráfico mais adequado é o de', 'colunas agrupadas, duas para cada fruta', 'uma única coluna|colunas sem legenda|colunas sem título e sem números|uma coluna para cada aluno', 'Com duas colunas lado a lado e uma legenda, dá para comparar os grupos.'],
  ],
}

const enemF5 = {
  '01': [
    ['Um site de notícias informou que 208.045 pessoas visitaram um parque no ano. Esse número é lido como', 'duzentos e oito mil e quarenta e cinco', 'vinte e oito mil e quarenta e cinco|duzentos e oitenta mil e quarenta e cinco|duzentos e oito mil quatrocentos e cinco|duzentos e oito mil quatrocentos e cinquenta', '208 mil e 45 unidades.'],
    ['Com os algarismos 0, 2, 5, 7, 8 e 9, sem repetir, o menor número de seis algarismos que se pode formar é', '205.789', '025.789|250.789|207.589|987.520', 'O zero não pode ser o primeiro. O menor começa com 2 e depois traz o 0: 205.789.'],
  ],
  '02': [
    ['Cinco nadadores fizeram estes tempos, em segundos: 27,9; 27,09; 27,19; 28,01; 27,91. O tempo do vencedor foi', '27,09', '27,19|27,9|27,91|28,01', 'Vence o menor tempo. Com 27 segundos e zero décimos, 27,09 é o menor.'],
    ['No número 6,304, o algarismo 4 vale', '4 milésimos', '4 unidades|4 décimos|4 centésimos|4 milhares', 'Depois da vírgula vêm décimos (3), centésimos (0) e milésimos (4).'],
  ],
  '03': [
    ['Três pizzas iguais foram divididas igualmente entre 4 pessoas. Cada pessoa recebeu', `${fr(3, 4)} de pizza`, `${fr(1, 4)} de pizza|${fr(1, 3)} de pizza|${fr(4, 3)} de pizza|${fr(1, 2)} de pizza`, `3 ÷ 4 é a fração ${fr(3, 4)}.`],
    ['Na reta numérica, a distância de 0 a 1 foi dividida em 5 partes iguais.' + reta(10, { 0: '0', 5: '1', 10: '2' }, [{ v: 7, t: 'P' }]) + 'O ponto P representa a fração', fr(7, 5), `${fr(2, 5)}|${fr(5, 7)}|${fr(7, 10)}|${fr(7, 2)}`, `Cada parte vale ${fr(1, 5)}. P está na sétima marca.`],
  ],
  '04': [
    [`Uma receita pede ${fr(3, 4)} de xícara de leite. O cozinheiro só tem uma medida de ${fr(1, 8)} de xícara. Ele deve usar essa medida`, '6 vezes', '2 vezes|3 vezes|4 vezes|8 vezes', `${fr(3, 4)} é o mesmo que ${fr(6, 8)}: 6 medidas.`],
    [`Qual fração é equivalente a ${fr(2, 5)}?`, fr(8, 20), `${fr(4, 5)}|${fr(5, 2)}|${fr(6, 10)}|${fr(12, 15)}`, 'Multiplicando os dois termos por 4: 2 × 4 = 8 e 5 × 4 = 20.'],
    [`Em uma votação, ${fr(12, 30)} dos alunos escolheram o tema “Oceanos”. Na forma mais simples, essa fração é`, fr(2, 5), `${fr(1, 3)}|${fr(1, 2)}|${fr(3, 5)}|${fr(4, 6)}`, 'Dividindo os dois termos por 6: 12 ÷ 6 = 2 e 30 ÷ 6 = 5.'],
  ],
  '05': [
    [`Quatro garrafas têm 0,6 L, ${fr(1, 2)} L, 0,75 L e ${fr(4, 5)} L de água. A garrafa com mais água é a de`, `${fr(4, 5)} L`, `0,6 L|${fr(1, 2)} L|0,75 L|${fr(3, 5)} L`, '4 ÷ 5 = 0,8, que é maior que 0,75, 0,6 e 0,5.'],
    [`Na reta numérica, o número ${fr(7, 4)} fica entre`, '1,5 e 2', '0 e 0,5|0,5 e 1|1 e 1,5|4 e 7', '7 ÷ 4 = 1,75.'],
  ],
  '06': [
    ['Uma loja dá 25% de desconto em um tênis de R$ 240. O desconto é de', 'R$ 60', 'R$ 25|R$ 48|R$ 120|R$ 180', '25% é a quarta parte: 240 ÷ 4 = 60.'],
    ['O gráfico mostra como 80 alunos vão à escola ' + FIC + '.' + setores([['a pé', 50], ['ônibus', 25], ['bicicleta', 10], ['carro', 15]]) + 'Quantos alunos vão de bicicleta?', '8', '10|20|40|70', '10% é a décima parte: 80 ÷ 10 = 8.'],
  ],
  '07': [
    ['Uma compra teve arroz por R$ 24,90, feijão por R$ 8,75 e café por R$ 16,40. Quem paga com R$ 60,00 recebe de troco', 'R$ 9,95', 'R$ 8,95|R$ 10,05|R$ 10,95|R$ 50,05', '24,90 + 8,75 + 16,40 = 50,05. 60 − 50,05 = 9,95.'],
    ['Um ciclista percorreu 12,8 km no sábado. No domingo, percorreu 3,5 km a menos. Nos dois dias, ele percorreu', '22,1 km', '9,3 km|16,3 km|21,1 km|29,1 km', '12,8 − 3,5 = 9,3. 12,8 + 9,3 = 22,1.'],
  ],
  '08': [
    ['Um pacote com 6 garrafas de água custa R$ 15,60. Cada garrafa sai por', 'R$ 2,60', 'R$ 2,10|R$ 2,16|R$ 9,60|R$ 26,00', '15,60 ÷ 6 = 2,60.'],
    ['Cada volta em uma pista tem 0,4 km. Um atleta deu 15 voltas e depois andou mais 1,2 km. Ele percorreu ao todo', '7,2 km', '4,8 km|6,0 km|16,6 km|61,2 km', '15 × 0,4 = 6. 6 + 1,2 = 7,2.'],
  ],
  '09': [
    ['Uma sorveteria tem 8 sabores, 3 coberturas e 2 tipos de casquinha. Quantos sorvetes diferentes, com um sabor, uma cobertura e uma casquinha, podem ser pedidos?', '48', '13|24|26|96', '8 × 3 × 2 = 48.'],
    ['Uma senha tem uma letra, escolhida entre 5, seguida de um algarismo de 0 a 9. Quantas senhas são possíveis?', '50', '14|15|45|59', 'De 0 a 9 são 10 algarismos: 5 × 10 = 50.'],
  ],
  10: [
    ['Uma balança está equilibrada com 3 pacotes iguais de um lado e 12 kg do outro. Tirando 2 pacotes de um lado, para manter o equilíbrio deve-se tirar do outro lado', '8 kg', '2 kg|4 kg|6 kg|10 kg', 'Cada pacote tem 12 ÷ 3 = 4 kg. Dois pacotes: 2 × 4 = 8 kg.'],
    ['Sabendo que 40 + 20 = 60, qual igualdade se obtém dividindo os dois membros por 10?', '4 + 2 = 6', '4 + 20 = 6|40 + 2 = 6|4 + 2 = 60|400 + 200 = 600', '(40 + 20) ÷ 10 = 6 e 60 ÷ 10 = 6.'],
    ['Se 2 cadernos e 1 caneta custam o mesmo que 7 canetas, então 2 cadernos custam o mesmo que', '6 canetas', '3 canetas|5 canetas|7 canetas|8 canetas', 'Tirando uma caneta de cada lado: 7 − 1 = 6.'],
  ],
  11: [
    ['Depois de gastar R$ 37,50, uma pessoa ficou com R$ 62,50. Antes da compra ela tinha', 'R$ 100,00', 'R$ 25,00|R$ 90,00|R$ 99,00|R$ 110,00', '62,50 + 37,50 = 100.'],
    ['Um número multiplicado por 8 é igual a 200. A quinta parte desse número é', '5', '8|25|40|125', '200 ÷ 8 = 25 e 25 ÷ 5 = 5.'],
  ],
  12: [
    ['Para fazer 4 porções de uma receita são usados 300 g de macarrão. Para 10 porções são usados', '750 g', '306 g|600 g|700 g|3.000 g', '300 ÷ 4 = 75. 10 × 75 = 750.'],
    ['Uma impressora faz 45 páginas em 3 minutos. No mesmo ritmo, para fazer 120 páginas ela leva', '8 minutos', '5 minutos|6 minutos|10 minutos|15 minutos', '45 ÷ 3 = 15 páginas por minuto. 120 ÷ 15 = 8.'],
  ],
  13: [
    ['Duas irmãs dividiram R$ 90 de modo que a mais velha recebeu o dobro da mais nova. A mais nova recebeu', 'R$ 30', 'R$ 22|R$ 45|R$ 60|R$ 80', 'São 3 partes iguais: 90 ÷ 3 = 30.'],
    ['Um suco é feito com 1 parte de polpa para 4 partes de água. Para fazer 10 litros de suco são usados', '2 litros de polpa e 8 de água', '1 litro de polpa e 4 de água|4 litros de polpa e 6 de água|5 litros de polpa e 5 de água|2,5 litros de polpa e 7,5 de água', 'São 5 partes: 10 ÷ 5 = 2 litros em cada uma. Água: 4 × 2 = 8.'],
    ['Um cordão de 60 cm foi cortado em dois pedaços. Um tem 12 cm a mais do que o outro. O pedaço menor mede', '24 cm', '12 cm|18 cm|36 cm|48 cm', '60 − 12 = 48. 48 ÷ 2 = 24.'],
  ],
  14: [
    ['A figura mostra parte de uma planilha eletrônica ' + FIC + '.' + tabela(['', 'A', 'B', 'C'], [['1', 'Produto', 'Preço', 'Quantidade'], ['2', 'Lápis', '2', '30'], ['3', 'Borracha', '1', '45'], ['4', 'Régua', '4', '12']]) + 'A célula que mostra o preço da régua é a', 'B4', 'A4|B3|C4|D2', 'O preço está na coluna B, e a régua está na linha 4.'],
    ['Em um jogo de batalha naval, um navio ocupa as casas C3, C4 e C5. O navio está', 'em uma só coluna, em três linhas seguidas', 'em uma só linha, em três colunas seguidas|na diagonal|em três colunas e três linhas|em casas separadas', 'A letra (coluna) é a mesma e os números (linhas) são seguidos.'],
  ],
  15: [
    ['Observe o plano cartesiano.' + plano({ max: 7, maxY: 6, u: 22, pontos: [{ x: 2, y: 5, n: 'A' }, { x: 5, y: 2, n: 'B' }, { x: 6, y: 4, n: 'C' }] }) + 'As coordenadas do ponto B são', '(5, 2)', '(2, 5)|(2, 2)|(5, 5)|(6, 4)', 'Primeiro a distância na horizontal (5), depois na vertical (2).'],
    ['Um robô sai do ponto (1, 1), anda 4 unidades para a direita, gira e anda 3 unidades para cima. Ele chega ao ponto', '(5, 4)', '(4, 3)|(4, 5)|(3, 4)|(5, 3)', '1 + 4 = 5 e 1 + 3 = 4.'],
  ],
  16: [
    ['Uma embalagem tem 2 bases com 6 lados iguais e 6 faces laterais retangulares. Ela tem a forma de', 'prisma hexagonal', 'pirâmide hexagonal|cilindro|cubo|prisma triangular', 'Duas bases iguais e faces retangulares: prisma. A base tem 6 lados: hexagonal.'],
    ['Comparando um cone e uma pirâmide de base quadrada, é certo dizer que os dois', 'têm uma só base e uma ponta', 'têm duas bases|têm faces triangulares planas|podem rolar|têm 5 vértices', 'O cone tem base circular, e a pirâmide tem base quadrada. Cada um tem uma ponta (vértice).'],
  ],
  17: [
    ['Um mosaico usa peças em forma de hexágono regular.' + regular(6) + 'Quantos lados e quantos vértices tem cada peça?', '6 lados e 6 vértices', '5 lados e 5 vértices|6 lados e 12 vértices|8 lados e 8 vértices|6 lados e 3 vértices', 'Em todo polígono, o número de lados é igual ao de vértices.'],
    ['Um polígono tem 4 lados, só dois deles paralelos. Ele é um', 'trapézio', 'quadrado|retângulo|losango|triângulo', 'Com só um par de lados paralelos, é um trapézio.'],
  ],
  18: [
    ['Uma foto de 10 cm por 15 cm foi ampliada, sem deformar. O lado menor passou a ter 30 cm. O lado maior passou a ter', '45 cm', '25 cm|35 cm|40 cm|60 cm', '30 ÷ 10 = 3. 3 × 15 = 45.'],
    ['Um triângulo desenhado na malha foi ampliado, e cada lado ficou com o dobro da medida. Os ângulos do novo triângulo', 'têm as mesmas medidas', 'têm o dobro da medida|têm a metade da medida|são todos retos|somam 360°', 'Na ampliação, os lados mudam e os ângulos ficam iguais.'],
    ['Observe a malha.' + malha(18, 7, [[[1, 6], [3, 6], [3, 5], [1, 5]], [[5, 6], [11, 6], [11, 3], [5, 3]], [[13, 6], [17, 6], [17, 3], [13, 3]]]) + 'O retângulo do meio, comparado ao primeiro, é', 'uma ampliação, com lados 3 vezes maiores', 'uma ampliação, com lados 2 vezes maiores|uma redução|uma figura deformada|um retângulo congruente', 'Primeiro: 2 por 1. Do meio: 6 por 3. 6 ÷ 2 = 3 e 3 ÷ 1 = 3.'],
  ],
  19: [
    ['Um caminhão pode levar 3 toneladas. Ele será carregado com sacos de cimento de 50 kg. O número máximo de sacos é', '60', '6|15|150|600', '3 toneladas são 3.000 kg. 3.000 ÷ 50 = 60.'],
    ['Uma torneira que pinga gasta 40 mL de água por minuto. Em 2 horas, ela gasta', '4,8 litros', '0,08 litro|0,8 litro|2,4 litros|48 litros', '2 horas são 120 minutos. 120 × 40 = 4.800 mL, que são 4,8 litros.'],
  ],
  20: [
    ['Dois canteiros têm 24 m de perímetro. Um tem 10 m por 2 m, e o outro tem 6 m por 6 m. Sobre as áreas, é certo dizer que', 'a do segundo é 16 m² maior', 'são iguais|a do primeiro é 16 m² maior|a do segundo é 4 m² maior|a do primeiro é o dobro da do segundo', '10 × 2 = 20 e 6 × 6 = 36. 36 − 20 = 16.'],
    ['Quatro lajotas quadradas de 1 m de lado podem formar um quadrado ou uma fila. O perímetro da fila é', '10 m', '4 m|6 m|8 m|16 m', 'A fila tem 4 m por 1 m: 4 + 1 + 4 + 1 = 10. No quadrado, o perímetro é 8 m.'],
  ],
  21: [
    ['Uma caixa foi preenchida com cubinhos de 1 cm³.' + bloco('5 cm', '3 cm', '2 cm') + 'Quantos cubinhos couberam?', '30', '10|15|25|31', '5 × 3 × 2 = 30.'],
    ['Um cubo grande foi montado com cubinhos iguais, 3 em cada aresta. Retirando os 8 cubinhos dos cantos, restam', '19 cubinhos', '1 cubinho|16 cubinhos|21 cubinhos|27 cubinhos', '3 × 3 × 3 = 27. 27 − 8 = 19.'],
  ],
  22: [
    ['Uma moeda é lançada duas vezes. Anotando cara (C) e coroa (K) na ordem em que saem, os resultados possíveis são', 'CC, CK, KC e KK', 'só CC e KK|só CK e KC|CC, CK e KK|C e K', 'Na ordem, CK e KC são resultados diferentes.'],
    ['Uma roleta tem um setor azul, que ocupa a metade do círculo, e dois setores iguais, um verde e um amarelo. É certo dizer que', 'azul é mais provável do que verde', 'as três cores são igualmente prováveis|verde é mais provável do que amarelo|amarelo é impossível|verde é mais provável do que azul', 'O setor azul é o maior.'],
  ],
  23: [
    ['Uma urna tem 4 bolas vermelhas, 5 azuis e 1 verde. Tirando uma bola sem olhar, a probabilidade de ela ser vermelha é', fr(4, 10), `${fr(1, 10)}|${fr(1, 4)}|${fr(4, 6)}|${fr(5, 10)}`, '4 + 5 + 1 = 10 bolas, e 4 são vermelhas.'],
    ['Em um dado comum, a probabilidade de sair um número maior que 4 é', fr(2, 6), `${fr(1, 6)}|${fr(3, 6)}|${fr(4, 6)}|${fr(5, 6)}`, 'Os números maiores que 4 são 5 e 6: 2 resultados em 6.'],
  ],
  24: [
    ['O gráfico mostra os acidentes de trânsito em uma avenida ' + FIC + '.' + barras('Acidentes por mês', ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'], [30, 25, 40, 20, 10], 'acidentes', 'mês') + 'Em abril, foi instalado um radar. De março a maio, o número de acidentes', 'caiu para um quarto', 'caiu para a metade|caiu 10|dobrou|ficou igual', '40 ÷ 4 = 10.'],
    ['A tabela mostra o consumo de água de uma casa ' + FIC + '.' + tabela(['Mês', 'Consumo (m³)'], [['Março', 18], ['Abril', 15], ['Maio', 21], ['Junho', 14]]) + 'A conta tem multa nos meses com mais de 17 m³. Os meses com multa foram', 'março e maio', 'março e abril|abril e junho|só maio|maio e junho', '18 e 21 passam de 17.'],
  ],
  25: [
    ['Uma turma vai pesquisar o tempo diário de tela dos alunos e a rede social preferida. As duas variáveis são, nesta ordem,', 'numérica e categórica', 'categórica e numérica|as duas numéricas|as duas categóricas|nenhuma das duas', 'O tempo é um número. A rede social é uma categoria.'],
    ['Para mostrar como a altura de uma planta mudou a cada semana, o gráfico mais adequado é o de', 'linhas', 'colunas sem ordem|desenhos sem escala|setores|uma coluna só', 'O gráfico de linhas mostra a mudança com o tempo.'],
    ['Em uma pesquisa com 40 alunos, 10 leem todo dia, 24 leem às vezes e os outros nunca leem. No relatório, é certo escrever que', '6 alunos nunca leem', '6 alunos leem todo dia|a maioria nunca lê|a metade lê todo dia|todos leem às vezes', '10 + 24 = 34. 40 − 34 = 6.'],
  ],
}

const enemF6 = {
  '01': [
    ['Um jornal publicou que uma ponte custou 2,5 milhões de reais. Com todos os algarismos, o valor é', 'R$ 2.500.000', 'R$ 2.005.000|R$ 2.050.000|R$ 25.000|R$ 250.000', '2,5 × 1.000.000 = 2.500.000.'],
    ['Cinco amostras têm as massas 0,305 g; 0,35 g; 0,3 g; 0,053 g e 0,350 g. Quais delas têm a mesma massa?', '0,35 g e 0,350 g', '0,305 g e 0,35 g|0,3 g e 0,053 g|0,3 g e 0,305 g|0,053 g e 0,350 g', 'Zeros no fim da parte decimal não mudam o número.'],
  ],
  '02': [
    ['O sistema egípcio usava um símbolo para cada potência de 10 e repetia o símbolo até 9 vezes, em qualquer ordem. No nosso sistema, é diferente, porque', 'o valor do algarismo depende da posição', 'não existe símbolo para 10|os símbolos são letras|não existe o zero|a base é 60', 'Em 55, um 5 vale 50 e o outro vale 5. Entre os egípcios, a posição não mudava o valor.'],
    ['O capítulo de um livro tem o número romano XLIV. Esse capítulo é o de número', '44', '46|54|64|66', 'XL é 50 − 10 = 40, e IV é 5 − 1 = 4. 40 + 4 = 44.'],
  ],
  '03': [
    ['Uma escola comprou 35 caixas com 24 livros e distribuiu os livros igualmente entre 12 salas. Cada sala recebeu', '70 livros', '35 livros|60 livros|72 livros|84 livros', '35 × 24 = 840. 840 ÷ 12 = 70.'],
    ['Um estacionamento cobra R$ 9 pela primeira hora e R$ 4 por hora a mais. Quem pagou R$ 33 deixou o carro por', '7 horas', '3 horas|6 horas|8 horas|9 horas', '33 − 9 = 24. 24 ÷ 4 = 6 horas a mais. 1 + 6 = 7.'],
  ],
  '04': [
    ['Um programa segue estes passos:' + cod('1. leia o número N', '2. divida N por 2', '3. se o resto for 0, escreva "par"', '4. se não, escreva "ímpar"') + 'Quem digita 157 recebe a resposta', 'ímpar, porque o resto é 1', 'par, porque o resto é 0|ímpar, porque o resto é 0|par, porque o resto é 1|nenhuma', '157 = 2 × 78 + 1. O resto é 1.'],
    ['Siga o algoritmo: comece com 20; enquanto o número for maior que 5, tire 6; quando parar, escreva o número. O número escrito é', '2', '0|5|8|14', '20 − 6 = 14; 14 − 6 = 8; 8 − 6 = 2. O 2 não é maior que 5.'],
  ],
  '05': [
    ['Um número entre 50 e 60 é primo e deixa resto 3 na divisão por 10. Esse número é', '53', '51|57|59|63', 'Terminando em 3, é o 53, que só é divisível por 1 e por 53.'],
    ['Uma sala tem 36 alunos. A professora quer formar grupos iguais, sem sobrar ninguém. Quantos alunos NÃO pode ter cada grupo?', '8', '4|6|9|12', '36 não é divisível por 8: sobram 4 alunos.'],
  ],
  '06': [
    ['Um ônibus da linha A passa a cada 12 minutos, e um da linha B, a cada 18 minutos. Os dois passaram juntos às 8h. Eles passam juntos de novo às', '8h36', '8h18|8h24|8h30|9h36', 'O menor múltiplo comum de 12 e 18 é 36: 3 × 12 = 36 e 2 × 18 = 36.'],
    ['Um marceneiro tem duas tábuas, de 48 cm e 60 cm. Ele quer cortá-las em pedaços iguais, do maior tamanho possível, sem sobra. Cada pedaço terá', '12 cm', '6 cm|8 cm|15 cm|24 cm', 'O maior divisor comum de 48 e 60 é 12: 48 ÷ 12 = 4 e 60 ÷ 12 = 5.'],
  ],
  '07': [
    [`Em uma corrida, em certo instante, Ana completou ${fr(3, 5)} do percurso, Bia, ${fr(5, 8)}, e Caio, ${fr(7, 10)}. Do primeiro para o último, a ordem é`, 'Caio, Bia, Ana', 'Ana, Bia, Caio|Bia, Caio, Ana|Caio, Ana, Bia|Ana, Caio, Bia', `Com denominador 40: ${fr(24, 40)}, ${fr(25, 40)} e ${fr(28, 40)}.`],
    ['Dois tanques iguais foram divididos em partes iguais: o primeiro, em 6 partes, com 4 cheias; o segundo, em 9 partes. Para que tenham a mesma quantidade de água, o número de partes cheias do segundo deve ser', '6', '4|5|7|8', `${fr(4, 6)} = ${fr(2, 3)} = ${fr(6, 9)}.`],
  ],
  '08': [
    [`Uma peça precisa ter espessura entre 0,6 cm e 0,7 cm. A medida que serve é`, `${fr(5, 8)} cm`, `${fr(1, 2)} cm|${fr(3, 5)} cm|${fr(3, 4)} cm|${fr(7, 8)} cm`, '5 ÷ 8 = 0,625. As outras valem 0,5, 0,6, 0,75 e 0,875.'],
    ['O número 0,36, na forma de fração irredutível, é', fr(9, 25), `${fr(3, 6)}|${fr(18, 25)}|${fr(36, 10)}|${fr(9, 20)}`, 'São 36 centésimos. Dividindo por 4: 36 ÷ 4 = 9 e 100 ÷ 4 = 25.'],
  ],
  '09': [
    [`De uma coleção de 240 selos, ${fr(3, 8)} são estrangeiros. O número de selos brasileiros é`, '150', '30|80|90|210', '240 ÷ 8 = 30. Estrangeiros: 3 × 30 = 90. Brasileiros: 240 − 90 = 150.'],
    [`Um tanque está com ${fr(2, 5)} da capacidade, o que corresponde a 18 litros. O tanque cheio tem`, '45 litros', '27 litros|36 litros|54 litros|90 litros', '18 ÷ 2 = 9 litros em cada quinto. 5 × 9 = 45.'],
  ],
  10: [
    [`Uma pessoa gastou ${fr(1, 4)} do salário com aluguel e ${fr(1, 3)} com comida. A fração do salário que sobrou é`, fr(5, 12), `${fr(7, 12)}|${fr(2, 7)}|${fr(5, 7)}|${fr(1, 2)}`, `${fr(3, 12)} + ${fr(4, 12)} = ${fr(7, 12)}. Sobram ${fr(5, 12)}.`],
    [`Uma receita usa ${fr(3, 4)} de xícara de açúcar na massa e ${fr(1, 2)} xícara na cobertura. Ao todo são usadas`, `${fr(5, 4)} de xícara`, `${fr(4, 6)} de xícara|${fr(3, 8)} de xícara|${fr(1, 4)} de xícara|${fr(3, 2)} de xícara`, `${fr(3, 4)} + ${fr(2, 4)} = ${fr(5, 4)}.`],
  ],
  11: [
    ['Um posto vende gasolina a R$ 5,80 o litro. Quem põe 25 litros e paga com R$ 200,00 recebe de troco', 'R$ 55,00', 'R$ 45,00|R$ 65,00|R$ 75,00|R$ 145,00', '25 × 5,80 = 145. 200 − 145 = 55.'],
    ['Uma fita de 7,5 m será cortada em pedaços de 0,25 m. O número de pedaços é', '30', '3|18|19|300', '7,5 ÷ 0,25 = 30.'],
  ],
  12: [
    ['Um show recebeu 48.732 pessoas. Um jornal arredondou esse número para o milhar mais próximo e publicou', '49.000', '48.000|48.700|48.800|50.000', 'As centenas são 7, então o milhar sobe: 49.000.'],
    ['Uma compra tem 19 cadernos de R$ 10,90. Sem fazer a conta exata, o total fica mais próximo de', 'R$ 210', 'R$ 30|R$ 100|R$ 190|R$ 300', 'Perto de 20 × 11 = 220. O valor exato é 19 × 10,90 = 207,10, mais próximo de 210.'],
  ],
  13: [
    ['Uma cidade tem 40.000 eleitores, e 15% não votaram. O número de eleitores que votaram foi', '34.000', '6.000|25.000|36.000|38.500', '10% são 4.000 e 5% são 2.000: 4.000 + 2.000 = 6.000. 40.000 − 6.000 = 34.000.'],
    ['Em um teste de 50 questões, Rafael acertou 36. A porcentagem de acertos foi de', '72%', '18%|36%|64%|86%', 'Em 100 questões seriam 2 × 36 = 72 acertos.'],
  ],
  14: [
    ['Uma balança de dois pratos está equilibrada: em um prato há 2 caixas iguais e um peso de 3 kg, e no outro há 11 kg. Cada caixa tem', '4 kg', '3 kg|5 kg|7 kg|8 kg', '11 − 3 = 8. 8 ÷ 2 = 4.'],
    ['Se o triplo de um número mais 5 é igual a 50, esse número é', '15', '12|18|45|55', '50 − 5 = 45. 45 ÷ 3 = 15.'],
  ],
  15: [
    ['Dois sócios dividiram R$ 4.800, na razão de 3 para 5. O sócio que recebeu menos ficou com', 'R$ 1.800', 'R$ 600|R$ 1.600|R$ 2.400|R$ 3.000', '3 + 5 = 8 partes. 4.800 ÷ 8 = 600. 3 × 600 = 1.800.'],
    ['Uma turma tem 35 alunos. O número de meninas é 5 a mais do que o de meninos. A razão entre o número de meninos e o total de alunos é', fr(3, 7), `${fr(1, 5)}|${fr(3, 4)}|${fr(4, 7)}|${fr(1, 7)}`, '35 − 5 = 30. 30 ÷ 2 = 15 meninos. ' + `${fr(15, 35)} = ${fr(3, 7)}.`],
  ],
  16: [
    ['Três vértices de um retângulo estão marcados.' + plano({ max: 8, maxY: 6, u: 20, pontos: [{ x: 1, y: 1, n: 'A' }, { x: 7, y: 1, n: 'B' }, { x: 7, y: 5, n: 'C' }] }) + 'O quarto vértice tem coordenadas', '(1, 5)', '(5, 1)|(1, 7)|(5, 7)|(7, 7)', 'Ele fica acima de A (x = 1) e na altura de C (y = 5).'],
    ['No mapa de um jogo, a base fica em (2, 3) e o tesouro, em (8, 3). Uma pista está no ponto médio do caminho reto entre os dois. A pista está em', '(5, 3)', '(3, 5)|(4, 3)|(5, 6)|(6, 3)', '2 + 8 = 10 e 10 ÷ 2 = 5. A altura é a mesma: 3.'],
  ],
  17: [
    ['Um prisma tem bases com 8 lados. O número de arestas desse prisma é', '24', '10|16|18|32', '8 em cada base e 8 laterais: 3 × 8 = 24.'],
    ['Uma pirâmide tem 7 vértices. O número de lados da base é', '6', '5|7|8|12', 'Um vértice é a ponta. Os outros estão na base: 7 − 1 = 6.'],
  ],
  18: [
    ['Uma moeda antiga tem a forma de um polígono com 7 lados iguais e 7 ângulos iguais. Esse polígono é um', 'heptágono regular', 'hexágono regular|octógono regular|heptágono não regular|pentágono regular', 'Sete lados: heptágono. Lados e ângulos iguais: regular.'],
    ['Um losango que não é quadrado NÃO é um polígono regular porque', 'os ângulos não são todos iguais', 'os lados não são todos iguais|ele tem 4 lados|ele não é um polígono|os lados opostos são paralelos', 'Para ser regular, precisa ter lados iguais e ângulos iguais.'],
  ],
  19: [
    ['Um triângulo tem lados de 5 cm, 5 cm e 8 cm. Ele é', 'isósceles', 'equilátero|escaleno|equiângulo|impossível de construir', 'Tem exatamente dois lados iguais. E 5 + 5 = 10, que é maior que 8.'],
    ['Um telhado forma um triângulo com ângulos de 30°, 30° e 120°. Quanto aos ângulos, esse triângulo é', 'obtusângulo', 'acutângulo|retângulo|equiângulo|regular', 'Um dos ângulos, o de 120°, é maior que 90°.'],
    ['Um triângulo pode ser, ao mesmo tempo,', 'retângulo e isósceles', 'equilátero e retângulo|equilátero e obtusângulo|escaleno e equilátero|acutângulo e retângulo', 'Por exemplo, o triângulo com ângulos de 90°, 45° e 45°.'],
  ],
  20: [
    ['Qual afirmação é verdadeira?', 'Todo quadrado é um retângulo.', 'Todo retângulo é um quadrado.|Todo losango é um quadrado.|Todo trapézio é um paralelogramo.|Nenhum quadrado é losango.', 'O quadrado tem 4 ângulos retos, como todo retângulo.'],
    ['Um quadrilátero tem os quatro lados iguais e um ângulo de 60°. Ele é um', 'losango', 'quadrado|retângulo|trapézio|triângulo', 'Quatro lados iguais, sem ângulos retos: losango.'],
  ],
  21: [
    ['Um retângulo de 4 cm por 6 cm foi ampliado, e o lado de 4 cm passou a medir 10 cm. O outro lado passou a medir', '15 cm', '10 cm|12 cm|16 cm|60 cm', '10 ÷ 4 = 2,5. 2,5 × 6 = 15.'],
    ['A figura F foi reduzida na malha para gerar uma figura semelhante, com lados iguais à metade.' + malha(10, 7, [[[1, 1], [9, 1], [9, 3], [5, 3], [5, 5], [1, 5]]]) + 'O maior lado da figura reduzida mede, em quadradinhos,', '4', '2|3|6|16', 'O maior lado de F tem 8 quadradinhos: 8 ÷ 2 = 4.'],
  ],
  22: [
    ['No mapa de um bairro, a Rua A é paralela à Rua B, e a Rua C é perpendicular à Rua A. Então, a Rua C é', 'perpendicular à Rua B', 'paralela à Rua B|paralela à Rua A|igual à Rua B|oblíqua à Rua B', 'Quem é perpendicular a uma reta também é às paralelas dela.'],
    ['Para traçar retas paralelas, um aluno pode', 'deslizar o esquadro apoiado em uma régua fixa', 'girar a régua em torno de um ponto|usar só o compasso aberto em 90°|unir os cantos de uma folha|traçar duas retas que se cruzam', 'O esquadro mantém o mesmo ângulo com a régua. As retas ficam paralelas.'],
    ['Quantos pares de lados paralelos tem um hexágono regular?' + regular(6), '3', '1|2|4|6', 'Cada lado é paralelo ao lado oposto: 6 ÷ 2 = 3 pares.'],
  ],
  23: [
    ['Um robô obedece aos comandos A (anda 1 m para a frente) e D (gira 90° para a direita). Ele recebe a sequência AAD, repetida 4 vezes. O caminho dele é', 'um quadrado de 2 m de lado', 'um quadrado de 4 m de lado|uma linha reta de 8 m|um triângulo de 2 m de lado|um retângulo de 2 m por 4 m', 'Ele anda 2 m e gira, 4 vezes: fecha um quadrado de lado 2 m.'],
    ['Um origami começa com uma folha quadrada de 16 cm de lado. A cada passo, a folha é dobrada ao meio, juntando lados opostos, primeiro na vertical e depois na horizontal. Depois desses dois passos, a folha dobrada é um', 'quadrado de 8 cm de lado', 'quadrado de 4 cm de lado|retângulo de 8 cm por 16 cm|retângulo de 4 cm por 16 cm|triângulo de 16 cm de base', 'Primeira dobra: 8 cm por 16 cm. Segunda: 8 cm por 8 cm.'],
  ],
  24: [
    ['Uma piscina infantil tem 3 m de comprimento, 2 m de largura e 0,5 m de profundidade. Cheia, ela tem', '3.000 litros', '3 litros|30 litros|300 litros|5.500 litros', '3 × 2 × 0,5 = 3 m³. Cada m³ tem 1.000 litros: 3 × 1.000 = 3.000.'],
    ['Um galão com 5 kg de tinta cobre 60 m². Para pintar 4 paredes de 6 m por 3 m, usa-se', '6 kg de tinta', '1,5 kg de tinta|5 kg de tinta|7,2 kg de tinta|12 kg de tinta', '4 × 6 × 3 = 72 m². 60 ÷ 5 = 12 m² por kg. 72 ÷ 12 = 6.'],
  ],
  25: [
    ['Uma porta, ao ser aberta, faz um giro. O que mede o quanto ela foi aberta é', 'o ângulo entre a porta e a posição fechada', 'a altura da porta|a largura da porta|a área da porta|o peso da porta', 'A abertura é medida por um ângulo.'],
    ['Dois ângulos têm a mesma abertura, mas os lados de um foram desenhados com o dobro do comprimento. As medidas desses ângulos', 'são iguais', 'são diferentes, e o de lados maiores é o dobro|são diferentes, e o de lados menores é maior|não podem ser comparadas|somam sempre 180°', 'O tamanho dos lados no desenho não muda a abertura.'],
    ['Um quarto de volta corresponde a um ângulo de', '90°', '45°|60°|120°|180°', 'A volta inteira tem 360°: 360 ÷ 4 = 90.'],
  ],
  26: [
    ['Uma câmera de segurança enxerga um ângulo de 60°. Para cobrir toda a volta ao redor de um poste, sem sobreposição, são necessárias', '6 câmeras', '3 câmeras|4 câmeras|5 câmeras|60 câmeras', '360 ÷ 60 = 6.'],
    ['Que ângulo o ponteiro dos minutos percorre em 20 minutos?', '120°', '20°|60°|90°|240°', '360 ÷ 60 = 6 graus por minuto. 20 × 6 = 120.'],
    ['Um skatista girou 180° e, em seguida, mais 90° no mesmo sentido. Para voltar à posição inicial, continuando no mesmo sentido, ele deve girar', '90°', '45°|180°|270°|360°', '180 + 90 = 270. 360 − 270 = 90.'],
  ],
  27: [
    ['Com um transferidor, um aluno alinhou o zero a um dos lados do ângulo.' + ang(130, '?') + 'O ângulo é maior que o reto. Entre os dois números que aparecem na marca, 50 e 130, a medida certa é', '130°', '50°|80°|180°|230°', 'Um ângulo maior que o reto mede mais de 90°.'],
    ['Um lado de um ângulo passa pela marca de 25° e o outro passa pela marca de 95° do transferidor. O ângulo mede', '70°', '25°|60°|95°|120°', '95 − 25 = 70.'],
    ['Qual medida é a mais próxima da abertura deste ângulo?' + ang(45, ''), '45°', '10°|90°|120°|170°', 'Ele tem a metade da abertura do ângulo reto: 90 ÷ 2 = 45.'],
  ],
  28: [
    ['Em uma planta baixa, cada 1 cm representa 50 cm do tamanho real. Na planta, a sala tem 8 cm por 6 cm. A sala real tem', '4 m por 3 m', '8 m por 6 m|40 m por 30 m|4 m por 6 m|2 m por 1,5 m', '8 × 50 = 400 cm, que são 4 m. 6 × 50 = 300 cm, que são 3 m.'],
    ['Uma caixa-d’água cilíndrica fica no centro de uma laje quadrada. Vista de cima, a figura formada é', 'um círculo dentro de um quadrado', 'um quadrado dentro de um círculo|um retângulo dentro de um quadrado|dois quadrados|dois círculos', 'De cima, o cilindro aparece como um círculo.'],
  ],
  29: [
    ['O lado de um terreno quadrado foi triplicado. O perímetro e a área ficaram, nesta ordem,', '3 vezes e 9 vezes maiores', '3 vezes e 3 vezes maiores|9 vezes e 9 vezes maiores|6 vezes e 9 vezes maiores|3 vezes e 6 vezes maiores', 'Com lado 1: perímetro 4 e área 1. Com lado 3: 12 ÷ 4 = 3 e 9 ÷ 1 = 9.'],
    ['Um quadrado tem 36 cm² de área. Reduzindo cada lado à metade, a nova área é', '9 cm²', '3 cm²|12 cm²|18 cm²|24 cm²', 'O lado é 6 cm e passa a 3 cm: 3 × 3 = 9.'],
  ],
  30: [
    ['Em uma rifa com 200 números, uma pessoa comprou 10. A probabilidade de ela ganhar é', '5%', '2%|10%|20%|50%', '10 ÷ 200 = 0,05, ou seja, 5%.'],
    ['Um dado foi lançado 60 vezes, e o 6 saiu 12 vezes. Comparada com a probabilidade teórica, a frequência observada foi', 'um pouco maior', 'um pouco menor|igual|zero|impossível', `Observada: ${fr(12, 60)} = ${fr(1, 5)}. Teórica: ${fr(1, 6)}, que é menor.`],
  ],
  31: [
    ['O gráfico foi publicado em um boletim escolar ' + FIC + '.' + barras('Atrasos por turma', ['6º A', '6º B', '6º C'], [12, 18, 9], 'atrasos', 'turma') + 'No eixo vertical está representada', 'a quantidade de atrasos', 'a turma|o mês da pesquisa|a idade dos alunos|a fonte dos dados', 'O eixo vertical traz a frequência. O horizontal traz a turma.'],
    ['Um gráfico de duas linhas mostra a chuva em duas cidades, mas não se sabe qual linha é de cada cidade. O que falta no gráfico é', 'a legenda', 'o título|a fonte|o eixo vertical|a data', 'A legenda diz o que cada linha representa.'],
  ],
  32: [
    ['O gráfico mostra o destino do lixo de um bairro ' + FIC + '.' + setores([['aterro', 60], ['reciclagem', 25], ['compostagem', 15]]) + 'O bairro produz 800 toneladas por mês. Passam pela reciclagem ou pela compostagem', '320 toneladas', '40 toneladas|120 toneladas|200 toneladas|480 toneladas', '25 + 15 = 40%. 0,4 × 800 = 320.'],
    ['A tabela mostra multas de trânsito ' + FIC + '.' + tabela(['Motivo', '2024', '2025'], [['Velocidade', 500, 400], ['Celular', 200, 260], ['Sinal', 100, 90]]) + 'De 2024 para 2025, o total de multas', 'diminuiu 50', 'aumentou 50|aumentou 60|diminuiu 100|diminuiu 110', '2024: 500 + 200 + 100 = 800. 2025: 400 + 260 + 90 = 750. 800 − 750 = 50.'],
  ],
  33: [
    ['Um grupo quer saber quanto lixo reciclável a escola produz por semana. O primeiro passo da pesquisa deve ser', 'definir o que será medido, onde e por quantos dias', 'fazer o gráfico|escrever a conclusão|escolher as cores do cartaz|apresentar o resultado', 'Primeiro se planeja; depois se coletam os dados, se organiza e se conclui.'],
    ['Uma planilha tem, na coluna B, o consumo de água de 30 dias. Para obter o consumo médio diário, deve-se', 'somar os 30 valores e dividir por 30', 'somar os 30 valores|escolher o maior valor|contar quantos valores há|dividir o maior valor por 30', 'A média é a soma dividida pela quantidade de valores.'],
    ['Alunos pesquisaram o meio de transporte de 120 colegas: 48 usam ônibus. No relatório, a porcentagem que usa ônibus é', '40%', '25%|48%|60%|72%', '48 ÷ 120 = 0,40, ou seja, 40%.'],
  ],
  34: [
    ['O esquema mostra as estradas entre cinco cidades.' + des(230, 130, [], [[20, 70, 'A'], [90, 22, 'B'], [90, 118, 'C'], [160, 70, 'D'], [218, 70, 'E']], 66, [[28, 60, 82, 24], [28, 74, 82, 110], [98, 24, 152, 62], [98, 110, 152, 74], [168, 66, 210, 66]].map((l) => ln(...l)).join('')) + 'Quem vai de A até E sem repetir cidades passa sempre por', 'D', 'B|C|B e C|nenhuma outra cidade', 'A única estrada que chega a E sai de D. Entre A e D pode-se ir por B ou por C.'],
    ['Um fluxograma de atendimento começa com a pergunta “A temperatura passa de 38 °C?”. Se sim, segue para “médico”. Se não, segue para “Tem dor?”. Se sim, vai para “enfermagem”; se não, vai para “liberado”. Uma pessoa com 37 °C e com dor vai para', 'a enfermagem', 'o médico|a liberação|o médico e depois a liberação|a primeira pergunta de novo', '37 não passa de 38: segue o “não”. Tem dor: segue o “sim”.'],
    ['No organograma de uma escola, a diretora coordena 2 supervisores, e cada supervisor coordena 6 professores. Quantas pessoas aparecem no organograma?', '15', '8|9|12|14', '1 + 2 + 2 × 6 = 15.'],
  ],
}
const doAno = (ano, o) => Object.fromEntries(Object.entries(o).map(([k, q]) => [`EF0${ano}MA${k}`, q]))
export default { ...doAno(4, enemF4), ...doAno(5, enemF5), ...doAno(6, enemF6) }
