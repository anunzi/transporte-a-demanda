# Arquitectura

::: info Estado
Tecnología aprobada el 29 de diciembre de 2026. Todavía no hay código del producto.
:::

Una sola aplicación de servidor, con una API que usan todos los canales. Es suficiente para 2 vehículos y decenas de viajes al día, y más fácil de mantener y asegurar que varios servicios separados.

| Pieza | Tecnología |
| --- | --- |
| Panel, web de reservas y app del conductor | React, Vite y TypeScript. Tailwind y shadcn/ui para el diseño, TanStack Query para los datos |
| Servidor y API | Node.js y TypeScript. API REST documentada con OpenAPI |
| Base de datos | PostgreSQL con PostGIS |
| Tareas programadas | Cierre del día, avisos y encuesta, con reintentos |
| Agente de voz | LiveKit en servidor propio de la UE, aparte del alojamiento de la plataforma, conectado a la misma API |
| Alojamiento | Producción en AWS, región España (Aragón). Staging en un VPS de Hostinger. Ver [ambientes](./ambientes.md) |

## Módulos del servidor

| Módulo | Se ocupa de |
| --- | --- |
| Viajeros | Contacto, necesidades y resultado de la [verificación](./verificacion-usuarios.md) |
| Red | Municipios, rutas, paradas, horarios y calendario |
| Reservas | Plazas, alternativas, cambios y cancelaciones |
| Itinerarios | Cierre del día, vehículo, conductor y paradas activas |
| Flota | Vehículos, conductores y turnos |
| Avisos | [WhatsApp, SMS y llamadas](./avisos.md) |
| Encuestas | Envío, respuestas y resultados |
| Personal | Acceso con doble factor, roles y registro de actividad |

## Por confirmar en la fase 0

- **Voz: hay que decidir dónde va.** Según la sesión del panel de Anunzi (29 de diciembre de 2026), lo que se usa hoy no es un servidor propio sino LiveKit Cloud, compartido con todos los clientes de Anunzi, con agentes en Frankfurt y, como opción, en Virginia. No cumple lo prometido en la propuesta: no hay centros de datos en España, no hay constancia de ENS y no está demostrado que todos los datos queden en la UE. Además, las grabaciones están en un almacenamiento con dominio público y no tienen plazo de borrado por defecto.
- Transcripción, voz y modelo de IA del agente, con tratamiento de datos en la UE.
- Proveedores de telefonía, SMS y mapas.
