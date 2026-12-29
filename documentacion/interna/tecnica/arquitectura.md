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
| Agente de voz | LiveKit en servidor propio de la UE, conectado a la misma API |
| Alojamiento | AWS, región España (Aragón) |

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

- Servicios concretos de AWS: que estén cubiertos por el certificado ENS vigente, y su precio.
- Transcripción, voz y modelo de IA del agente, con tratamiento de datos en la UE.
- Proveedores de telefonía, SMS y mapas.
