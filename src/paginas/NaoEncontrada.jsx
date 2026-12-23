import { Link } from 'react-router-dom'
import useTitulo from '../componentes/useTitulo.js'

export default function NaoEncontrada() {
  useTitulo('Página não encontrada')
  return (
    <div className="cabeca">
      <h1>Não achamos esta página</h1>
      <p>Confira o código da habilidade ou <Link to="/">escolha o ano escolar</Link>.</p>
    </div>
  )
}
