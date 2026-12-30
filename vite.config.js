import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Base relativa: funciona igual en developezai.es y en github.io/developez-web/
export default defineConfig({ plugins:[react()], base:'./' })
