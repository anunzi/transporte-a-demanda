import { defineConfig } from 'vitepress'
import { textos } from '../../textos.mjs'

export default defineConfig({
  lang: 'es-ES',
  title: 'Transporte a demanda',
  description: 'Guías de uso del servicio en la Mesa de Ocaña',
  head: [['meta', { name: 'robots', content: 'noindex' }]], // se quita al abrir el servicio
  themeConfig: {
    ...textos,
    sidebar: [
      { text: 'Inicio', link: '/' },
      { text: 'Guía para vecinos', link: '/vecinos' },
      { text: 'Guía de la oficina', link: '/oficina' },
      { text: 'Guía del conductor', link: '/conductores' },
    ],
  },
})
