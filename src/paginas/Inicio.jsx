import { Link } from 'react-router-dom'
import { etapas, porCodigo } from '../dados.js'
import useTitulo from '../componentes/useTitulo.js'

const SUGESTOES = ['EF01MA06', 'EF04MA09', 'EF06MA16', 'EF08MA08']

export default function Inicio() {
  useTitulo('Matemática por ano escolar')
  return (
    <>
      <section className="abre">
        <h1>Escolha seu ano, imprima e treine</h1>
        <p>Cada assunto traz a habilidade da BNCC que você vai praticar e listas de exercícios em PDF, com gabarito para conferir depois.</p>
        {etapas.map((e) => (
          <div className="etapa" key={e.nome}>
            <h2><Link to={e.rota}>{e.nome}</Link></h2>
            <ol className="regua" aria-label={`Anos do ${e.nome}`}>
              {e.anos.map((a) => (
                <li key={a.id}>
                  <Link to={a.rota} className={a.comListas || a.comEnem ? 'pronto' : ''}>
                    <strong>{a.ano}º</strong>
                    <span>{a.comListas ? `${a.comListas} assuntos com listas` : a.comEnem ? `${a.comEnem} assuntos com questões do ENEM` : 'listas em preparação'}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>
      <section className="bloco">
        <h2>Alguns assuntos para começar</h2>
        <ul className="sugestoes">
          {SUGESTOES.map(porCodigo).map((h) => (
            <li key={h.codigo}><Link to={h.rota}><b>{h.titulo}</b><span>{h.ano}º ano, {h.listas.length} listas</span></Link></li>
          ))}
        </ul>
      </section>
    </>
  )
}
