import { useEffect } from 'react'
export default function useTitulo(t) {
  useEffect(() => { document.title = `${t} | SmartMatICA` }, [t])
}
