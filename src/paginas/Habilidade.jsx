import { Link, useParams } from 'react-router-dom'
import { anos, pdf, porCodigo } from '../dados.js'
import useTitulo from '../componentes/useTitulo.js'
import NaoEncontrada from './NaoEncontrada.jsx'

const NIVEIS = {
  Aquecimento: 'Números menores e perguntas diretas, para pegar o jeito.',
  Prática: 'Situações do dia a dia, com mais passos.',
  Desafio: 'Números maiores e problemas que pedem mais estratégia.',
}

export default function Habilidade() {
  const { ano, codigo } = useParams()
  const h = porCodigo(codigo)
  const ok = h && h.rota.startsWith(`/${ano}/`)
  useTitulo(ok ? `${h.titulo} (${h.codigo})` : 'Página não encontrada')
  if (!ok) return <NaoEncontrada />

  const todas = anos[h.ano - 1].unidades.flatMap((u) => u.habilidades)
  const i = todas.indexOf(h)
  const [antes, depois] = [todas[i - 1], todas[i + 1]]

  return (
    <article>
      <div className="cabeca">
        <p className="onde"><Link to={`/${h.ano}-ano`}>{h.ano}º ano</Link> / {h.unidade}</p>
        <h1>{h.titulo}</h1>
        <div className="bncc">
          <p><strong>{h.codigo}</strong> {h.texto}</p>
          <details>
            <summary>O que estudar para esta habilidade</summary>
            <ul>{h.objetos.map((o) => <li key={o}>{o}</li>)}</ul>
          </details>
        </div>
      </div>

      <section className="bloco">
        <h2>Listas para imprimir</h2>
        {h.listas.length ? (
          <>
            {Object.entries(NIVEIS).map(([nivel, texto]) => (
              <div className="nivel" key={nivel}>
                <div><h3>{nivel}</h3><p>{texto}</p></div>
                <ul>
                  {h.listas.filter((l) => l.nivel === nivel).map((l) => (
                    <li key={l.lista}>
                      <a className="lista" href={pdf(h.codigo, l.lista)} download>
                        <b>Baixar lista {l.lista}</b>
                        <span>PDF, {l.questoes} questões, {l.paginas} {l.paginas > 1 ? 'páginas' : 'página'}</span>
                      </a>
                      <a href={pdf(h.codigo, l.lista)} target="_blank" rel="noreferrer" aria-label={`Abrir lista ${l.lista}`}>Abrir</a>
                      <a href={pdf(h.codigo, l.lista, true)} download aria-label={`Baixar gabarito da lista ${l.lista}`}>Gabarito</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="nota">Imprima em folha A4, com tamanho real (100%), para que as medidas das figuras fiquem certas.</p>
          </>
        ) : (
          <p className="vazio">As listas deste assunto ainda estão em preparação. Enquanto isso, veja os <Link to={`/${h.ano}-ano`}>outros assuntos do {h.ano}º ano</Link>.</p>
        )}
      </section>

      <nav className="passos" aria-label="Outros assuntos">
        {antes ? <Link to={antes.rota}><small>Assunto anterior</small>{antes.titulo}</Link> : <span />}
        {depois && <Link to={depois.rota}><small>Próximo assunto</small>{depois.titulo}</Link>}
      </nav>
    </article>
  )
}
