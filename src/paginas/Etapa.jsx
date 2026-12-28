import { Link } from 'react-router-dom'
import { etapas } from '../dados.js'
import { OPORTUNIDADES } from '../oportunidades.js'
import useTitulo from '../componentes/useTitulo.js'

const METODO = [
  ['Escolha um assunto', 'Cada página trata de uma habilidade da BNCC, o documento que diz o que se aprende em cada ano. Assim você sabe o que está treinando.'],
  ['Aqueça', 'Comece com números menores e perguntas diretas, para pegar o jeito.'],
  ['Pratique', 'Use a mesma ideia em situações do dia a dia, com mais passos.'],
  ['Desafie-se', 'Resolva problemas que pedem mais estratégia. É esse treino que mais ajuda nas olimpíadas e nos concursos.'],
  ['Confira e refaça', 'Compare com o gabarito só depois de tentar. Errou? Descubra onde, refaça e tente a próxima lista.'],
  ['Treine para as provas', 'Com o assunto firme, baixe as questões no padrão das provas. Elas mostram como aquilo que você aprendeu é cobrado.'],
]

export default function Etapa({ id }) {
  const e = etapas.find((x) => x.id === id)
  const { chamada, grupos } = OPORTUNIDADES[id]
  const semListas = e.anos.filter((a) => !a.comListas)
  useTitulo(`${e.nome}: método e oportunidades`)
  return (
    <>
      <section className="abre">
        <h1>{e.nome}</h1>
        <p>{chamada}</p>
        <ol className="regua" aria-label={`Anos do ${e.nome}`}>
          {e.anos.map((a) => (
            <li key={a.id}><Link to={a.rota} className="pronto"><strong>{a.ano}º</strong><span>{a.habilidades.length} assuntos</span></Link></li>
          ))}
        </ol>
      </section>

      <section className="bloco">
        <h2>O método SmartMatICA</h2>
        <p className="intro">Você estuda por conta própria, um assunto por vez, sem turma e sem horário fixo. Só passa adiante quando se sentir seguro. O caminho é sempre o mesmo:</p>
        <ol className="metodo">
          {METODO.map(([t, texto]) => <li key={t}><h3>{t}</h3><p>{texto}</p></li>)}
        </ol>
        {semListas.length > 0 && <p className="nota">As listas de aquecimento, prática e desafio do {semListas.map((a) => `${a.ano}º`).join(' e do ')} ano ainda estão em preparação. As questões do ENEM já estão prontas.</p>}
      </section>

      <section className="bloco">
        <h2>Oportunidades para você tentar</h2>
        <p className="intro">Estudar bem abre portas. Veja o que dá para tentar em cada ano: o SmartMatICA tem conteúdos de matemática para ajudar você em todas estas provas.</p>
        {grupos.map((g) => (
          <div className="nivel" key={g.quando}>
            <h3>{g.quando}</h3>
            <ul className="provas">
              {g.provas.map((p) => (
                <li key={p.nome}>
                  <h4>{p.nome}</h4>
                  <p>{p.texto}</p>
                  <p><strong>No SmartMatICA:</strong> {p.aqui} {p.link && <Link to={p.link[0]}>{p.link[1]}</Link>}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="nota">Datas, vagas e regras mudam todo ano. Antes de se inscrever, leia o edital no site oficial de cada prova, junto com um responsável. O SmartMatICA não tem ligação com essas instituições.</p>
      </section>
    </>
  )
}
