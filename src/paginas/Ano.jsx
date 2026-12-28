import { Link, useParams } from 'react-router-dom'
import { anos } from '../dados.js'
import useTitulo from '../componentes/useTitulo.js'
import NaoEncontrada from './NaoEncontrada.jsx'

export default function Ano() {
  const { ano } = useParams()
  const a = anos.find((x) => x.rota === `/${ano}`)
  useTitulo(a ? `Matemática do ${a.nome}` : 'Página não encontrada')
  if (!a) return <NaoEncontrada />
  return (
    <>
      <div className="cabeca">
        <h1>{a.nome}</h1>
        <p>{a.comListas ? `${a.habilidades.length} assuntos, todos com listas${a.comEnem ? ' e questões do ENEM' : ''} para baixar.` : a.comEnem ? `${a.habilidades.length} assuntos, todos com questões do ENEM para baixar. As listas de aquecimento, prática e desafio estão em preparação.` : `${a.habilidades.length} assuntos. As listas em PDF deste ano estão em preparação; você já pode ler o que cada habilidade pede.`}</p>
      </div>
      {a.unidades.map((u) => (
        <section className="bloco" key={u.nome}>
          <h2>{u.nome}</h2>
          <ul className="assuntos">
            {u.habilidades.map((h) => (
              <li key={h.codigo}><Link to={h.rota}><small>{h.codigo}</small> <span>{h.titulo}</span></Link></li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
