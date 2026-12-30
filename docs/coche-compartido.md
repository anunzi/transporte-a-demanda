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
| Carpooling femenino | Opción «solo entre mujeres» en `registro.html`, `perfil.html` y `companeros.html` |
| Simular un chat entre conductor y viajeros | `chat.html`, con los dos móviles a la vez |

## Supuestos por confirmar
- **Reglas del AUF**: los importes son inventados (0,10 € por km, incentivo del 50 % al pasajero y 0,50 € por viaje al conductor; cancelación sin coste hasta 2 horas antes).
- **Registro del viaje**: lo confirman conductor y pasajero durante el trayecto.
- **Solo entre mujeres**: quien la activa ve solo a mujeres y solo ellas la ven. Falta decidir cómo se acredita.
- **Nombre**: en pantalla se llama «Coche compartido».
- **Gestión interna**: no hay pantallas para la administración (reglas, incentivos, incidencias); no estaban en el pedido.
