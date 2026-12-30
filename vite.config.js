import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Base configurable: VITE_BASE=/developez-web/ en GitHub Pages, ./ por defecto
export default defineConfig({ plugins:[react()], base: process.env.VITE_BASE || './' })
