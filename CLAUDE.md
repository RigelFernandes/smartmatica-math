# SmartMatICA Matemática

Site de listas de exercícios em PDF para o Ensino Fundamental e o Ensino Médio, organizado por ano escolar e por habilidade da BNCC. A criança escolhe o assunto, baixa a lista, imprime e confere no gabarito.

- 247 habilidades (1º ao 9º ano), cada uma com 6 listas e 6 gabaritos: listas 1 e 2 Aquecimento, 3 e 4 Prática, 5 e 6 Desafio.
- Ensino Fundamental: as 247 habilidades têm seis listas e PDF do ENEM.
- Ensino Médio: as mesmas 43 habilidades (EM13MAT101 a EM13MAT511) se repetem nos três anos, em `/1-ano-medio` a `/3-ano-medio`. O 1º ano tem listas, PDF do PISM e PDF do ENEM; o 2º e o 3º têm só o PDF do ENEM, e as listas estão em preparação.
- Responda e escreva em português do Brasil. Textos do site e das questões usam linguagem simples, para crianças.
- A página principal (smartmatica.com) é outro repositório, na pasta `../home`. O texto dos cursos fica em `../home/src/cursos.js`.

## Comandos

```bash
npm install
npm run dev               # http://localhost:5174 (a página principal usa a 5173)
npm run build             # gera dist/ e uma página HTML por rota
npm run preview           # abre a versão final
npm run pdfs EF07MA08     # gera os PDFs só das habilidades citadas (aceita várias)
npm run pdfs EM13MAT302   # Ensino Médio: gera as listas, o PDF do PISM e o do ENEM
npm run pdfs EF06MA16 -- --so=enem     # só o PDF do ENEM de uma habilidade do Fundamental
node scripts/enem/mapa.mjs             # refaz a planilha do mapa do ENEM no Fundamental
npm run pdfs EM13MAT302 -- --so=enem   # só o PDF do ENEM (ou --so=pism, --so=listas), nos três anos
npm run pdfs 2-ano-medio/EM13MAT302    # só o 2º ano
npm run pdfs              # gera TODOS os PDFs: evite, muda milhares de arquivos
```

`npm run pdfs` precisa de Node 22.12 ou mais novo e do Google Chrome. Se o Chrome não for encontrado, use `CHROME=/usr/bin/google-chrome npm run pdfs EF07MA08`. O notebook Windows tem Node 20: gere os PDFs no Ubuntu.

Para ler as questões e respostas de uma lista sem gerar PDF (aqui, a lista 3 da EF07MA08):

```bash
node --input-type=module -e "import { montar } from './scripts/gerar-pdfs.mjs'; for (const q of montar('EF07MA08', 3).qs) console.log('P:', q.q, '\nR:', q.a, '\n')"
```

## Onde fica cada coisa

| Caminho | Conteúdo |
|---|---|
| `src/data/bncc.json` | Habilidades: `codigo`, `ano`, `titulo` (curto e fácil), `unidade`, `objetos`, `texto` (oficial da BNCC, não alterar) |
| `src/data/bncc-medio.json` | Habilidades do Ensino Médio: `codigo`, `titulo`, `unidade` (competência específica), `texto` (oficial da BNCC, não alterar) |
| `src/data/listas.json` | Listas que aparecem no site. Escrito pelo gerador |
| `src/oportunidades.js` | Provas e olimpíadas das páginas `/ensino-fundamental` e `/ensino-medio`. Atualize o campo `aqui` quando sair material novo |
| `src/paginas/`, `src/componentes/`, `src/estilo.css` | Páginas, menu, busca e estilo |
| `public/pdfs/<CODIGO>/` | `<CODIGO>-lista-N.pdf` e `<CODIGO>-lista-N-gabarito.pdf` |
| `scripts/gerar-pdfs.mjs` | Monta as listas em HTML e imprime em PDF pelo Chrome |
| `scripts/exercicios/ano1.mjs` a `ano5.mjs`, `ano7.mjs` a `ano9.mjs` | Questões desses anos |
| `scripts/exercicios/numeros.mjs`, `algebra-geometria.mjs`, `medidas-estatistica.mjs` | Questões do 6º ano |
| `scripts/exercicios/medio1.mjs` e `medio1b.mjs` | Questões do 1º ano do Ensino Médio (101 a 316 e 401 a 511) |
| `scripts/pism/modulo1.mjs` | Questões no padrão do PISM criadas para cada habilidade e a lista de questões antigas que a treinam |
| `scripts/pism/antigas.mjs` e `antigas/` | Gabarito, resolução e imagem das questões antigas do PISM |
| `scripts/enem/medio1.mjs` e `medio1b.mjs` | Questões no padrão do ENEM criadas para cada habilidade (101 a 316 e 401 a 511) |
| `scripts/enem/medio2.mjs` e `medio3.mjs` | Questões no padrão do ENEM criadas para o 2º e o 3º ano |
| `scripts/enem/fund1.mjs`, `fund2.mjs` e `fund3.mjs` | Questões no padrão do ENEM criadas para o Fundamental: 1º ao 3º, 4º ao 6º e 7º ao 9º ano |
| `scripts/enem/fundamental.mjs` | Questões antigas do ENEM que o aluno de cada ano do Fundamental já consegue resolver |
| `scripts/enem/mapa-fundamental.csv` | O mesmo mapa em planilha. Escrito por `mapa.mjs` |
| `scripts/enem/dificuldade.mjs` | Dificuldade de cada questão antiga do ENEM: 1, 2 ou 3 |
| `scripts/enem/habilidades.mjs` | Questões antigas do ENEM que treinam cada habilidade |
| `scripts/enem/antigas.mjs` e `antigas/` | Gabarito, resolução e imagem das questões antigas do ENEM |
| `src/data/pism.json` e `enem.json` | PDFs do PISM e do ENEM que aparecem no site. Escritos pelo gerador |
| `scripts/exercicios/base.mjs` e `comum.mjs` | Funções e figuras compartilhadas |
| `scripts/paginas-estaticas.mjs` | Páginas estáticas, `404.html` e `sitemap.xml` |

## Como as questões funcionam

Cada habilidade tem `n` (questões por lista) e `t` (modelos). O modelo é uma função que sorteia os números e calcula a resposta. Exemplo simplificado:

```js
export default doAno(7, 6, {        // ano 7, 6 questões por lista
  '08': { n: 6, t: [                // EF07MA08; sem { n, t }, vale o padrão de doAno
    (r, n) => {
      const a = r.int(2, nv(n, 5, 9, 15))
      return [`Quanto é ${a} × 3?`, `${a * 3}`, 18]   // [pergunta, resposta, espaço em mm]
    },
    [2, (r) => [/* só da Prática em diante */]],
  ] },
})
```

- `n` é o nível: 1 Aquecimento, 2 Prática, 3 Desafio. `nv(n, a, b, c)` escolhe o valor conforme o nível.
- `r` é o sorteio: `r.int(min, max)`, `r.um(lista)`, `r.varios(lista, k)`, `r.distintos(k, fn)`, `r.mistura(lista)`, `r.sim()`. Nunca use `Math.random()`: o sorteio tem semente, e a mesma lista precisa sair sempre igual.
- Retorne `null` para sortear de novo quando os números não servirem.
- O 6º ano usa `{ q, a, e }` no lugar de `[pergunta, resposta, mm]`.
- As questões de uma lista compartilham o sorteio. Mudar um modelo pode trocar os números de outras questões da mesma habilidade; isso é esperado.

Funções mais usadas:

- Texto: `num` (1.234,5), `reais`, `fr` (fração), `frs` (fração simplificada), `lac` (lacuna), `itens` (a, b, c), `resp` (respostas dos itens), `tabela`, `opcoes`.
- Tipos de questão: `serie`, `VF`, `escolha`, `pessoal`, `ordenar`, `embaralha`.
- Figuras: `malha`, `reta`, `barra`, `roda`, `plano4`, `colunas`, `linhas`, `setores`, `relogio`, `dinheiro`, `bloco`, `planif`, `paralelas`, `trig`, `mapa`, `fluxo`.

Antes de criar uma função ou figura, procure em `base.mjs` e `comum.mjs`. Mudanças nesses dois arquivos afetam vários anos: confira as habilidades que usam a função e gere de novo os PDFs delas.

## Ensino Médio, PISM e ENEM

- As mesmas habilidades (EM13MAT...) aparecem nos três anos, mas cada ano tem os seus PDFs. A chave em `listas.json` e `pism.json` leva o ano: `1-ano-medio/EM13MAT302`, com arquivos em `public/pdfs/1-ano-medio/EM13MAT302/`.
- Só o 1º ano tem listas e PISM. O nível é o do módulo 1 do PISM (UFJF). Para o 2º ano, crie os geradores e a chave `2-ano-medio` em `gerar-pdfs.mjs`, com o módulo 2.
- Em `modulo1.mjs`, cada habilidade tem `a` (ids das questões antigas), `o` (objetivas: enunciado, certa, 4 erradas, resolução) e `d` (discursivas: enunciado, itens, respostas). As alternativas são ordenadas ou misturadas pelo gerador: não escreva letras.
- Id de questão antiga: `2023-o12` é a objetiva 12 de 2023; `2023-d1`, a discursiva 1. No PDF ela sai como imagem da prova, com o selo “QUESTÃO ANTIGA DO PISM”. Nunca marque como antiga uma questão criada.
- Para incluir uma prova nova: recorte a questão em PNG (200 dpi) em `antigas/`, registre o gabarito oficial em `antigas.mjs` e cite o id nas habilidades que ela treina.

ENEM:

- Em `scripts/enem/medio1.mjs` e `medio1b.mjs`, cada questão é `[enunciado, certa, [4 erradas], resolução]`. São sempre objetivas, com uma situação antes da pergunta. Não escreva letras: o gerador ordena ou mistura as alternativas.
- A dificuldade cresce com o ano: no 2º, as questões criadas têm mais etapas que as do 1º; no 3º, juntam mais de um assunto. Das antigas, o 1º ano recebe todas, o 2º, as médias e difíceis, e o 3º, só as difíceis (se a habilidade não tiver nenhuma, entram as mais difíceis que existem).
- No Fundamental, as erradas vão em um só texto, separadas por `|`: `[enunciado, certa, 'errada|errada|errada|errada', resolução]`. São 2 questões criadas por habilidade, ou 3 quando não há questão antiga. Uma questão antiga só entra em um ano se o aluno já estudou tudo o que ela pede.
- Id de questão antiga: `2023-137` é a questão 137 do caderno 5 (amarelo) do 2º dia de 2023. No PDF ela sai como imagem da prova, com o selo “QUESTÃO ANTIGA DO ENEM”. Nunca marque como antiga uma questão criada, e não use questões anuladas.
- Para incluir uma prova nova: recorte cada questão em PNG (200 dpi, colorido quando a cor importa) em `antigas/`, registre o gabarito oficial e a resolução em `antigas.mjs` classifique em `dificuldade.mjs` e cite o id em `habilidades.mjs`. Imagens com mais de 900 px de largura ocupam a página toda; as outras saem em duas colunas.

## Ao criar ou mudar questões

1. Leia o `texto` da habilidade em `bncc.json`. A questão deve treinar essa habilidade, com números adequados ao ano.
2. Calcule a resposta no código, a partir dos números sorteados. Não escreva o resultado à mão.
3. Use números no formato brasileiro (`num`, `reais`) e contextos do Brasil. Dados inventados levam “(dados fictícios)”.
4. Leia as 6 listas com o comando acima e refaça as contas. Procure plural errado, respostas ambíguas e resultados sem sentido.
5. Gere os PDFs só da habilidade alterada e abra uma lista e um gabarito. Confira se as figuras e os rótulos não se sobrepõem.
6. As listas são impressas, muitas vezes em preto e branco: a figura não pode depender de cor.

## Listas feitas à mão

O gerador sobrescreve as listas 1 a 6. Listas próprias começam na 7:

1. Salve `public/pdfs/<CODIGO>/<CODIGO>-lista-7.pdf` e `<CODIGO>-lista-7-gabarito.pdf`.
2. Em `listas.json`, acrescente na habilidade `{ "lista": 7, "nivel": "Desafio", "questoes": 8, "paginas": 2 }`. O nível deve ser `Aquecimento`, `Prática` ou `Desafio`.

O gerador preserva os registros de 7 em diante.

## Publicação

Cada push na `main` publica o site pelo GitHub Actions (`.github/workflows/deploy.yml`). Os PDFs não são gerados lá: precisam ir no commit, junto com `listas.json`.

- Rode `git pull` antes de começar, porque o projeto é editado em dois computadores.
- Rode `npm run build` antes do commit.
- Só faça commit ou push quando for pedido.
- O endereço base vem da variável `BASE`, definida pelo workflow. Use os links do React Router e `import.meta.env.BASE_URL`; caminhos fixos com `/` quebram o site em `github.io/smartmatica-math`.
