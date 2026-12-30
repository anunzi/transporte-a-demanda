# Bitácora

- 2026-11-12 · inicio · Proyecto creado: maqueta de Transporte a demanda para Kuanthico, aparte del panel. Matías.
- 2026-11-12 · documento de partida · Matías pasó el brief `TAD-MOCKUP-BRIEF.md`; quedó guardado sin cambios en `docs/punto-de-partida.md`.
- 2026-11-12 · marca · La maqueta **no lleva marca de Kuanthico ni de Anunzi**. Por ahora la marca es TAD y puede cambiar más adelante. Matías.
- 2026-11-12 · alcance y stack · Quedan definidos por el brief: maqueta navegable no funcional (30 pantallas + índice), HTML/CSS/JS puros, datos ficticios. Matías (vía brief).
- 2026-11-12 · forma de trabajo · Se planifica con Fable y se programa con Opus. Se construye por bloques (sección 8 del brief) con parada para revisión al final de cada uno. Matías.

- 2026-11-12 · publicación · Se aloja en un sitio nuevo de Hostinger en la misma cuenta de Anunzi: `dodgerblue-aardvark-898542.hostingersite.com`, carpeta `public_html/tad/`. Acceso SSH verificado (solo lectura): la carpeta existe y está vacía salvo la página por defecto de Hostinger. Matías.
- 2026-11-12 · mapa · Se acepta el mapa real de fondo con nombres de pueblos reales. Matías.
- 2026-11-12 · vehículo 9951 KZD · Queda «En servicio (sustitución)»; se ajustan los conteos de flota. Matías.
- 2026-11-12 · Cl@ve · El enlace «Acceder con Cl@ve» lleva el logo, como excepción a «sin logos reales». Matías.

- 2026-11-12 · publicación · Corrección: la maqueta va en la **raíz** del sitio nuevo, no en una subcarpeta `tad/`. Matías.
- 2026-11-12 · plan bloque 1 · Escrito `docs/plan-bloque-1.md` (sistema de diseño). Incluye un hallazgo: varios colores del brief no llegan al contraste AA con texto blanco; se resuelve agregando tonos oscuros para texto, sin cambiar la paleta. Matías pidió el plan.
- 2026-11-12 · plan completo · Escritos el plan general (`docs/plan.md`) y los planes de los bloques 2 a 7: 11 sesiones en total. Decisiones tomadas al planificar: dos momentos del día (09:40 en backoffice y conductor, 10:08 en el seguimiento del viajero), reservas de grupo para que cierren los 23 viajeros a bordo, rutas y límites municipales dibujados a mano, miniaturas del índice en esquema. Matías pidió el plan del proyecto entero.
- 2026-11-12 · IA responsable · No va en el menú lateral ni tiene pantalla propia; queda solo el panel dentro de las reglas del motor, como pide el brief. Matías.
- 2026-11-12 · bloque 1 terminado · Sistema de diseño en `tad-mockup/` (tokens, componentes, tres armazones, logo, 32 iconos) y página de muestra `tad-mockup/css/demo.html`. Herramientas `contraste.py` (85 parejas, todas pasan; tabla en `docs/contraste.md`) y `colores_sueltos.py` (0 colores sueltos). Revisado en navegador a 1440, 1024 y 390 px, con teclado y sin Google Fonts. Decisiones: Flota usa como acento un verde azulado más oscuro (`--tad-teal-700`) porque el del brief no pasa AA ni con texto blanco ni oscuro; naranja y amarillo llevan texto oscuro; bordes de campos en `--ink-500`; app del conductor en tema oscuro con botón principal amarillo. Pendiente: revisión de Matías. Matías pidió el bloque.
- 2026-11-12 · publicación · Bloque 1 aprobado («todo perfecto») y publicado con el OK de Matías en la raíz de `https://dodgerblue-aardvark-898542.hostingersite.com/` para mostrarlo al cliente. Se quitó la página de bienvenida de Hostinger (`default.php`; copia guardada fuera del repositorio). `index.html` es **provisional** (lleva al sistema de diseño) hasta el bloque 6. `robots.txt` y `noindex` para que no aparezca en buscadores. Matías.
- 2026-11-12 · bloque 2 terminado · Datos y utilidades en `tad-mockup/js/`: `data.js` (historia del 14/04/2026), `ui.js`, `nav.js`, `maps.js`, `charts.js` y la página de prueba `js/prueba.html`. Nueva herramienta `herramientas/datos.py` (584 comprobaciones, todas cuadran; probada metiendo errores a propósito). Contrastes: 90 parejas, todas AA. Revisado en navegador a 1440 y 1024 px, con teclado y con el CDN de mapas caído. Matías pidió el bloque.
- 2026-11-12 · decisiones de datos (bloque 2) · (1) Varias reservas las hace un vecino para un familiar (nieto, hijo): así 12 usuarios alcanzan para 24 reservas sin que nadie esté en dos sitios a la vez. (2) Las 3 confirmadas de la tarde van en la R3 con relevo de Rosa Calleja (turno de tarde) a las 15:00; el 8830 MNP queda libre en la base como vehículo de sustitución. (3) R2 a las 09:40: lleva a 4 jubilados de Fuentelviejo y a una vecina de Las Huertas; en el Consultorio baja 1 y suben 3 (Tomás, y Ana con su acompañante). (4) La liquidación de marzo (11.411 €) suma recaudación de billetes, bonificaciones subvencionadas, aportación de los ayuntamientos y del consorcio, porque solo con billetes no se llega a esa cifra. (5) La lista de pantallas (`TAD.pantallas`) se adelantó al bloque 2 porque la necesitan las migas; el bloque 6 le añade descripción y miniatura. (6) Se añadieron al sistema de diseño el desplegable, los marcadores de mapa y los estilos de gráficos, y un botón para plegar el menú lateral.
- 2026-11-12 · forma de trabajo · Matías pide construir todo el plan seguido (bloques 3 a 7) sin parar a revisar cada bloque, y subir cada avance directamente al sitio para verlo ahí. Los ajustes y cambios se hacen al terminar todo. Matías.
- 2026-11-12 · mapas · Matías vio los mapas «bloqueados». Causa: las teselas públicas de OpenStreetMap responden «Access blocked» a este uso. Se cambia el mapa base al del Instituto Geográfico Nacional (IGN Base, CC BY 4.0, sin clave). La atribución «Mapa base: IGN» queda en la esquina del mapa porque la licencia la exige.
- 2026-11-12 · bloques 3 a 6 · Construidas las 30 pantallas. El centro de control (3a), la landing, el acceso y el índice los hizo esta sesión; el resto, cinco agentes en paralelo (motor y flota, CRM y económica, administración y BI, portal del viajero, apps), cada uno en su carpeta y con sus datos complementarios en `js/datos/`. Todo publicado a medida que se terminaba. Matías pidió ver la plataforma desde la raíz del sitio: el índice real se adelantó y hay una página «en construcción» para lo que aún no existía.
- 2026-11-12 · decisiones del bloque 3 a 6 · (1) Números con punto de miles también en cuatro cifras (2.912,40 €) para que las tablas se lean igual. (2) «El mes» en Administración y BI son los últimos 30 días del historial; los dos módulos muestran las mismas cifras. (3) La reserva del portal propone el martes 21/04, porque a las 09:40 la antelación mínima de 60 minutos impide reservar para las 10:00. (4) El botón del conductor dice «Continuar servicio R2», porque a esa hora la ruta ya está en marcha. (5) Logo de Cl@ve redibujado de forma aproximada (no se recibió el archivo).
- 2026-11-12 · bloque 7 · Control de calidad: `herramientas/todo.py` (7 de 7 correctas: datos, contraste, colores, datos escritos a mano, menú, enlaces y peso), recorrido automático de todas las páginas en el navegador (scroll horizontal y contenido) y revisión de textos. README de la maqueta con estructura, cambio de marca y datos, publicación y resultados. `control/_plantilla.html` se conserva (la usa el generador de pantallas) pero no se publica.

## Ajustes sugeridos para la ronda final

- Renombrar «Dashboard» y «Business Intelligence» (vienen así del brief) a «Panel de análisis» y «Análisis de datos».
- Avisos emergentes dentro del marco del teléfono en las apps; variantes oscuras de pestañas y menús para la app del conductor.
- Componentes que los agentes resolvieron con estilos en línea y conviene pasar al sistema: burbujas de chat, hoja inferior deslizable, carrusel, zona de arrastrar y soltar, hoja de informe, fila de cumplimiento de SLA, rejilla de 6 indicadores, tabla compacta y leyenda de niveles de demanda.
- Integrar los datos de `js/datos/*.js` en `data.js` y ampliar `datos.py` para que también los compruebe.
- Logo oficial de Cl@ve si se consigue el archivo.

## Pendientes y dudas abiertas (2026-11-12)

- **Logo de Cl@ve**: para el bloque 6 hace falta el archivo, o el OK para redibujarlo.
- **Miniaturas del índice**: ¿esquemas o capturas reales? Se decide en el bloque 6.

## 2026-11-12 — Entrada de presentación (pedido de Matías)
- Al abrir el sitio se ve la **landing** (ahora es `index.html`). Recorrido: portada → acceso → perfil elegido → experiencia completa con su propio menú.
- El acceso suma «Probar las versiones en la aplicación» (app del viajero y app del conductor) y, al pie y en segundo plano, «Ver el menú completo de páginas».
- El antiguo índice pasa a `paginas.html` (menú para el equipo, fuera de la experiencia).
- La barra de maqueta de cada pantalla dice «← Cambiar de perfil» y lleva al acceso (antes llevaba al índice).


## 2026-11-16 — Vídeo de presentación (pedido de Matías)
- Guion, estilo, colores, tipografía y texto de la voz en off en `docs/guion-video.md`. Matías hace el vídeo con Claude y la voz con ElevenLabs; cuando lo pase, se integra en la cabecera de la portada con subtítulos.

## 2026-11-16 — Antelación de reserva: un día (pedido de Matías)
- Las reservas se hacen como mínimo con un día (24 h) de antelación, no una hora. Cambiado en reglas (`antelacionMinimaMin: 1440`), portada, preguntas frecuentes, formulario de reserva (desde mañana), ventanas de reserva del CRM, app del viajero y guion del vídeo.
- Historia: la llamada de Josefa (TAD-2026-04187) y el WhatsApp de Ramón pasan al lunes 13/04. Nueva conversación de hoy (Manuel, 09:20): pide un viaje para la tarde y el asistente de voz le explica la regla y le reserva para el miércoles.

## 2026-11-16 — Vídeo en la portada
- El vídeo de Matías (54 s, 1920×1080, 3,8 MB) va en la cabecera de la portada, en lugar de la ilustración: con controles, sin reproducción automática, con imagen de portada (fotograma de «Transporte a demanda») y subtítulos en castellano (`assets/video/tad-presentacion.vtt`). Si el vídeo no carga, se ve la ilustración.
- Los tiempos de los subtítulos se ajustaron mirando los cambios de escena, no la voz: pendiente de que Matías confirme que el texto coincide con la locución final.
- 2026-11-16: Matías confirma que el vídeo se ve bien y los subtítulos están sincronizados. Primera entrega enviada a Guillermo para revisión.

## 2026-12-03 — Propuesta de MVP para Ocaña (pedido de Matías)
- Guillermo pide una versión inicial más barata para arrancar en Ocaña antes de la plataforma completa: 2 vehículos (1 PMR), rutas fijas, base de usuarios propia (sin Tarjeta Ciudadana), API para el agente de voz, webapp de reservas y del conductor. Equipo: Matías + QA.
- Propuesta: `docs/propuesta-mvp-ocana.md` (65.000 € + IVA, 12 semanas, servicio anual 24.000 €). Costes y margen en `docs/privado/` (fuera del repositorio).
- 2026-12-04: ajustes de Matías a la propuesta: la reserva no avisa al conductor (el sistema arma el itinerario al cerrar el plazo); Guillermo lleva la relación con el ayuntamiento; SLA 24 h; sin referencias a la plataforma completa; Ocaña + 3 municipios y hasta 10 rutas; topes de 2.000 llamadas y 2.000 SMS sin cobro por exceso; proveedores con ENS nombrados. Servicio anual sube a 28.800 € por los topes mayores.

## 2026-12-13 — Logo arraigIA (Matías)
- Matías pasó el logo nuevo «arraigIA», que reemplaza al de TAD en toda la maqueta.
- Del logo original (cuadrado) salen cuatro archivos en `tad-mockup/assets/`: `logo-arraigia.webp` (completo, en el acceso), `logo-arraigia-horizontal.png` (solo el nombre, en cabeceras), `logo-arraigia-horizontal-blanco.png` (para fondos oscuros: menú lateral, pie, app) y `logo-arraigia-icono.png` (la «a» con la hoja: menú plegado y `favicon.ico`).
- Las páginas ahora cargan el logo como imagen (antes iba el SVG copiado en línea): para cambiarlo basta con sustituir esos archivos. Se borraron `logo-tad.svg` y `logo-tad-compacto.svg`; `herramientas/iconos.py` genera el `<img>`.
- El nombre «Plataforma Digital TAD» pasa a «arraigIA» en títulos y textos. Siguen igual: los colores de la marca, el vídeo de la portada (dice «TAD») y los códigos de reserva `TAD-2026-…`.

## 2026-12-14 — Vídeo de la portada en versión arraigIA (Matías)
- Se editó el vídeo de Matías para quitar la marca TAD: logotipo arraigIA en la escena azul, cabecera y mensaje del móvil, y cierre con el icono y el logotipo. Detalle en `docs/guion-video.md`.
- La voz no se regrabó: se quitó la palabra «TAD» de las dos frases («Esto es… transporte a demanda», «Personas que nos mueven»). Los subtítulos se ajustaron igual.
- Los archivos pasan a llamarse `assets/video/arraigia-presentacion.*` (nombre nuevo para que los navegadores no sigan mostrando el vídeo viejo guardado en caché). Copia en Descargas: `arraigIA_video_presentacion.mp4`.

## 2026-12-29 — MVP de Ocaña aprobado (Matías)
- La propuesta del 4 de diciembre está aprobada. **31 de marzo de 2027: presentar el producto terminado, sin abrirlo todavía a los vecinos.**
- El contrato no exige certificación ENS (se mantienen las medidas de seguridad comprometidas en la propuesta).
- **Voz**: LiveKit en nuestro servidor europeo. Retell ya no se usa.
- **Avisos por WhatsApp**, en lugar de los SMS de la propuesta. Pendiente: acordar el cambio con el ayuntamiento y decidir qué pasa con quien no tiene WhatsApp.
- Responsable de calidad sin definir (Clari u otra persona). Matías pide a Guillermo los datos operativos del ayuntamiento.
- Antes de aprobar la tecnología, Matías pide un ejemplo visual: `ejemplo-tecnologia/` (React, Vite, TypeScript, Tailwind, Radix, TanStack Query), con datos ficticios y servidor simulado. No es el inicio del desarrollo. **Tecnología y carga de tareas en ClickUp: a la espera de su OK.**
- 2026-12-29: Matías aprueba la tecnología. Aclara que **arraigIA es el proyecto grande** y que este se llama «Transporte a demanda, Mesa de Ocaña». Desde aquí, las decisiones del producto se anotan en `documentacion/interna/proyecto/decisiones.md`; esta bitácora queda para la maqueta.

## 2026-12-30 — Maqueta y producto, por separado (Matías)
- Este repositorio queda solo para la maqueta de arraigIA. La documentación y la propuesta aprobada de Mesa de Ocaña pasaron a `anunzi/tad-mesa-ocana`, que tiene su propia sesión. Las rutas `documentacion/…` y `docs/propuesta-mvp-ocana.md` citadas más arriba están ahora allí.

## 2026-12-30 — Coche compartido (Guillermo, a través de Matías)
- Nueva app complementaria en `tad-mockup/coche-compartido/`: 12 pantallas, con acceso desde la portada, el acceso y el menú de páginas. Requisitos, pantallas y supuestos en `docs/coche-compartido.md`.
- Color verde azulado para distinguirla del transporte a demanda. Importes de ejemplo, a la espera de las reglas del AUF.

## 2026-12-30 — Coche compartido: ajustes de Matías
- Chat: el móvil del conductor va en oscuro y el de la viajera en claro.
- Nueva pantalla de verificación del perfil, que habilita la opción solo entre mujeres.
- Nuevo panel de la administración: `admin/coche-compartido.html`.
- Se quita del coche compartido todo lo que llevaba al transporte a demanda: son públicos distintos. Matías aclara que el transporte a demanda será gratuito y con carga social; la maqueta de ese servicio todavía muestra tarifas y pagos (pendiente de decidir).

## 2026-12-30 — Coche compartido: enlace único para presentar (Matías)
- `coche-compartido/index.html` pasa a ser la portada de un recorrido guiado: chat, crear cuenta, aplicación y panel. Sin la marca arraigIA en ninguna de sus pantallas.
- Panel propio para el recorrido (`coche-compartido/panel.html`), con el mismo contenido que el de la plataforma.

## 2026-12-30 — Coche compartido: aspecto más moderno (Matías)
- Jerarquía visual, cuadrícula de 8 puntos, escala tipográfica, imagen a pantalla completa y vidrio en capas, con la condición de que siga siendo accesible. Detalle en `docs/coche-compartido.md`.
