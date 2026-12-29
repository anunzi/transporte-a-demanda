import { defineConfig } from 'vitepress'
import { textos } from '../../textos.mjs'

export default defineConfig({
  lang: 'es',
  title: 'Documentación interna',
  description: 'Transporte a demanda, Mesa de Ocaña',
  head: [['meta', { name: 'robots', content: 'noindex, nofollow' }]],
  themeConfig: {
    ...textos,
    sidebar: [
      { text: 'Proyecto', items: [
        { text: 'Inicio', link: '/' },
        { text: 'Plan maestro', link: '/plan-maestro' },
        { text: 'Hoja de ruta', link: '/hoja-de-ruta' },
        { text: 'Decisiones', link: '/proyecto/decisiones' },
        { text: 'Datos que pedimos al ayuntamiento', link: '/proyecto/datos-ayuntamiento' },
      ] },
      { text: 'Técnica', items: [
        { text: 'Arquitectura', link: '/tecnica/arquitectura' },
        { text: 'Ambientes', link: '/tecnica/ambientes' },
        { text: 'Verificación de usuarios', link: '/tecnica/verificacion-usuarios' },
        { text: 'Avisos al viajero', link: '/tecnica/avisos' },
      ] },
    ],
  },
})
