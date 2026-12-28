import { Link, useParams } from 'react-router-dom'
import { anos, pdf, pdfProva, porRota } from '../dados.js'
import useTitulo from '../componentes/useTitulo.js'
import NaoEncontrada from './NaoEncontrada.jsx'

const NIVEIS = {
  Aquecimento: 'Números menores e perguntas diretas, para pegar o jeito.',
  Prática: 'Situações do dia a dia, com mais passos.',
  Desafio: 'Números maiores e problemas que pedem mais estratégia.',
}

// as seis listas de cada habilidade, mostradas enquanto os PDFs não ficam prontos
const PREVISTAS = Object.keys(NIVEIS).flatMap((nivel, i) => [{ lista: 2 * i + 1, nivel }, { lista: 2 * i + 2, nivel }])

const PROVAS = [['pism', 'PISM'], ['enem', 'ENEM']]

// questões no padrão de uma prova: as criadas e as antigas ficam no mesmo PDF
function Prova({ h, id, nome }) {
  const { criadas, antigas, paginas } = h[id]
  return (
    <div className="nivel">
      <div><h3>{nome}</h3><p>Questões no padrão do {nome} para essa habilidade</p></div>
      <ul>
        <li>
          <a className="lista" href={pdfProva(h, id)} download>
            <b>Baixar questões do {nome}</b>
            <span>PDF, {criadas} questões novas{antigas > 0 && ` e ${antigas} ${antigas > 1 ? 'antigas' : 'antiga'}`}, {paginas} {paginas > 1 ? 'páginas' : 'página'}</span>
          </a>
          <a href={pdfProva(h, id)} target="_blank" rel="noreferrer" aria-label={`Abrir questões do ${nome}`}>Abrir</a>
          <a href={pdfProva(h, id, true)} download aria-label={`Baixar gabarito das questões do ${nome}`}>Gabarito</a>
        </li>
      </ul>
    </div>
  )
}

export default function Habilidade() {
  const { ano, codigo } = useParams()
  const h = porRota(ano, codigo)
  useTitulo(h ? `${h.titulo} (${h.codigo})` : 'Página não encontrada')
  if (!h) return <NaoEncontrada />

  const a = anos.find((x) => x.id === h.serie)
  const todas = a.unidades.flatMap((u) => u.habilidades)
  const i = todas.indexOf(h)
  const [antes, depois] = [todas[i - 1], todas[i + 1]]

  return (
    <article>
      <div className="cabeca">
        <p className="onde"><Link to={a.rota}>{a.nome}</Link> / {h.unidade}</p>
        <h1>{h.titulo}</h1>
        <div className="bncc">
          <p><strong>{h.codigo}</strong> {h.texto}</p>
          {h.objetos.length > 0 && (
            <details>
              <summary>O que estudar para esta habilidade</summary>
              <ul>{h.objetos.map((o) => <li key={o}>{o}</li>)}</ul>
            </details>
          )}
        </div>
      </div>

      <section className="bloco">
        <h2>Listas para imprimir</h2>
        {!h.listas.length && <p className="vazio">As seis listas deste assunto estão em preparação. Elas vão aparecer aqui, com gabarito.{h.enem && ' As questões do ENEM já estão prontas, no fim da página.'}</p>}
        {Object.entries(NIVEIS).map(([nivel, texto]) => (
          <div className="nivel" key={nivel}>
            <div><h3>{nivel}</h3><p>{texto}</p></div>
            <ul>
              {(h.listas.length ? h.listas : PREVISTAS).filter((l) => l.nivel === nivel).map((l) => (
                <li key={l.lista}>
                  {h.listas.length ? (
                    <>
                      <a className="lista" href={pdf(h, l.lista)} download>
                        <b>Baixar lista {l.lista}</b>
                        <span>PDF, {l.questoes} questões, {l.paginas} {l.paginas > 1 ? 'páginas' : 'página'}</span>
                      </a>
                      <a href={pdf(h, l.lista)} target="_blank" rel="noreferrer" aria-label={`Abrir lista ${l.lista}`}>Abrir</a>
                      <a href={pdf(h, l.lista, true)} download aria-label={`Baixar gabarito da lista ${l.lista}`}>Gabarito</a>
                    </>
                  ) : (
                    <p className="prevista"><b>Lista {l.lista}</b> <span>em preparação</span></p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {PROVAS.filter(([id]) => h[id]).map(([id, nome]) => <Prova key={id} h={h} id={id} nome={nome} />)}
        {(h.listas.length > 0 || h.enem) && <p className="nota">Imprima em folha A4, com tamanho real (100%), para que as medidas das figuras fiquem certas.</p>}
      </section>

      <nav className="passos" aria-label="Outros assuntos">
        {antes ? <Link to={antes.rota}><small>Assunto anterior</small>{antes.titulo}</Link> : <span />}
        {depois && <Link to={depois.rota}><small>Próximo assunto</small>{depois.titulo}</Link>}
      </nav>
    </article>
  )
}
