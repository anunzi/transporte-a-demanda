# Plan maestro

Es el documento central del proyecto. Si otro documento, una tarea o una pantalla lo contradice, manda este, y se corrige lo demás. Para cambiarlo hace falta el OK de Matías y una línea en [Decisiones](./proyecto/decisiones.md).

La propuesta aprobada sigue siendo el acuerdo con el cliente. Donde este plan se aparta de ella, está indicado en [Cambios sobre la propuesta](#cambios-sobre-la-propuesta).

## Qué construimos

**Transporte a demanda, Mesa de Ocaña** es un servicio para que los vecinos reserven su viaje por teléfono, por la web o en la oficina. El sistema los agrupa en rutas fijas y prepara el itinerario de cada conductor.

El nombre del proyecto es ese. arraigIA es otro proyecto, más grande, y su nombre y su logo no aparecen en este.

## Meta

**El 31 de marzo de 2027 presentamos el producto terminado y probado**, todavía sin abrir a los vecinos. Está terminado cuando:

- una reserva hecha por cualquiera de los tres canales llega al panel y al itinerario del conductor;
- el agente de voz reserva, cambia y cancela en una llamada real, y pasa a una persona cuando se le pide;
- los avisos y la encuesta llegan;
- la prueba de intrusión no deja fallos graves abiertos;
- hay manuales para la oficina y para los conductores.

El piloto con vecinos y la apertura vienen después.

## Alcance

| Incluido | Fuera de esta versión |
| --- | --- |
| Agente de voz, 24 horas | App nativa para el vecino o el conductor |
| Web de reservas, adaptada al móvil | Pago en línea: se cobra a bordo |
| Panel de gestión | Rutas que cambian solas según la demanda |
| App web del conductor | Seguimiento del vehículo en directo |
| API documentada | Reservar conversando por WhatsApp |
| Avisos por WhatsApp, SMS y llamada | Predicción de demanda |
| Encuesta de 3 preguntas | Idiomas distintos del castellano |

**Tamaño:** 2 vehículos (1 adaptado), Ocaña y 3 municipios más, hasta 10 rutas fijas, y hasta 2.000 llamadas y 2.000 SMS al mes.

## Recorrido de un viaje

1. **Solicitud.** El vecino llama, entra en la web o va a la oficina.
2. **Verificación.** El sistema consulta la [API de Tarjeta Ciudadana](./tecnica/verificacion-usuarios.md).
3. **Datos del viaje.** Parada de subida y de bajada, fecha, hora y necesidad PMR.
4. **Disponibilidad.** Se comprueban las plazas en cada tramo y la plaza PMR. Si no hay, se ofrece la alternativa más cercana.
5. **Confirmación.** El viajero recibe un [aviso](./tecnica/avisos.md).
6. **Cierre del día.** Se reserva como mínimo con un día de antelación. Al cerrar el plazo, el sistema activa las paradas virtuales con reservas, asigna vehículo y conductor y crea el itinerario. Si viaja alguien con necesidad PMR, va el vehículo adaptado.
7. **Recordatorio.** El día anterior se avisa de la hora y la parada definitivas.
8. **Viaje.** El conductor marca quién sube y quién no se presenta.
9. **Encuesta.** Después del viaje se envía el enlace.

## Reglas de construcción

1. **Una sola API.** El agente, la web, el panel y el conductor usan la misma. Las reglas de reserva se escriben una vez, en el servidor.
2. **Lo externo se puede sustituir.** Tarjeta Ciudadana, WhatsApp, SMS y voz tienen un simulador, para avanzar y probar sin depender de terceros.
3. **Los datos no salen de la UE**, incluidos los de voz.
4. **Datos reales, solo en producción.** En staging todo es ficticio.
5. **Se guarda lo mínimo** y con un plazo de borrado definido.
6. **Accesible desde el principio**: WCAG 2.1 AA en la web, y botones y letra grandes para el conductor.
7. **La maqueta es la referencia visual**, no el código de partida.

La tecnología elegida está en [Arquitectura](./tecnica/arquitectura.md).

## Seguridad y normativa

| Obligación | Qué hacemos |
| --- | --- |
| RGPD y LOPDGDD | Contrato de encargo, registro de tratamientos, evaluación de impacto y plazos de conservación |
| ENS | Medidas de categoría MEDIA. El contrato no exige el certificado; la propuesta prevé certificar en los 6 meses siguientes |
| Reglamento europeo de IA | El agente avisa de que es automático y siempre se puede hablar con una persona |
| Accesibilidad | WCAG 2.1 AA |
| Prueba de intrusión | La hace un tercero antes de abrir |

## Quién hace qué

| Persona | Responsabilidad |
| --- | --- |
| Matías | Dirección técnica, desarrollo, infraestructura y aprobación de cada publicación en producción |
| Responsable de calidad (por definir) | Plan de pruebas, pruebas y seguimiento del piloto |
| Guillermo | Relación con el ayuntamiento: datos, reglas, validaciones y acuerdos |
| Apoyo externo (por contratar) | Protección de datos, ENS y prueba de intrusión |

## Cómo trabajamos

- **ClickUp** es donde se gestionan las tareas y el proyecto.
- **Esta documentación** explica cómo funciona el sistema. La de usuarios va separada.
- **Una tarea está terminada** cuando funciona en staging, tiene pruebas, la revisó calidad y su documentación está al día.
- **Cada semana** se revisan la hoja de ruta, los bloqueos y las decisiones abiertas.

## Cambios sobre la propuesta

Los dos primeros cambian lo acordado y conviene que Guillermo los deje **por escrito con el ayuntamiento**.

| Tema | Propuesta aprobada | Ahora |
| --- | --- | --- |
| Verificación | Base de usuarios propia; Tarjeta Ciudadana quedaba fuera | API de Tarjeta Ciudadana |
| Piloto con vecinos | Semanas 9 a 11, con el 40 % del pago a su inicio | Después del 31 de marzo; antes, pruebas internas |
| Avisos | SMS y correo | WhatsApp, SMS y llamada de recordatorio |
| Voz | Plataforma de voz de Anunzi | LiveKit. Dónde se aloja está por decidir |

## Decisiones abiertas

| Decisión | Quién | Antes del |
| --- | --- | --- |
| Acceso y documentación de la API de Tarjeta Ciudadana | Guillermo | 15 de enero |
| Qué hacer con quien no tiene la tarjeta, incluidos los otros 3 municipios | Ayuntamiento | 15 de enero |
| Qué hacer si la API no responde | Matías y ayuntamiento | 15 de enero |
| Rutas, paradas, horarios y capacidades | Ayuntamiento | 15 de enero |
| Qué hito sustituye al inicio del piloto en el pago del 40 % | Matías y Guillermo | 15 de enero |
| Transcripción, voz y modelo de IA con datos en la UE | Matías | 15 de enero |
| Dónde va LiveKit: servidor propio en AWS España (lo más probable, unos 55 € al mes más) o LiveKit Cloud, que obliga a cambiar la propuesta. Ver [Arquitectura](./tecnica/arquitectura.md) | Matías | 1 de febrero |
| Responsable de calidad | Matías | 15 de enero |
| Fecha del piloto y de la apertura | Matías y ayuntamiento | 31 de marzo |

## Riesgos principales

| Riesgo | Qué hacemos |
| --- | --- |
| La API de Tarjeta Ciudadana llega tarde o no cubre lo necesario | Construimos con un simulador. Si el 12 de febrero no hay acceso de pruebas, se decide un plan alternativo |
| Los datos del ayuntamiento se retrasan | Empezamos con rutas ficticias; las reales se cargan después |
| Meta o el registro de remitentes de SMS tardan en aprobar | Los trámites se inician en enero y ningún aviso depende de un solo canal |
| Un componente de voz no garantiza datos en la UE | Se comprueba antes de construir el agente |
| Semana Santa (22 al 28 de marzo) | Lo importante se termina el 19 de marzo |
| Todo el desarrollo depende de una persona | Documentación al día, pruebas automáticas y recortes de alcance decididos a tiempo |
