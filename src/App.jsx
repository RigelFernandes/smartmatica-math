import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { HOME, etapas } from './dados.js'
import Busca from './componentes/Busca.jsx'
import Menu from './componentes/Menu.jsx'
import Inicio from './paginas/Inicio.jsx'
import Etapa from './paginas/Etapa.jsx'
import Ano from './paginas/Ano.jsx'
import Habilidade from './paginas/Habilidade.jsx'
import NaoEncontrada from './paginas/NaoEncontrada.jsx'

export default function App() {
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  const botao = useRef(null)

  useEffect(() => { setMenu(false); window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    if (!menu) return
    const esc = (e) => { if (e.key === 'Escape') { setMenu(false); botao.current?.focus() } }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [menu])

  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo.</a>
      <header className="topo">
        <button ref={botao} className="abrir-menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
          {menu ? 'Fechar' : 'Anos'}
        </button>
        <Link className="marca" to="/">SmartMatICA <span>Matemática</span></Link>
        <Busca />
        <a className="voltar" href={HOME}>Todos os cursos</a>
      </header>
      <div className="corpo">
        <Menu aberto={menu} />
        <main id="conteudo" tabIndex="-1">
          <Routes>
            <Route path="/" element={<Inicio />} />
            {etapas.map((e) => <Route key={e.id} path={e.rota} element={<Etapa id={e.id} />} />)}
            <Route path="/:ano" element={<Ano />} />
            <Route path="/:ano/:codigo" element={<Habilidade />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Routes>
        </main>
      </div>
    </>
  )
}
