# Coche compartido — requisitos y dónde se ve cada uno

Pedido de Guillermo, transmitido por Matías el 2026-12-30. Es un complemento del transporte a demanda, con aplicación y público propios.

| Requisito | Pantalla (`tad-mockup/coche-compartido/`) |
| --- | --- |
| Alta con correo y teléfono verificados; conductor, pasajero o ambos | `registro.html`, `perfil.html`; el papel se alterna en `inicio.html` |
| Origen, destino, horarios, ida y vuelta, repetición semanal y cambios de un día | `trayecto.html` |
| Personas compatibles, desvíos y varios pasajeros | `companeros.html`, `viaje.html`, `solicitudes.html` («Para mi coche») |
| Solicitar, aceptar y cancelar; estado; mensajes sin dar el teléfono | `viaje.html`, `solicitudes.html`, `chat.html` |
| Compañeros habituales, sin acreditar viajes después | `companeros.html` («Habituales», con aviso) |
| Precio, aportaciones e incentivos antes de confirmar | `viaje.html` |
| Registro del viaje, historial, cargos y abonos, incidencias de uso o seguridad | `en-curso.html`, `actividad.html`, `ayuda.html` |
| Verificar el perfil | `verificacion.html` (documento y foto, con revisión de una persona) |
| Carpooling femenino | Opción «solo entre mujeres», disponible solo con el perfil verificado: `verificacion.html`, `perfil.html` y `companeros.html` |
| Gestión por la administración | `tad-mockup/admin/coche-compartido.html` |
| Simular un chat entre conductor y viajeros | `chat.html`, con los dos móviles a la vez: viajera en claro, conductor en oscuro |

## Supuestos por confirmar
- **Reglas del AUF**: los importes son inventados (0,10 € por km, incentivo del 50 % al pasajero y 0,50 € por viaje al conductor; cancelación sin coste hasta 2 horas antes).
- **Registro del viaje**: lo confirman conductor y pasajero durante el trayecto.
- **Solo entre mujeres**: quien la activa ve solo a mujeres verificadas y solo ellas la ven. Se acredita con la verificación del perfil (Matías, 2026-12-30).
- **Nombre**: en pantalla se llama «Coche compartido».
- **Documentos de identidad**: antes del producto real hay que definir quién los revisa, cuánto tiempo se guardan y la base legal para tratarlos.

## Aspecto visual (Matías, 2026-12-30)
- **Cuadrícula de 8 puntos** (4 solo como medio paso) y **escala tipográfica** 12 · 14 · 16 · 20 · 24 · 32 · 40 · 56. Están en `css/tokens.css` y valen solo para las páginas de coche compartido.
- **Jerarquía**: un dato protagonista y, donde hay una acción principal, un solo botón destacado; menos bordes. En «Detalle del viaje» y «Viaje en curso» el mapa llena la parte de arriba y los datos van en una hoja encima.
- **Imagen a pantalla completa** en la portada y en Inicio: `assets/compartido/amanecer.webp`. Es una ilustración propia, generada con `herramientas/paisaje_compartido.js` (sin derechos de terceros).
- **Vidrio en capas** en tarjetas de Inicio, cabeceras y pestañas. La opacidad está calculada para que el texto llegue a 4,5:1 con cualquier fondo, y `herramientas/contraste.py` lo comprueba. Con «reducir transparencia» o «más contraste» activados en el dispositivo, o sin desenfoque en el navegador, los fondos pasan a ser lisos.
- El chat no lleva pestañas abajo, para dejar sitio a la conversación.
