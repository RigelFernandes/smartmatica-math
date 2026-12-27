# SmartMatICA Matemática

Site de listas de exercícios em PDF para o Ensino Fundamental e o Ensino Médio, organizado por ano escolar e por habilidade da BNCC. A criança escolhe o assunto, baixa a lista, imprime e confere no gabarito.

- 247 habilidades (1º ao 9º ano), cada uma com 6 listas e 6 gabaritos: listas 1 e 2 Aquecimento, 3 e 4 Prática, 5 e 6 Desafio.
- Ensino Médio: as mesmas 43 habilidades (EM13MAT101 a EM13MAT511) se repetem nos três anos, em `/1-ano-medio` a `/3-ano-medio`. As páginas estão prontas, mas ainda não há gerador nem PDFs. Cada PDF, identificado pelo código, serve aos três anos.
- Responda e escreva em português do Brasil. Textos do site e das questões usam linguagem simples, para crianças.
- A página principal (smartmatica.com) é outro repositório, na pasta `../home`. O texto dos cursos fica em `../home/src/cursos.js`.

## Comandos

```bash
npm install
npm run dev               # http://localhost:5174 (a página principal usa a 5173)
npm run build             # gera dist/ e uma página HTML por rota
npm run preview           # abre a versão final
npm run pdfs EF07MA08     # gera os PDFs só das habilidades citadas (aceita várias)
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
| `src/paginas/`, `src/componentes/`, `src/estilo.css` | Páginas, menu, busca e estilo |
| `public/pdfs/<CODIGO>/` | `<CODIGO>-lista-N.pdf` e `<CODIGO>-lista-N-gabarito.pdf` |
| `scripts/gerar-pdfs.mjs` | Monta as listas em HTML e imprime em PDF pelo Chrome |
| `scripts/exercicios/ano1.mjs` a `ano5.mjs`, `ano7.mjs` a `ano9.mjs` | Questões desses anos |
| `scripts/exercicios/numeros.mjs`, `algebra-geometria.mjs`, `medidas-estatistica.mjs` | Questões do 6º ano |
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
