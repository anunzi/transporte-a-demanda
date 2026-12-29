import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// El ejemplo se entrega como un único archivo HTML que se abre sin servidor.
export default defineConfig({ plugins: [react(), tailwindcss(), viteSingleFile()] })
