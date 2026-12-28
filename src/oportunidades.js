// Provas e olimpíadas mostradas nas páginas /ensino-fundamental e /ensino-medio.
// "aqui" diz o que o site já oferece para cada prova: atualize quando sair material novo.
const COLEGIOS = 'As vagas são disputadas em uma seleção pública, e as regras saem no edital de cada ano.'

export const OPORTUNIDADES = {
  'ensino-fundamental': {
    chamada: 'Aprenda matemática um passo de cada vez, do 1º ao 9º ano, e chegue com confiança às olimpíadas e aos concursos de bons colégios.',
    grupos: [
      { quando: 'Do 2º ao 5º ano', provas: [
        { nome: 'Olimpíada Mirim (OBMEP)', texto: 'É a olimpíada de matemática para os mais novos, com problemas curiosos que pedem mais raciocínio do que conta. Quem faz a inscrição é a escola.', aqui: 'Comece pelas listas de Desafio do seu ano.' },
      ] },
      { quando: '5º ano', provas: [
        { nome: 'Colégio Pedro II', texto: `Colégio federal no Rio de Janeiro. No 5º ano, você pode tentar uma vaga para o 6º ano. ${COLEGIOS}`, aqui: 'Treine com as listas do 5º ano e reveja as do 4º.', link: ['/5-ano', 'Assuntos do 5º ano'] },
        { nome: 'Colégio Militar', texto: 'Há Colégios Militares em várias cidades do Brasil. O concurso para o 6º ano tem prova de matemática e de português, e há limite de idade.', aqui: 'Treine com as listas do 5º ano e reveja as do 4º.', link: ['/5-ano', 'Assuntos do 5º ano'] },
      ] },
      { quando: 'Do 6º ao 9º ano', provas: [
        { nome: 'OBMEP', texto: 'A Olimpíada Brasileira de Matemática das Escolas Públicas também aceita escolas particulares. Quem ganha medalha pode ser convidado para programas de estudo de matemática.', aqui: 'As listas de Desafio ajudam a treinar problemas com mais de um passo.' },
      ] },
      { quando: '9º ano', provas: [
        { nome: 'Colégio Pedro II', texto: `No 9º ano, você pode tentar uma vaga para a 1ª série do Ensino Médio. ${COLEGIOS}`, aqui: 'Treine com as listas do 9º ano e reveja as do 8º.', link: ['/9-ano', 'Assuntos do 9º ano'] },
        { nome: 'Colégio Militar', texto: 'O concurso para o 1º ano do Ensino Médio também tem prova de matemática e de português, e há limite de idade.', aqui: 'Treine com as listas do 9º ano e reveja as do 8º.', link: ['/9-ano', 'Assuntos do 9º ano'] },
      ] },
    ],
  },
  'ensino-medio': {
    chamada: 'Estude matemática no seu ritmo e prepare-se, desde o 1º ano, para as provas que levam à universidade e às escolas militares.',
    grupos: [
      { quando: 'Do 1º ao 3º ano', provas: [
        { nome: 'PISM', texto: 'É a seleção da Universidade Federal de Juiz de Fora (UFJF), feita em três provas: uma no fim de cada ano do Ensino Médio. Para concorrer à vaga no 3º ano, é preciso ter feito as provas desde o 1º.', aqui: 'Cada assunto do 1º ano tem questões no padrão do PISM, e vários trazem também questões de provas antigas. As do 2º e do 3º ano estão em preparação.', link: ['/1-ano-medio', 'Assuntos do 1º ano'] },
        { nome: 'OBMEP', texto: 'A olimpíada de matemática continua no Ensino Médio. Uma medalha pode abrir portas: algumas universidades públicas, como a USP e a Unicamp, têm vagas para medalhistas de olimpíadas.', aqui: 'As listas de Desafio do 1º ano ajudam a treinar problemas com mais de um passo.', link: ['/1-ano-medio', 'Assuntos do 1º ano'] },
      ] },
      { quando: '1º e 2º anos', provas: [
        { nome: 'ENEM como treineiro', texto: 'Você faz a mesma prova de quem está terminando a escola, para conhecer o exame e descobrir o que falta estudar. A nota de treineiro não vale para entrar na universidade.', aqui: 'Todos os assuntos têm questões no padrão do ENEM, com gabarito.', link: ['/2-ano-medio', 'Assuntos do 2º ano'] },
      ] },
      { quando: '3º ano', provas: [
        { nome: 'ENEM', texto: 'Agora a nota vale. Com ela, você pode concorrer a vagas em universidades públicas pelo SiSU e a bolsas em universidades particulares pelo Prouni.', aqui: 'Todos os assuntos do 3º ano têm questões no padrão do ENEM, com as mais difíceis das provas antigas.', link: ['/3-ano-medio', 'Assuntos do 3º ano'] },
        { nome: 'UERJ', texto: 'O vestibular da Universidade do Estado do Rio de Janeiro tem duas fases: o Exame de Qualificação, com questões objetivas, e o Exame Discursivo.', aqui: 'As questões do ENEM treinam a leitura de situações, gráficos e tabelas.' },
        { nome: 'ITA e IME', texto: 'O Instituto Tecnológico de Aeronáutica e o Instituto Militar de Engenharia formam engenheiros. As provas de matemática estão entre as mais difíceis do país.', aqui: 'Use o site para deixar a base firme. Depois, complete com as provas antigas do ITA e do IME, que vão além da BNCC.' },
        { nome: 'AFA, EsPCEx, Escola Naval e EFOMM', texto: 'Formam oficiais da Aeronáutica (AFA), do Exército (EsPCEx), da Marinha (Escola Naval) e da Marinha Mercante (EFOMM). A matemática faz parte da seleção. Confira cedo o limite de idade e as outras exigências.', aqui: 'Revise os assuntos dos três anos e complete com as provas antigas de cada escola.' },
      ] },
    ],
  },
}
