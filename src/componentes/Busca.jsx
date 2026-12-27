import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { buscar } from '../dados.js'

export default function Busca() {
  const [q, setQ] = useState('')
  const caixa = useRef(null)
  const ir = useNavigate()
  const { pathname } = useLocation()
  const achados = buscar(q)

  useEffect(() => setQ(''), [pathname])
  useEffect(() => {
    const fora = (e) => { if (!caixa.current?.contains(e.target)) setQ('') }
    addEventListener('pointerdown', fora)
    return () => removeEventListener('pointerdown', fora)
  }, [])

  return (
    <form ref={caixa} className="busca" role="search" onSubmit={(e) => { e.preventDefault(); if (achados[0]) ir(achados[0].rota) }}
      onKeyDown={(e) => e.key === 'Escape' && setQ('')}>
      <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off"
        aria-label="Buscar por assunto ou código da BNCC" placeholder="Buscar: frações, EF06MA16" />
      {q.trim() && (
        <div className="achados">
          <p role="status">{achados.length ? `${achados.length} ${achados.length > 1 ? 'habilidades' : 'habilidade'}` : 'Nada encontrado. Tente outra palavra, como “ângulo” ou “gráfico”.'}</p>
          <ul>
            {achados.slice(0, 8).map((h) => (
              <li key={h.codigo}><Link to={h.rota}><b>{h.codigo}</b> {h.titulo} <small>{h.serie.endsWith('-medio') ? 'Ensino Médio' : `${h.ano}º ano`}{h.listas.length ? ', com listas' : ''}</small></Link></li>
            ))}
          </ul>
        </div>
      )}
    </form>
  )
}
