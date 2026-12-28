// Questões no padrão do ENEM criadas para o 1º, o 2º e o 3º ano do Ensino Fundamental.
// Cada questão = [enunciado, resposta certa, 'errada|errada|errada|errada', resolução]
import { fr, tabela, reta, malha, barra } from '../exercicios/base.mjs'
import { colecao, fila, dourado, dinheiro, relogio, digital, calendario, forma, esp, planif, mapa, barras, FIC } from '../exercicios/comum.mjs'
const lado = (...l) => `<div class="figs">${l.join('')}</div>`

const enemF1 = {
  '01': [
    ['Na porta de um prédio está escrito 52. Esse número serve para', 'mostrar qual é o prédio', 'contar as janelas|dizer a idade do prédio|contar os moradores|medir a altura', 'O número da rua identifica o prédio. Ele não conta nada.'],
    ['Bia é a 3ª pessoa da fila. Quantas pessoas estão na frente dela?', '2', '1|3|4|5', 'Na frente dela estão a 1ª e a 2ª pessoa: 2 pessoas.'],
    ['Qual frase usa o número 4 para contar?', 'Comi 4 uvas.', 'Moro na casa 4.|Meu ônibus é o 4.|Cheguei em 4º lugar.|Uso a camisa 4 do time.', 'Só nas uvas o 4 diz uma quantidade.'],
  ],
  '02': [
    ['Caio vai juntar os peixes de 2 em 2.' + colecao(12, 'peixe', 6) + 'Quantos pares ele vai formar?', '6', '4|5|7|12', 'São 12 peixes: 2, 4, 6, 8, 10, 12. São 6 pares.'],
    ['Cada mão tem 5 dedos. Quantos dedos há em 3 mãos?', '15', '8|10|12|20', 'Conte de 5 em 5: 5, 10, 15.'],
  ],
  '03': [
    ['Observe as peças.' + fila(Array(7).fill('bola')) + fila(Array(5).fill('estrela')) + 'É certo dizer que', 'há mais bolas do que estrelas', 'há mais estrelas do que bolas|a quantidade é igual|não há estrelas|há só uma bola', 'São 7 bolas e 5 estrelas. Sobram 2 bolas sem par.'],
    ['Há 9 crianças e 7 cadeiras. Senta uma criança em cada cadeira. Quantas crianças ficam em pé?', '2', '1|3|7|9', '9 − 7 = 2.'],
    ['Lara pôs uma xícara em cada pires. Eram 8 xícaras, e sobrou 1 pires vazio. Quantos pires havia?', '9', '1|7|8|10', '8 + 1 = 9.'],
  ],
  '04': [
    ['Quantas bolas há na figura?' + colecao(23, 'bola'), '23', '13|20|32|33', 'São 2 filas de 10 e mais 3 bolas: 20 + 3 = 23.'],
    ['Em cada caixa cabem 10 ovos. Há 4 caixas cheias e 3 ovos soltos. Quantos ovos há?', '43', '7|34|40|47', '4 caixas têm 40 ovos. 40 + 3 = 43.'],
    ['Téo contou os seus carrinhos de 1 em 1 e já falou 59. O próximo número que ele vai falar é', '60', '50|58|69|70', 'Depois do 59 vem o 60.'],
  ],
  '05': [
    ['A tabela mostra os pontos de um jogo.' + tabela(['Nome', 'Pontos'], [['Ana', 38], ['Davi', 83], ['Lara', 35], ['Téo', 53], ['Nina', 80]]) + 'Quem fez mais pontos?', 'Davi', 'Ana|Lara|Téo|Nina', '83 e 80 têm 8 dezenas. O 83 tem mais unidades, então é o maior.'],
    ['Em qual opção os números estão do menor para o maior?', '17, 29, 71', '71, 29, 17|29, 17, 71|17, 71, 29|71, 17, 29', '17 tem 1 dezena, 29 tem 2 e 71 tem 7.'],
  ],
  '06': [
    ['Em um jogo, um dado mostrou 5 e o outro mostrou 6. Quantos pontos são ao todo?', '11', '1|10|12|56', '5 + 6 = 11.'],
    ['Iara sabe que 7 + 7 = 14. Então, 7 + 8 é igual a', '15', '13|14|16|78', '8 é 1 a mais do que 7: 14 + 1 = 15.'],
  ],
  '07': [
    ['Cada barra vale 10 e cada cubinho vale 1.' + dourado(34) + 'Que número está representado?', '34', '7|37|43|64', '3 barras valem 30. 30 + 4 = 34.'],
    ['Qual conta forma o número 26?', '20 + 6', '2 + 6|60 + 2|20 + 60|12 + 6', '26 tem 2 dezenas e 6 unidades: 20 + 6 = 26.'],
  ],
  '08': [
    ['Havia 15 pássaros na árvore, e 6 voaram. Quantos pássaros ficaram?', '9', '6|8|11|21', '15 − 6 = 9.'],
    ['Sofia tem 12 adesivos e Téo tem 7. Quantos adesivos eles têm juntos?', '19', '5|15|18|20', '12 + 7 = 19.'],
  ],
  '09': [
    ['Nina guardou os círculos em uma caixa e os quadrados em outra. Ela separou as peças pela', 'forma', 'cor|idade|altura|cidade', 'Círculo e quadrado são formas.'],
    ['Em qual opção os animais estão do menor para o maior?', 'formiga, gato, elefante', 'elefante, gato, formiga|gato, formiga, elefante|formiga, elefante, gato|elefante, formiga, gato', 'A formiga é a menor e o elefante é o maior.'],
    ['Esta é a caixa das bolas. Uma peça foi guardada no lugar errado.' + fila(['bola', 'bola', 'estrela', 'bola']) + 'Qual é a peça errada?', 'a terceira', 'a primeira|a segunda|a quarta|nenhuma', 'A terceira peça é uma estrela, e não uma bola.'],
  ],
  10: [
    ['Qual peça vem no lugar vazio?' + fila(['bola', 'estrela', 'bola', 'estrela', '?']), 'bola', 'estrela|quadrado|peixe|triângulo', 'As peças se repetem: bola, estrela, bola, estrela, bola.'],
    ['Que número falta na sequência 2, 4, 6, __, 10?', '8', '5|7|9|12', 'Os números aumentam de 2 em 2: 6 + 2 = 8.'],
    ['O foguete vai subir! Contagem: 10, 9, 8, __, 6. Que número falta?', '7', '3|5|9|11', 'A contagem diminui de 1 em 1: 8 − 1 = 7.'],
  ],
  11: [
    ['Observe a figura.' + fila(['bola', 'estrela', 'peixe', 'quadrado', 'triangulo']) + 'Logo à direita do peixe está', 'o quadrado', 'a bola|a estrela|o triângulo|outro peixe', 'À direita do peixe vem o quadrado. À esquerda está a estrela.'],
    ['Na fila, Bia está na frente de Lara, e Caio está atrás de Lara. Todos olham para a frente. Quem vê as costas de Lara?', 'Caio', 'Bia|a própria Lara|Bia e Caio|ninguém', 'Quem está atrás vê as costas: é Caio.'],
  ],
  12: [
    ['Na estante, o urso está em cima, o livro está no meio e a bola está embaixo. O livro está', 'embaixo do urso e em cima da bola', 'em cima do urso|embaixo da bola|ao lado da bola|fora da estante', 'O livro fica entre o urso e a bola.'],
    ['Observe a figura.' + fila(['triangulo', 'bola', 'quadrado', 'estrela']) + 'Entre o triângulo e o quadrado está', 'a bola', 'a estrela|o peixe|o quadrado|o triângulo', 'A bola vem depois do triângulo e antes do quadrado.'],
  ],
  13: [
    ['Uma lata de ervilha tem a forma de', 'cilindro', 'esfera|cone|cubo|pirâmide', 'A lata tem duas partes redondas e planas e o lado curvo.'],
    ['Qual objeto tem a forma desta figura?' + esp('esfera'), 'bola de futebol', 'caixa de sapato|lata de tinta|chapéu de festa|dado', 'A figura é uma esfera, como a bola.'],
    ['Um chapéu de festa pontudo tem a forma de', 'cone', 'cubo|esfera|cilindro|bloco retangular', 'O cone tem uma ponta e uma base redonda.'],
  ],
  14: [
    ['Qual é o nome desta figura?' + forma('triângulo', 40), 'triângulo', 'quadrado|círculo|retângulo|cubo', 'Mesmo girada, a figura tem 3 lados: é um triângulo.'],
    ['Davi passou tinta no fundo de uma lata redonda e carimbou o papel. Que figura apareceu?', 'círculo', 'quadrado|triângulo|retângulo|estrela', 'O fundo da lata é redondo: a marca é um círculo.'],
    ['Qual figura tem 4 lados do mesmo tamanho?', 'quadrado', 'círculo|triângulo|coração|lua', 'O quadrado tem 4 lados iguais.'],
  ],
  15: [
    ['Na gangorra, o lado do gato subiu e o lado do cachorro desceu. É certo dizer que', 'o cachorro é mais pesado', 'o gato é mais pesado|os dois pesam igual|o gato é mais velho|o cachorro é mais leve', 'O lado mais pesado desce.'],
    ['Em qual destes lugares cabe mais água?', 'piscina', 'balde|copo|colher|garrafa', 'A piscina é a maior de todos.'],
    ['Téo é mais alto do que Ana. Ana é mais alta do que Lia. Quem é a pessoa mais baixa?', 'Lia', 'Téo|Ana|Téo e Ana|todos são iguais', 'Do mais alto para o mais baixo: Téo, Ana, Lia.'],
  ],
  16: [
    ['O que Iara faz primeiro em um dia de aula?', 'acorda', 'almoça|janta|vai para a escola|volta da escola', 'Para fazer as outras coisas, ela precisa acordar antes.'],
    ['Qual é a ordem certa em um dia?', 'café da manhã, almoço, jantar', 'jantar, almoço, café da manhã|almoço, café da manhã, jantar|jantar, café da manhã, almoço|almoço, jantar, café da manhã', 'O café é de manhã, o almoço é no meio do dia e o jantar é à noite.'],
    ['Rafa almoça às 12 horas e brinca às 3 horas da tarde. Em que horário ele pode estudar, entre o almoço e a brincadeira?', 'às 2 horas da tarde', 'às 8 horas da manhã|às 10 horas da manhã|às 5 horas da tarde|às 8 horas da noite', 'Depois das 12 horas e antes das 3 da tarde estão 1 hora e 2 horas da tarde.'],
  ],
  17: [
    ['Hoje é terça-feira. Que dia será amanhã?', 'quarta-feira', 'segunda-feira|quinta-feira|sexta-feira|domingo', 'Depois da terça-feira vem a quarta-feira.'],
    ['Quantos dias tem uma semana?', '7', '5|10|12|30', 'Domingo, segunda, terça, quarta, quinta, sexta e sábado: 7 dias.'],
    ['O aniversário de Kauã é no mês que vem logo depois de março. Em que mês ele faz aniversário?', 'abril', 'janeiro|fevereiro|maio|junho', 'Depois de março vem abril.'],
  ],
  18: [
    ['Observe o calendário.' + calendario(2027, 2) + 'O dia 10 de março de 2027 é', 'quarta-feira', 'domingo|segunda-feira|terça-feira|sexta-feira', 'O 10 está na coluna do primeiro Q, que é a quarta-feira.'],
    ['Como se escreve, só com números, a data 7 de setembro de 2027?', '07/09/2027', '09/07/2027|07/08/2027|27/09/2027|07/09/2072', 'Primeiro o dia (07), depois o mês (setembro é o 09) e o ano.'],
    ['Qual destas datas não existe?', '32 de maio', '1º de maio|15 de maio|30 de maio|31 de maio', 'Maio tem 31 dias.'],
  ],
  19: [
    ['Quanto dinheiro há na figura?' + dinheiro([5, 2, 1]), 'R$ 8', 'R$ 3|R$ 6|R$ 7|R$ 10', '5 + 2 + 1 = 8.'],
    ['Uma nota de 10 reais vale o mesmo que', '5 notas de 2 reais', '2 notas de 2 reais|3 notas de 5 reais|10 notas de 10 reais|4 moedas de 1 real', '2 + 2 + 2 + 2 + 2 = 10.'],
  ],
  20: [
    ['Em uma caixa há só bolas azuis. Tirar uma bola vermelha dessa caixa', 'é impossível', 'acontece com certeza|talvez aconteça|acontece quase sempre|é muito fácil', 'Não há bola vermelha na caixa.'],
    ['Hoje é domingo. Amanhã ser segunda-feira', 'acontece com certeza', 'talvez aconteça|é impossível|acontece só em janeiro|nunca acontece', 'Depois do domingo vem sempre a segunda-feira.'],
    ['Paula vai jogar uma moeda para o alto. Sair cara', 'talvez aconteça', 'acontece com certeza|é impossível|nunca acontece|acontece toda vez', 'Pode sair cara ou coroa.'],
  ],
  21: [
    ['O gráfico mostra a fruta preferida de uma turma ' + FIC + '.' + barras('Fruta preferida', ['Maçã', 'Banana', 'Uva', 'Pera'], [4, 7, 3, 5], 'crianças', 'fruta') + 'Qual é a fruta com mais votos?', 'banana', 'maçã|uva|pera|laranja', 'A coluna mais alta é a da banana, com 7 votos.'],
    ['A tabela mostra os votos para o bicho da turma ' + FIC + '.' + tabela(['Bicho', 'Votos'], [['Gato', 6], ['Peixe', 4], ['Coelho', 9]]) + 'Quantos votos o gato e o peixe tiveram juntos?', '10', '2|6|13|19', '6 + 4 = 10.'],
  ],
  22: [
    ['Rafa quer saber qual é o suco preferido da turma. O que ele deve fazer?', 'perguntar a cada colega e anotar', 'perguntar só a um amigo|escolher o suco de que ele gosta|contar as cadeiras|comprar todos os sucos', 'Para saber da turma toda, é preciso perguntar a todos.'],
    ['Gabi perguntou o suco preferido de 5 colegas. As respostas foram: uva, uva, laranja, uva, caju. Quantos votos a uva teve?', '3', '1|2|4|5', 'A palavra uva aparece 3 vezes.'],
    ['Em uma pesquisa com 20 crianças, 12 responderam “sim” e as outras responderam “não”. Quantas responderam “não”?', '8', '10|12|20|32', '20 − 12 = 8.'],
  ],
}

const enemF2 = {
  '01': [
    ['A tabela mostra quantas páginas tem cada livro.' + tabela(['Livro', 'Páginas'], [['Mar', 109], ['Lua', 190], ['Sol', 119], ['Rio', 91], ['Céu', 99]]) + 'Qual livro tem mais páginas?', 'Lua', 'Mar|Sol|Rio|Céu', '190 tem 1 centena e 9 dezenas. É o maior.'],
    ['Com os algarismos 4, 0 e 7, sem repetir, o maior número de três algarismos que se pode formar é', '740', '407|470|704|477', 'O maior algarismo fica na centena, e o seguinte, na dezena: 740.'],
    ['Em um prédio, a senha é o número que tem 3 centenas, nenhuma dezena e 5 unidades. A senha é', '305', '35|350|503|530', '3 centenas são 300. 300 + 5 = 305. O zero guarda o lugar da dezena.'],
  ],
  '02': [
    ['Em cada fila da figura há 10 bolas.' + colecao(48, 'bola') + 'Sem contar uma por uma, a melhor estimativa é que há perto de', '50', '10|20|100|500', 'São 4 filas de 10 e quase mais uma: perto de 50.'],
    ['Um pote cheio tem 100 balas. Outro pote igual está pela metade. Nesse segundo pote há perto de', '50', '2|10|100|200', 'A metade de 100 é 50.'],
    ['Um auditório tem 10 fileiras com 20 cadeiras cada uma, e quase todas estão ocupadas. O número de pessoas está mais perto de', '200', '20|30|100|1.000', '10 fileiras de 20 são 200 cadeiras: 10 × 20 = 200.'],
  ],
  '03': [
    ['Ana tem 34 figurinhas e Davi tem 27. É certo dizer que', 'Ana tem 7 a mais', 'Ana tem 7 a menos|Davi tem 7 a mais|Ana tem 13 a mais|os dois têm a mesma quantidade', '34 − 27 = 7.'],
    ['O time azul fez 18 pontos, e o time verde fez 25. Quantos pontos faltaram para o azul empatar?', '7', '6|13|17|43', '25 − 18 = 7.'],
  ],
  '04': [
    ['Cada placa vale 100, cada barra vale 10 e cada cubinho vale 1.' + dourado(243) + 'Que número está representado?', '243', '9|234|324|432', '200 + 40 + 3 = 243.'],
    ['Um caixa entregou 3 notas de R$ 100, 2 notas de R$ 10 e 6 moedas de R$ 1. O total foi', 'R$ 326', 'R$ 11|R$ 236|R$ 306|R$ 362', '300 + 20 + 6 = 326.'],
    ['Qual opção NÃO forma o número 150?', '100 + 5', '100 + 50|50 + 100|100 + 25 + 25|50 + 50 + 50', '100 + 5 = 105. As outras contas dão 150.'],
  ],
  '05': [
    ['Lia tinha 13 bolinhas e perdeu 5. Com quantas ela ficou?', '8', '5|7|9|18', '13 − 5 = 8.'],
    ['Bruno sabe que 8 + 6 = 14. Com essa conta, ele descobre também que 14 − 6 é', '8', '6|7|14|20', 'Se 8 + 6 = 14, então 14 − 6 = 8.'],
  ],
  '06': [
    ['Uma escola tem 135 alunos de manhã e 120 à tarde. Quantos alunos há ao todo?', '255', '15|155|235|265', '135 + 120 = 255.'],
    ['Um ônibus saiu com 42 pessoas. No ponto, desceram 15 e subiram 8. Quantas pessoas ficaram no ônibus?', '35', '19|27|49|65', '42 − 15 = 27. 27 + 8 = 35.'],
  ],
  '07': [
    ['Em cada mesa cabem 4 crianças. Quantas crianças cabem em 5 mesas?', '20', '9|16|24|45', '5 × 4 = 20.'],
    ['Um triciclo tem 3 rodas. Em uma loja há 6 triciclos. Quantas rodas há?', '18', '9|12|15|36', '6 × 3 = 18.'],
  ],
  '08': [
    ['Uma receita usa 6 ovos. Para fazer o dobro da receita, são necessários', '12 ovos', '3 ovos|8 ovos|18 ovos|36 ovos', 'O dobro de 6 é 2 × 6 = 12.'],
    ['Três irmãos dividiram 15 reais em partes iguais. Cada um ficou com a terça parte, que é', 'R$ 5', 'R$ 3|R$ 12|R$ 18|R$ 45', '15 ÷ 3 = 5.'],
    ['Nina tem 8 anos. A idade do primo é a metade da idade dela. A idade do avô é 9 vezes a idade do primo. O avô tem', '36 anos', '4 anos|32 anos|45 anos|72 anos', 'O primo tem 8 ÷ 2 = 4 anos. O avô tem 9 × 4 = 36 anos.'],
  ],
  '09': [
    ['Um sapo está no número 5 e pula de 5 em 5, para a frente. Os próximos números em que ele cai são', '10, 15, 20', '6, 7, 8|10, 20, 30|15, 25, 35|5, 10, 20', '5 + 5 = 10; 10 + 5 = 15; 15 + 5 = 20.'],
    ['Começando em 50 e diminuindo de 10 em 10, qual é o quarto número da sequência?', '20', '10|30|40|80', '50, 40, 30, 20. O quarto número é o 20.'],
    ['Uma sequência começa no 3 e aumenta de 3 em 3. Qual número faz parte dela?', '21', '13|20|22|23', '3, 6, 9, 12, 15, 18, 21.'],
  ],
  10: [
    ['Qual é a regra da sequência 100, 95, 90, 85?', 'diminui de 5 em 5', 'aumenta de 5 em 5|diminui de 10 em 10|diminui de 1 em 1|aumenta de 10 em 10', '100 − 5 = 95; 95 − 5 = 90; 90 − 5 = 85.'],
    ['Observe a faixa.' + fila(['bola', 'bola', 'estrela', 'bola', 'bola', 'estrela', 'bola', 'bola', 'estrela']) + 'O grupo de peças que se repete é', 'bola, bola, estrela', 'bola, estrela|estrela, estrela, bola|bola, bola, bola|estrela, bola, estrela', 'O grupo bola, bola, estrela aparece 3 vezes.'],
  ],
  11: [
    ['Qual número falta na sequência 12, 16, 20, __, 28?', '24', '21|22|25|26', 'Os números aumentam de 4 em 4: 20 + 4 = 24.'],
    ['Um semáforo mostra as luzes sempre na ordem verde, amarela, vermelha. Se a primeira luz foi verde, a sétima foi', 'verde', 'amarela|vermelha|azul|branca', 'A cada 3 luzes tudo se repete. A 4ª e a 7ª são verdes.'],
    ['Qual par de números completa a sequência 90, 80, __, 60, __?', '70 e 50', '70 e 40|75 e 55|80 e 50|100 e 70', 'A sequência diminui de 10 em 10: 80 − 10 = 70 e 60 − 10 = 50.'],
  ],
  12: [
    ['Observe o mapa. Cada lugar fica em uma letra e em um número.' + mapa(4, 4, [{ x: 0, y: 0, t: 'casa' }, { x: 2, y: 3, t: 'escola' }, { x: 3, y: 1, t: 'praça' }]) + 'A escola fica em', 'C4', 'A1|B4|C3|D2', 'A escola está na coluna C e na linha 4.'],
    ['Um robô está de frente para a porta. Ele vira para a direita e, depois, vira de novo para a direita. Agora a porta está', 'atrás dele', 'na frente dele|à direita dele|à esquerda dele|em cima dele', 'Duas viradas para o mesmo lado deixam o robô de costas para a porta.'],
  ],
  13: [
    ['A linha grossa mostra o caminho da casa até a escola.' + mapa(4, 4, [{ x: 0, y: 0, t: 'casa' }, { x: 2, y: 3, t: 'escola' }], 34, [[0, 0], [2, 0], [2, 3]]) + 'O caminho é', '2 quadrados para a direita e 3 para cima', '3 quadrados para a direita e 2 para cima|2 quadrados para a esquerda e 3 para cima|2 quadrados para a direita e 3 para baixo|4 quadrados para cima', 'De A até C são 2 quadrados. Da linha 1 até a linha 4 são 3.'],
    ['Na planta da sala de aula, a porta fica à esquerda e a janela fica à direita da lousa. Quem entra pela porta e quer chegar à janela, passando na frente da lousa, anda', 'da esquerda para a direita', 'da direita para a esquerda|de cima para baixo|para trás|em círculo', 'A porta está à esquerda da lousa, e a janela está à direita.'],
  ],
  14: [
    ['Qual destas figuras rola para qualquer lado?', 'esfera', 'cubo|pirâmide|bloco retangular|cone', 'A esfera é toda arredondada.'],
    ['Uma figura tem 6 faces, e todas são quadrados iguais. Essa figura é', 'o cubo', 'a pirâmide|o cone|o cilindro|a esfera', 'O dado é um cubo: tem 6 faces quadradas iguais.'],
    ['Observe a figura.' + esp('cilindro') + 'Qual objeto tem essa forma?', 'rolo de papel', 'dado|bola|caixa de leite|casquinha de sorvete', 'A figura é um cilindro, como o rolo de papel.'],
  ],
  15: [
    ['Qual destas figuras NÃO tem lados retos?', 'círculo', 'quadrado|triângulo|retângulo|losango', 'O círculo é todo curvo.'],
    ['Um triângulo e um quadrado foram desenhados com palitos, um palito em cada lado. Quantos palitos foram usados?', '7', '3|4|6|8', 'O triângulo tem 3 lados e o quadrado tem 4: 3 + 4 = 7.'],
    ['Cada face desta figura tem a forma de' + esp('bloco retangular'), 'retângulo', 'círculo|triângulo|estrela|oval', 'As 6 faces do bloco retangular são retângulos.'],
  ],
  16: [
    ['A unidade melhor para medir o comprimento de uma sala é o', 'metro', 'milímetro|litro|quilograma|minuto', 'O metro mede comprimentos como o de uma sala.'],
    ['Um lápis tem 15 cm, e uma caneta tem 12 cm. O lápis é maior quantos centímetros?', '3 cm', '2 cm|5 cm|17 cm|27 cm', '15 − 12 = 3.'],
    ['Uma mesa quadrada tem 1 metro em cada lado. Uma fita vai dar a volta toda na mesa. A fita deve ter', '4 metros', '1 metro|2 metros|3 metros|8 metros', '1 + 1 + 1 + 1 = 4.'],
  ],
  17: [
    ['A quantidade de água de uma caixa-d’água é medida em', 'litros', 'metros|horas|quilogramas|centímetros', 'O litro mede a capacidade.'],
    ['Uma jarra cheia enche 6 copos. Duas jarras iguais enchem', '12 copos', '3 copos|6 copos|8 copos|18 copos', '6 + 6 = 12.'],
    ['Uma melancia tem 8 kg, e um mamão tem 2 kg. Quantos mamões iguais a esse têm a mesma massa da melancia?', '4', '2|6|8|10', '2 + 2 + 2 + 2 = 8. São 4 mamões.'],
  ],
  18: [
    ['As férias de Otávio vão do dia 5 ao dia 12 de julho, contando os dois dias. Quantos dias ele tem de férias?', '8', '6|7|12|17', '5, 6, 7, 8, 9, 10, 11, 12: são 8 dias.'],
    ['Observe o calendário.' + calendario(2027, 4) + 'A festa será na última sexta-feira de maio de 2027. A data da festa é', '28 de maio', '21 de maio|27 de maio|29 de maio|31 de maio', 'As sextas-feiras são 7, 14, 21 e 28.'],
    ['Um bebê nasceu em março e fará a foto de 3 meses. A foto será feita em', 'junho', 'abril|maio|julho|dezembro', 'Abril, maio, junho: 3 meses depois de março.'],
  ],
  19: [
    ['O filme começou quando o relógio marcava ' + digital(14) + ' e terminou às ' + digital(16) + ' Quanto tempo durou o filme?', '2 horas', '1 hora|3 horas|14 horas|16 horas', '16 − 14 = 2.'],
    ['Uma aula de música começa às 9:00 e dura 30 minutos. O relógio digital vai marcar, no fim da aula,', '9:30', '8:30|9:03|10:00|10:30', '30 minutos depois das 9:00 são 9:30.'],
  ],
  20: [
    ['Quantas moedas de 50 centavos valem 2 reais?', '4', '2|3|5|10', 'Duas moedas de 50 centavos valem 1 real. Para 2 reais são 4.'],
    ['Heitor tem estas notas.' + dinheiro([10, 5, 5]) + 'Ele quer trocar tudo por uma nota só, com o mesmo valor. Ele deve pedir uma nota de', 'R$ 20', 'R$ 5|R$ 10|R$ 50|R$ 100', '10 + 5 + 5 = 20.'],
  ],
  21: [
    ['Em um saco há 9 bolas verdes e 1 bola branca. Tirar uma bola branca, sem olhar, é', 'pouco provável', 'muito provável|impossível|certo|mais provável do que tirar verde', 'Só 1 das 10 bolas é branca.'],
    ['Qual destes acontecimentos é impossível?', 'um dado comum mostrar o número 9', 'chover em janeiro|sair coroa em uma moeda|um dado comum mostrar o número 6|encontrar um amigo na praça', 'O dado comum vai só de 1 a 6.'],
    ['Uma roleta tem 8 partes iguais: 6 azuis, 1 verde e 1 amarela. O resultado mais provável é', 'azul', 'verde|amarela|vermelha|verde ou amarela', 'Das 8 partes, 6 são azuis.'],
  ],
  22: [
    ['A tabela mostra os esportes de duas turmas ' + FIC + '.' + tabela(['Turma', 'Futebol', 'Natação'], [['A', 12, 8], ['B', 9, 13]]) + 'Quantos alunos fazem natação nas duas turmas juntas?', '21', '8|13|20|42', '8 + 13 = 21.'],
    ['O gráfico mostra os livros lidos por quatro crianças ' + FIC + '.' + barras('Livros lidos', ['Ana', 'Caio', 'Iara', 'Téo'], [6, 3, 9, 5], 'livros', 'criança') + 'Quem leu o triplo do que Caio leu?', 'Iara', 'Ana|Téo|Caio|Ana e Téo juntos', 'Caio leu 3 livros. O triplo é 3 × 3 = 9, que é o de Iara.'],
  ],
  23: [
    ['Uma turma vai fazer uma pesquisa sobre animais de estimação. A melhor pergunta é:', 'Qual animal você tem em casa?', 'Qual é o seu nome?|Que horas são?|Você gosta de escola?|Quanto custa a ração?', 'A pergunta precisa tratar do assunto da pesquisa.'],
    ['Yasmin anotou um risco para cada voto: suco, 7 riscos; água, 9 riscos; leite, 4 riscos. Quantas pessoas votaram?', '20', '9|13|16|21', '7 + 9 + 4 = 20.'],
    ['Em um gráfico de colunas, a cor azul teve 8 votos e a cor verde teve 4. A coluna azul deve ter', 'o dobro da altura da verde', 'a metade da altura da verde|a mesma altura da verde|o triplo da altura da verde|4 vezes a altura da verde', '8 é o dobro de 4.'],
  ],
}

const enemF3 = {
  '01': [
    ['O contador de uma bicicleta marca dois mil e quarenta metros. Escrito com algarismos, esse número é', '2.040', '240|2.004|2.400|20.040', 'Dois mil é 2.000. 2.000 + 40 = 2.040.'],
    ['Cinco cidades têm 3.150, 3.510, 3.051, 3.501 e 3.105 habitantes. O maior desses números é', '3.510', '3.051|3.150|3.501|3.105', 'Todos têm 3 milhares. Os maiores têm 5 centenas: 3.501 e 3.510. O 3.510 tem mais dezenas.'],
  ],
  '02': [
    ['O número 4.306 é igual a', '4.000 + 300 + 6', '400 + 30 + 6|4.000 + 30 + 6|4.000 + 300 + 60|4.000 + 3.000 + 6', 'São 4 milhares, 3 centenas, nenhuma dezena e 6 unidades: 4.000 + 300 + 6 = 4.306.'],
    ['Uma fábrica guarda parafusos em caixas de 1.000, sacos de 100 e pacotes de 10. Um pedido teve 2 caixas, 5 sacos e 8 pacotes. Foram pedidos', '2.580 parafusos', '258 parafusos|2.508 parafusos|2.850 parafusos|25.080 parafusos', '2.000 + 500 + 80 = 2.580.'],
    ['Caio digitou 7.284 na calculadora. Com uma única subtração, ele quer que o algarismo 2 vire 0, sem mudar os outros. Ele deve subtrair', '200', '2|20|284|2.000', 'O 2 está na ordem das centenas e vale 200: 7.284 − 200 = 7.084.'],
  ],
  '03': [
    ['Lara sabe que 6 × 4 = 24. Com essa conta, ela descobre que 6 × 5 é igual a', '30', '25|28|29|34', 'É mais um grupo de 6: 24 + 6 = 30.'],
    ['Para somar 9 + 7 de cabeça, Téo fez 10 + 7 e tirou 1. O resultado é', '16', '15|17|18|97', '10 + 7 = 17 e 17 − 1 = 16.'],
  ],
  '04': [
    ['A reta mostra a rua da escola. As marcas estão à mesma distância uma da outra.' + reta(5, { 0: '0', 1: '100', 2: '200', 5: '500' }, [{ v: 4, t: 'E' }]) + 'A escola (E) está no número', '400', '300|350|450|500', 'As marcas vão de 100 em 100. A escola está na marca depois do 300.'],
    ['Na reta numérica, uma formiga está no 35, anda 20 para a frente e volta 5. Ela para no', '50', '10|45|55|60', '35 + 20 = 55 e 55 − 5 = 50.'],
    ['Na reta numérica, qual número fica bem no meio de 200 e 300?', '250', '205|210|225|275', 'De 200 a 300 são 100. A metade é 50: 200 + 50 = 250.'],
  ],
  '05': [
    ['Para calcular 199 + 56, um jeito rápido e certo é fazer', '200 + 56 − 1', '200 + 56 + 1|200 + 56|190 + 56|200 − 56', '199 é 200 − 1. Então 199 + 56 = 200 + 56 − 1 = 255.'],
    ['Uma biblioteca tinha 480 livros, ganhou 135 e emprestou 90. Quantos livros ficaram nela?', '525', '255|435|570|705', '480 + 135 = 615 e 615 − 90 = 525.'],
  ],
  '06': [
    ['Um álbum tem 300 figurinhas. Kauã já colou 178. Quantas faltam?', '122', '112|132|222|478', '300 − 178 = 122.'],
    ['Em um jogo, Sofia fez 245 pontos. Ela fez 60 pontos a mais do que Miguel. Miguel fez', '185 pontos', '175 pontos|205 pontos|245 pontos|305 pontos', '245 − 60 = 185.'],
  ],
  '07': [
    ['Um cinema tem 10 fileiras com 8 poltronas em cada uma. Quantas poltronas há?', '80', '18|40|88|108', '10 × 8 = 80.'],
    ['Cada pacote tem 4 pilhas e custa 5 reais. Quem compra 7 pacotes leva', '28 pilhas e paga R$ 35', '11 pilhas e paga R$ 12|28 pilhas e paga R$ 20|35 pilhas e paga R$ 28|28 pilhas e paga R$ 5', '7 × 4 = 28 pilhas e 7 × 5 = 35 reais.'],
  ],
  '08': [
    ['A professora vai repartir 36 lápis igualmente entre 4 grupos. Cada grupo recebe', '9 lápis', '4 lápis|8 lápis|32 lápis|40 lápis', '36 ÷ 4 = 9.'],
    ['Em cada carro cabem 5 pessoas. Quantos carros, no mínimo, são necessários para levar 23 pessoas?', '5', '3|4|6|18', '4 carros levam 20 pessoas e sobram 3. É preciso mais um: 4 + 1 = 5.'],
    ['Uma fita de 50 cm foi cortada em pedaços de 8 cm. Quantos centímetros de fita sobraram?', '2', '0|4|6|8', 'São 6 pedaços: 6 × 8 = 48. 50 − 48 = 2.'],
  ],
  '09': [
    ['Uma pizza foi dividida em 10 pedaços iguais. Um pedaço é', 'a décima parte da pizza', 'a metade da pizza|a quinta parte da pizza|a terça parte da pizza|a quarta parte da pizza', '10 partes iguais: cada uma é a décima parte.'],
    ['Uma turma tem 28 alunos, e a quarta parte usa óculos. Quantos alunos usam óculos?', '7', '4|14|24|32', '28 ÷ 4 = 7.'],
    ['Bia tinha 30 balas. Deu a metade para Caio e a terça parte para Lara. Quantas balas sobraram para Bia?', '5', '10|15|20|25', 'Metade: 30 ÷ 2 = 15. Terça parte: 30 ÷ 3 = 10. 30 − 15 − 10 = 5.'],
  ],
  10: [
    ['Em uma sequência, cada número é o anterior mais 25. Se o primeiro é 50, o quinto é', '150', '75|125|175|250', '50, 75, 100, 125, 150.'],
    ['Um reservatório tinha 900 litros e perde 150 litros por dia. No fim do 4º dia ele tem', '300 litros', '150 litros|450 litros|600 litros|750 litros', '900, 750, 600, 450, 300. São 4 dias.'],
  ],
  11: [
    ['Qual conta tem o mesmo resultado de 14 + 6?', '12 + 8', '14 + 8|10 + 6|15 + 6|20 + 1', '14 + 6 = 20 e 12 + 8 = 20.'],
    ['Ana e Davi têm a mesma quantia. Ana tem 25 reais no bolso e 15 no cofre. Davi tem 30 reais no bolso. No cofre, Davi tem', 'R$ 10', 'R$ 5|R$ 15|R$ 20|R$ 40', '25 + 15 = 40. Para Davi: 40 − 30 = 10.'],
    ['Qual igualdade é verdadeira?', '50 − 20 = 40 − 10', '50 − 20 = 30 − 10|50 + 20 = 60 + 20|50 − 20 = 20 + 20|50 + 20 = 80 − 20', '50 − 20 = 30 e 40 − 10 = 30.'],
  ],
  12: [
    ['O mapa mostra o passeio de um cachorro, da casa até a praça.' + mapa(5, 4, [{ x: 0, y: 3, t: 'casa' }, { x: 4, y: 1, t: 'praça' }], 34, [[0, 3], [3, 3], [3, 1], [4, 1]]) + 'Quantas vezes o cachorro mudou de direção?', '2', '1|3|4|6', 'Ele andou para a direita, virou para baixo (1) e virou para a direita (2).'],
    ['Pedro sai de casa, anda 3 quadras para o norte e 2 para o leste. Para voltar para casa pelo mesmo caminho, ele anda', '2 quadras para o oeste e 3 para o sul', '3 quadras para o norte e 2 para o leste|2 quadras para o leste e 3 para o norte|2 quadras para o leste e 3 para o sul|3 quadras para o sul e 2 para o leste', 'Na volta, os sentidos se invertem: leste vira oeste e norte vira sul.'],
  ],
  13: [
    ['Uma tenda tem a base quadrada e 4 lados em forma de triângulo, que se juntam em uma ponta. A tenda tem a forma de', 'pirâmide', 'cone|cubo|cilindro|bloco retangular', 'Base quadrada e faces triangulares: pirâmide.'],
    ['Para fazer um sorvete, o vendedor pôs uma bola em cima de uma casquinha.' + lado(esp('esfera'), esp('cone')) + 'As duas partes lembram, nesta ordem,', 'esfera e cone', 'cone e esfera|círculo e triângulo|esfera e cilindro|esfera e pirâmide', 'A bola é uma esfera, e a casquinha é um cone.'],
    ['Entre uma lata, um dado, um tijolo, uma bola e um livro, quantos objetos têm só faces planas?', '3', '1|2|4|5', 'O dado, o tijolo e o livro. A lata e a bola têm partes curvas.'],
  ],
  14: [
    ['Ao montar esta planificação, obtém-se um' + planif('cilindro'), 'cilindro', 'cone|cubo|prisma|esfera', 'Dois círculos e um retângulo formam o cilindro.'],
    ['Ao montar esta planificação, obtém-se uma pirâmide.' + planif('pirâmide', 4) + 'Quantas faces ela tem?', '5', '3|4|6|8', 'São 4 triângulos e 1 quadrado: 4 + 1 = 5.'],
    ['Lucas quer montar um cubo com cartolina. Ele precisa recortar', '6 quadrados iguais', '4 quadrados iguais|6 triângulos iguais|2 círculos e 1 retângulo|8 quadrados iguais', 'O cubo tem 6 faces quadradas.'],
  ],
  15: [
    ['Uma figura tem 4 lados iguais e 4 cantos retos. Ela é um', 'quadrado', 'triângulo|trapézio|círculo|cubo', 'Quatro lados iguais e quatro cantos retos: quadrado.'],
    ['Um trapézio e um triângulo têm juntos quantos vértices?' + lado(forma('trapézio'), forma('triângulo')), '7', '3|4|6|8', 'O trapézio tem 4 vértices, e o triângulo tem 3: 4 + 3 = 7.'],
    ['A figura abaixo tem os lados opostos paralelos e nenhum canto reto.' + forma('paralelogramo') + 'Ela é um', 'paralelogramo', 'quadrado|retângulo|triângulo|círculo', 'Quatro lados, com os opostos paralelos: paralelogramo.'],
  ],
  16: [
    ['Duas figuras são congruentes quando', 'têm a mesma forma e o mesmo tamanho', 'têm a mesma cor|têm a mesma forma e tamanhos diferentes|têm nomes parecidos|estão na mesma posição', 'Uma encaixa exatamente sobre a outra.'],
    ['Observe a malha.' + malha(20, 6, [[[1, 5], [4, 5], [4, 1]], [[6, 5], [9, 5], [6, 1]], [[11, 5], [13, 5], [13, 1]], [[15, 5], [18, 5], [15, 3]]]) + 'Contando da esquerda para a direita, os triângulos congruentes são', 'o 1º e o 2º', 'o 1º e o 3º|o 2º e o 4º|o 3º e o 4º|o 1º e o 4º', 'O 1º e o 2º têm lados de 3 e de 4 quadradinhos. O 2º é o 1º virado.'],
    ['Uma folha quadrada foi dobrada ao meio, de um canto ao outro, e cortada na dobra. As duas partes são', 'triângulos congruentes', 'quadrados congruentes|triângulos de tamanhos diferentes|retângulos congruentes|círculos iguais', 'A dobra divide o quadrado em dois triângulos que se sobrepõem.'],
  ],
  17: [
    ['Ana mediu a mesa com o seu palmo e achou 8. O pai mediu a mesma mesa com o palmo dele e achou 6. Isso aconteceu porque', 'o palmo do pai é maior', 'a mesa encolheu|o palmo de Ana é maior|os palmos são iguais|o pai contou errado', 'Com uma unidade maior, cabem menos unidades.'],
    ['Uma sala foi medida com passos de quatro pessoas. O maior número de passos foi de quem tem', 'o passo mais curto', 'o passo mais longo|o passo médio|mais idade|a voz mais alta', 'Quanto menor o passo, mais passos são necessários.'],
    ['Um corredor tem 12 metros. Medido com uma vara de 2 metros, o resultado é', '6 varas', '2 varas|10 varas|14 varas|24 varas', '12 ÷ 2 = 6.'],
  ],
  18: [
    ['Para saber quanto tempo um colega leva para dar uma volta na quadra, o melhor instrumento é', 'o cronômetro', 'a régua|a balança|o termômetro|o copo medidor', 'O cronômetro mede o tempo.'],
    ['A unidade mais apropriada para medir a distância entre duas cidades é o', 'quilômetro', 'centímetro|milímetro|litro|minuto', 'Distâncias grandes são medidas em quilômetros.'],
    ['A dose de um xarope foi escrita na receita. A unidade mais provável é', '5 mililitros', '5 litros|5 metros|5 quilogramas|5 horas', 'Uma colher de xarope tem poucos mililitros. Cinco litros seriam uma garrafa enorme.'],
  ],
  19: [
    ['Uma estante tem 2 metros de altura. Em centímetros, a altura é', '200', '2|20|120|2.000', '1 metro tem 100 centímetros: 2 × 100 = 200.'],
    ['A espessura de uma moeda é de cerca de', '2 milímetros', '2 centímetros|2 metros|2 quilômetros|20 centímetros', 'A moeda é bem fina: poucos milímetros.'],
    ['Uma corda de 3 metros foi cortada em pedaços de 50 cm. Quantos pedaços foram obtidos?', '6', '3|5|15|60', '3 metros são 300 cm. Cabem 6 pedaços de 50 cm: 6 × 50 = 300.'],
  ],
  20: [
    ['Meio litro de suco é o mesmo que', '500 mL', '5 mL|50 mL|250 mL|1.000 mL', '1 litro tem 1.000 mL. A metade é 1.000 ÷ 2 = 500.'],
    ['Uma padaria usou 4 pacotes de farinha de 500 g. Ao todo, usou', '2 kg', '1 kg|4 kg|5 kg|20 kg', '4 × 500 = 2.000 gramas, que são 2 kg.'],
    ['Quatro produtos trazem no rótulo: 900 g, 1 kg, 750 g e 1 kg e 200 g. O mais pesado é o de', '1 kg e 200 g', '900 g|1 kg|750 g|950 g', '1 kg são 1.000 g. 1 kg e 200 g são 1.200 g.'],
  ],
  21: [
    ['Observe as figuras.' + malha(16, 6, [[[1, 1], [5, 1], [5, 4], [1, 4]], [[7, 1], [9, 1], [9, 5], [7, 5]], [[11, 1], [14, 1], [14, 5], [11, 5]]]) + 'Contando da esquerda para a direita, é certo dizer que', 'a 1ª e a 3ª ocupam a mesma área', 'a 2ª ocupa a maior área|todas ocupam a mesma área|a 1ª ocupa a metade da área da 3ª|a 3ª ocupa a menor área', '1ª: 4 × 3 = 12 quadradinhos; 2ª: 2 × 4 = 8; 3ª: 3 × 4 = 12.'],
    ['Uma folha cobre exatamente um caderno aberto. Fechado, o caderno é coberto por', 'metade da folha', 'duas folhas|uma folha inteira|três folhas|um terço da folha', 'Fechado, o caderno ocupa a metade da área.'],
    ['Para cobrir o tampo de uma mesa foram usados 24 azulejos iguais. Para cobrir uma mesa com a metade dessa área são usados', '12 azulejos', '6 azulejos|22 azulejos|26 azulejos|48 azulejos', '24 ÷ 2 = 12.'],
  ],
  22: [
    ['Uma peça de teatro começou às 15h20 e terminou às 16h10. A duração da peça foi de', '50 minutos', '10 minutos|30 minutos|1 hora e 10 minutos|1 hora e 30 minutos', 'Das 15h20 às 16h são 40 minutos. 40 + 10 = 50.'],
    ['O treino de Nina dura 1 hora e 30 minutos e termina às 11h. Ele começa às', '9h30', '9h|10h|10h30|12h30', '1 hora antes das 11h são 10h. Mais 30 minutos antes: 9h30.'],
  ],
  23: [
    ['Que horas o relógio marca?' + relogio(4, 30), '4h30', '6h20|4h06|5h30|6h04', 'O ponteiro menor está entre o 4 e o 5, e o maior está no 6: 30 minutos.'],
    ['São 20 para as 3 da tarde. Em um relógio digital aparece', '14:40', '15:20|14:20|15:40|03:20', 'Faltam 20 minutos para as 15h: 14:40.'],
    ['Um anúncio dura 2 minutos. Em segundos, ele dura', '120', '20|60|102|200', '1 minuto tem 60 segundos: 2 × 60 = 120.'],
  ],
  24: [
    ['Um caderno custa R$ 18. Heitor pagou com uma nota de R$ 50. Ele recebeu de troco', 'R$ 32', 'R$ 22|R$ 38|R$ 42|R$ 68', '50 − 18 = 32.'],
    ['Na loja A, 3 camisetas custam R$ 60. Na loja B, cada camiseta custa R$ 25. Para comprar 3 camisetas gastando menos, é melhor', 'a loja A, com economia de R$ 15', 'a loja B, com economia de R$ 35|a loja A, com economia de R$ 35|a loja B, com economia de R$ 15|qualquer uma, pois o preço é igual', 'Loja B: 3 × 25 = 75. 75 − 60 = 15 reais a mais.'],
  ],
  25: [
    ['Ao jogar um dado comum, quantos resultados diferentes podem sair?', '6', '1|2|3|12', 'Podem sair 1, 2, 3, 4, 5 ou 6.'],
    ['Em uma urna há 5 fichas vermelhas, 3 azuis e 2 amarelas. A cor com menor chance de sair é', 'amarela', 'vermelha|azul|vermelha ou azul|verde', 'Há só 2 fichas amarelas. Verde não é um resultado possível.'],
    ['Duas moedas são jogadas ao mesmo tempo. Qual resultado NÃO é possível?', 'três caras', 'duas caras|duas coroas|uma cara e uma coroa|nenhuma cara', 'Com duas moedas, saem no máximo duas caras.'],
  ],
  26: [
    ['A tabela mostra as vendas de uma cantina ' + FIC + '.' + tabela(['Dia', 'Suco', 'Água'], [['Segunda', 24, 30], ['Terça', 35, 28], ['Quarta', 27, 33]]) + 'Em qual dia a cantina vendeu mais bebidas?', 'terça', 'segunda|quarta|segunda e quarta empatadas|os três dias empatados', 'Segunda: 24 + 30 = 54. Terça: 35 + 28 = 63. Quarta: 27 + 33 = 60.'],
    ['O gráfico mostra quantas árvores cada turma plantou ' + FIC + '.' + barras('Árvores plantadas', ['3º A', '3º B', '3º C', '3º D'], [20, 35, 15, 30], 'árvores', 'turma') + 'A meta da escola é de 120 árvores. Quantas ainda faltam?', '20', '10|30|100|120', '20 + 35 + 15 + 30 = 100. 120 − 100 = 20.'],
  ],
  27: [
    ['O gráfico mostra a cor preferida de uma turma ' + FIC + '.' + barras('Cor preferida', ['Azul', 'Verde', 'Rosa', 'Preto'], [12, 6, 9, 3], 'votos', 'cor') + 'A cor de menor frequência é', 'preto', 'azul|verde|rosa|branco', 'A coluna mais baixa é a do preto, com 3 votos.'],
    ['A tabela mostra como os alunos vão à escola ' + FIC + '.' + tabela(['Turno', 'A pé', 'Ônibus'], [['Manhã', 40, 25], ['Tarde', 30, 45]]) + 'É certo dizer que, no turno da tarde,', 'mais alunos vão de ônibus', 'mais alunos vão a pé|os dois grupos são iguais|ninguém vai a pé|vão a pé mais alunos do que de manhã', 'À tarde são 45 de ônibus e 30 a pé.'],
  ],
  28: [
    ['Para saber a merenda preferida dos 40 alunos do 3º ano, o melhor caminho é', 'perguntar aos 40 alunos e contar os votos', 'perguntar só aos amigos|olhar o cardápio de outra escola|perguntar só à professora|escolher a merenda mais cara', 'Com poucos alunos, dá para ouvir todos.'],
    ['Em uma pesquisa com 50 pessoas, 21 escolheram praia, 17 escolheram campo e as outras escolheram cidade. Quantas escolheram cidade?', '12', '4|8|38|88', '21 + 17 = 38 e 50 − 38 = 12.'],
    ['Paula anotou os votos: gato 14, cão 20 e peixe 6. Para mostrar os votos em um gráfico de colunas, ela precisa de', '3 colunas', '1 coluna|2 colunas|6 colunas|40 colunas', 'É uma coluna para cada animal.'],
  ],
}
const doAno = (ano, o) => Object.fromEntries(Object.entries(o).map(([k, q]) => [`EF0${ano}MA${k}`, q]))
export default { ...doAno(1, enemF1), ...doAno(2, enemF2), ...doAno(3, enemF3) }
