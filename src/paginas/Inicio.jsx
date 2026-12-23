import { Link } from 'react-router-dom'
import { anos, porCodigo } from '../dados.js'
import useTitulo from '../componentes/useTitulo.js'

const SUGESTOES = ['EF06MA16', 'EF06MA10', 'EF06MA13', 'EF06MA25']

export default function Inicio() {
  useTitulo('Matemática por ano escolar')
  return (
    <>
      <section className="abre">
        <h1>Escolha seu ano, imprima e treine</h1>
        <p>Cada assunto traz a habilidade da BNCC que você vai praticar e listas de exercícios em PDF, com gabarito para conferir depois.</p>
        <ol className="regua" aria-label="Anos do Ensino Fundamental">
          {anos.map((a) => (
            <li key={a.ano}>
              <Link to={a.rota} className={a.comListas ? 'pronto' : ''}>
                <strong>{a.ano}º</strong>
                <span>{a.comListas ? `${a.comListas} assuntos com listas` : 'listas em preparação'}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="bloco">
        <h2>Para começar pelo 6º ano</h2>
        <ul className="sugestoes">
          {SUGESTOES.map(porCodigo).map((h) => (
            <li key={h.codigo}><Link to={h.rota}><b>{h.titulo}</b><span>{h.codigo}, {h.listas.length} listas</span></Link></li>
          ))}
        </ul>
      </section>
    </>
  )
}
