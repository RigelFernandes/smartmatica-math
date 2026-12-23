import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { anos } from '../dados.js'

export default function Menu({ aberto }) {
  const { pathname } = useLocation()
  const daRota = Number(pathname.match(/^\/(\d)-ano/)?.[1]) || null
  const [ano, setAno] = useState(daRota)
  useEffect(() => { if (daRota) setAno(daRota) }, [daRota])

  // mantém o item atual visível no menu
  useEffect(() => {
    const menu = document.getElementById('menu'), item = menu.querySelector('a.active')
    if (!item) return
    const m = menu.getBoundingClientRect(), i = item.getBoundingClientRect()
    if (i.top < m.top + 60 || i.bottom > m.bottom) menu.scrollTop += i.top - m.top - m.height / 2
  }, [pathname, ano, aberto])

  return (
    <nav id="menu" className={aberto ? 'menu aberto' : 'menu'} aria-label="Anos escolares">
      <ul>
        {anos.map((a) => {
          const exp = ano === a.ano
          return (
            <li key={a.ano}>
              <button className="ano" aria-expanded={exp} aria-controls={`itens-${a.ano}`} onClick={() => setAno(exp ? null : a.ano)}>
                <span>{a.ano}º ano</span>
                <small>{a.comListas ? 'com listas' : 'em preparação'}</small>
              </button>
              {exp && (
                <div id={`itens-${a.ano}`} className="itens">
                  {a.unidades.map((u) => (
                    <section key={u.nome}>
                      <h3>{u.nome}</h3>
                      <ul>
                        {u.habilidades.map((h) => (
                          <li key={h.codigo}>
                            <NavLink to={h.rota}><b>{h.codigo}</b> {h.titulo}</NavLink>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
