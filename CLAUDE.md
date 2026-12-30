# Maqueta de arraigIA — guía para Claude

Maqueta visual de **arraigIA**, la plataforma de transporte de viajeros a demanda (nació como «Plataforma Digital TAD»). Está terminada y publicada; aquí se siguen haciendo sus cambios.
Es un proyecto **aparte del panel de Anunzi**: no comparte código, base de datos ni despliegues con `anunzi-panel`.

## Dos proyectos separados (desde el 2026-12-30)
- Este repositorio y su sesión son **solo la maqueta de arraigIA**.
- El producto real, «Transporte a demanda, Mesa de Ocaña», vive en `anunzi/tad-mesa-ocana` (en este equipo, `C:\Users\info\Documents\tad-mesa-ocana`), con su documentación, sus reglas y su propia sesión. **Desde aquí no se modifica.**
- `ejemplo-tecnologia/` fue una muestra para elegir la tecnología de ese producto; se conserva como referencia.

## Punto de partida
- El documento de partida es `docs/punto-de-partida.md` (el brief completo de la maqueta, copiado tal cual lo pasó Matías). **Leerlo entero antes de escribir código**; es la especificación y manda sobre cualquier suposición.
- Las decisiones y pendientes se anotan en `docs/bitacora.md` con fecha (AAAA-MM-DD) y quién lo pidió.

## Idioma y tono
- **Al hablar con Matías y el equipo**: español neutro latinoamericano, con **tuteo**. **Nunca voseo** (no «podés», «tenés», «verificá»). Primero qué pasa y qué se propone, después el detalle técnico: no son programadores.
- **En la interfaz de la maqueta**: castellano de España («ayuntamiento», «municipio», «viajero», «conductor», «PMR»), como pide el brief. Tampoco voseo.

## Marca
- La maqueta lleva la marca **arraigIA** desde el 2026-12-13 (reemplazó a TAD). **No lleva marca de Kuanthico ni de Anunzi**: no nombrarlas en ninguna pantalla.
- El logo son los archivos `tad-mockup/assets/logo-arraigia*` y los colores están en `css/tokens.css`: se cambian ahí, sin tocar las pantallas. Los colores y los códigos `TAD-2026-…` siguen siendo los de la marca anterior.
- No nombrar en la interfaz a los proveedores tecnológicos que se usen por detrás. Sin logos reales de administraciones, de la Unión Europea ni de empresas (única excepción: el logo de Cl@ve en el acceso, pedido por Matías).

## Reglas de trabajo
1. **Nada de este proyecto toca el hosting del panel**: prohibido `public_html/whatsapp-gpt`, `public_html/staging`, `~/domains/staging.anunzi.net` y los dominios de otros clientes. Si se publica en el hosting, va en su propia carpeta o subdominio, y solo con el OK de Matías.
2. Sin credenciales, tokens ni datos personales reales en el código ni en el repositorio. En la maqueta, solo datos ficticios (sección 6 del brief).
3. Cambios chicos y explicados. Lee el código antes de afirmar algo; si no pudiste verificarlo, dilo.
4. Commits en `main` de `anunzi/transporte-a-demanda`. Publicar o desplegar algo, solo con el OK de Matías.
5. Se construye **por bloques, en el orden de la sección 8 del brief**. **Desde el 2026-11-12, Matías pidió construir todo el plan seguido, sin parar a revisar cada bloque, y subir cada avance directamente al sitio** (`dodgerblue-aardvark-898542.hostingersite.com`) para ir viéndolo ahí; los ajustes se hacen al final. Ese permiso de publicación vale solo para este sitio y con `herramientas/publicar.sh`.
6. No inventar pantallas fuera del inventario del brief ni cambiar el sistema de diseño desde una pantalla.

## Definido (2026-11-12, según el brief)
- **Alcance**: maqueta visual, navegable y **no funcional**: 30 pantallas + página índice, con datos ficticios. Sin servidor, sin base de datos, sin inicio de sesión real.
- **Stack**: HTML, CSS y JavaScript puros, sin framework ni paso de compilación. Únicas dependencias externas: Leaflet (mapas) y Google Fonts.
- **Carpeta**: la maqueta vive en `tad-mockup/` dentro de este repositorio; esa carpeta es la que se sube al hosting.
- **Forma de trabajo**: se planifica con Fable y se programa con Opus.

## Publicación (definido 2026-11-12)
- Va en un sitio nuevo de Hostinger, dentro de la misma cuenta de hosting de Anunzi: `dodgerblue-aardvark-898542.hostingersite.com` (dominio provisional).
- Se llega con el mismo acceso SSH de siempre (`anunzi-hosting`). Carpeta del sitio: `~/domains/dodgerblue-aardvark-898542.hostingersite.com/public_html/`. La maqueta se sube a la **raíz del sitio** (`public_html/`, no a una subcarpeta `tad/`): queda en `https://dodgerblue-aardvark-898542.hostingersite.com/`. Las rutas del código siguen siendo relativas, como pide el brief. En la raíz hay un `default.php` de Hostinger (página de bienvenida) que habrá que reemplazar en la primera subida.
- **En esa cuenta viven también el panel y los sitios de otros clientes**: solo se escribe dentro de la carpeta de este dominio. Las demás carpetas de `~/domains/` no se tocan nunca.
- Subidas: autorizadas de forma continua para este sitio desde el 2026-11-12 (ver regla 5). Usar siempre `herramientas/publicar.sh`, que solo escribe en la carpeta de este dominio.

## Decisiones sobre dudas del brief (2026-11-12, Matías)
- **Mapa**: se acepta el fondo real con nombres de pueblos reales junto a los ficticios.
- **Vehículo 9951 KZD**: pasa a «En servicio (sustitución)» porque reemplaza al 6604 LBC; ajustar los conteos de flota (5 en servicio, 1 en mantenimiento, 0 en reserva) en todas las pantallas.
- **«IA responsable»**: **no va en el menú lateral** ni tiene pantalla propia. Se construye solo el panel dentro de `motor/reglas.html`, como pide el brief. Una pantalla propia sería un cambio al inventario y se pide aparte.
- **«Acceder con Cl@ve»**: lleva el logo de Cl@ve. Es la única excepción a la regla de «sin logos reales».

## Coche compartido (2026-12-30, pedido de Guillermo a través de Matías)
- App complementaria y separada del transporte a demanda, en `tad-mockup/coche-compartido/` (14 pantallas), con su panel de gestión en `tad-mockup/admin/coche-compartido.html`. Es una ampliación del inventario del brief, aprobada por Matías. Requisitos y decisiones en `docs/coche-compartido.md`.
- Importes, porcentajes y plazos son de ejemplo hasta tener las reglas del AUF. No escribirlos en las pantallas: salen de `js/datos/coche-compartido.js`.
- **Públicos distintos (Matías, 2026-12-30)**: dentro de la app de coche compartido no se ofrece ni se enlaza el transporte a demanda. Tampoco se muestra la marca arraigIA en `coche-compartido/`: su portada es el enlace que se envía para presentarla.

## Plan de trabajo
- Plan general, orden de sesiones, reglas comunes y decisiones: `docs/plan.md`. **Leerlo siempre.**
- Un plan por bloque: `docs/plan-bloque-1.md` … `docs/plan-bloque-7.md`. Cada sesión construye solo lo de su plan y para.
- Las comprobaciones automáticas viven en `herramientas/` (no se suben al hosting).
