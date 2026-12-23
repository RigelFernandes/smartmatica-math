import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// O site fica na raiz de math.smartmatica.com, por isso a base é "/".
export default defineConfig({ base: process.env.BASE ?? '/', plugins: [react()], server: { port: 5174, strictPort: true } })
