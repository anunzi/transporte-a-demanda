# Transporte a Demanda Ocaña — Propuesta de MVP

3 de diciembre de 2026 · Matías Casasola · Anunzi-Kuanthico

## Resumen

La propuesta es poner en marcha en Ocaña, en unos 3 meses, una primera versión operativa del servicio de transporte a demanda (MVP). Cubre el recorrido completo:

- el vecino pide el viaje por teléfono, por la web o en la oficina;
- el sistema lo valida y comprueba si hay plaza;
- confirma la reserva al vecino y avisa al conductor;
- el conductor lo recoge;
- el vecino responde una encuesta de satisfacción.

Funciona con los **2 vehículos del servicio** (uno adaptado para PMR y otro no), con **rutas y paradas fijas** (físicas y virtuales) y una **base de usuarios propia**, en lugar de la Tarjeta Ciudadana.

- **Precio de implantación**: 65.000 € más IVA.
- **Plazo**: 12 semanas hasta la puesta en producción, más 4 semanas de acompañamiento.
- **Servicio anual** desde la puesta en producción: 24.000 € (2.000 € al mes), que incluye alojamiento, agente de voz, SMS, soporte y mantenimiento.

El MVP es la base del proyecto completo, no un desarrollo de usar y tirar. La API, la base de datos, la app del conductor y el agente de voz se aprovechan tal cual cuando se amplíe a la plataforma completa: Tarjeta Ciudadana, optimización de rutas, más municipios e integración con el consorcio.

## Qué hace el sistema

Sigue el proceso definido para el servicio, paso a paso:

| Paso | Qué ocurre | Cómo lo resuelve el MVP |
| --- | --- | --- |
| 1. Solicita el viaje | Por teléfono, web u oficina | **Teléfono**: agente de voz con IA que atiende las 24 horas y pasa la llamada a una persona en horario de oficina. **Web**: aplicación web de reservas, adaptada al móvil, sin instalar nada. **Oficina**: el personal municipal reserva desde el panel de gestión. |
| 2. Datos del viaje | Origen, destino, fecha, hora y necesidad PMR | Los mismos datos en los tres canales. Origen y destino se eligen entre las paradas del servicio. |
| 3. Recepción | Se registra la solicitud | Cada solicitud queda registrada con su canal, fecha y hora. |
| 4. Validación del usuario | Se comprueba quién es | Se valida contra una **base de usuarios propia del servicio** (DNI o NIE, teléfono, municipio y necesidades de accesibilidad). Si la persona no está registrada, se le da de alta en el momento. La oficina puede marcar a un usuario como «verificado» cuando presenta la documentación. Al arrancar se pueden cargar los usuarios que ya tenga el ayuntamiento. |
| 5. Disponibilidad | ¿Hay plaza en esa fecha y hora? | Se comprueban las plazas libres en cada tramo del servicio y la plaza PMR del vehículo adaptado. Se reserva con un día de antelación como mínimo. |
| — Propuesta alternativa | Si no hay plaza | El sistema ofrece el servicio más cercano con plaza, antes o después, o el mismo horario otro día. |
| 6. Ruta y agrupación | Se ordenan los viajeros | Las rutas y sus horarios son fijos. El sistema activa las paradas virtuales solo si alguien ha reservado en ellas, agrupa a los viajeros por servicio y calcula la hora prevista en cada parada. |
| — Vehículo y conductor | Se asigna el vehículo | Con reglas sencillas: si viaja alguien con necesidad PMR, va el vehículo adaptado. El conductor sale del cuadrante de turnos. |
| 7. Confirmación | Al usuario y al conductor | Al usuario le llega un SMS (y un correo, si lo tiene) con la hora y la parada de recogida, y otro aviso el día anterior. El viaje aparece en la app del conductor. |
| Uso del servicio | Recogida y traslado | **App web del conductor** en la tablet o el móvil: muestra la ruta del día, la lista de viajeros con sus necesidades y las paradas en orden. El conductor marca quién sube y quién no se presenta, y abre y cierra el servicio. |
| Encuesta | Opinión del usuario | Tras el viaje, el usuario recibe un SMS con un enlace a una encuesta de 3 preguntas. |

**También incluye:**
- **Modificar y cancelar reservas** por cualquiera de los tres canales.
- **Panel de gestión** para la oficina y el operador:
  - reservas del día y próximas;
  - usuarios y altas;
  - vehículos y conductores;
  - rutas, paradas y horarios;
  - incidencias;
  - informes básicos exportables (viajes, ocupación, no presentados y resultados de la encuesta).
- **API REST documentada** (OpenAPI). La usan el agente de voz, la web, la app del conductor y el panel. Con la misma API, más adelante se pueden conectar otros canales (WhatsApp, la app del consorcio) sin rehacer nada.

## Qué queda fuera de este MVP

Estos puntos pasan a la plataforma completa o se cotizan aparte:

- **Personas y canales**:
  - validación con la Tarjeta Ciudadana;
  - app nativa del usuario (se sustituye por la aplicación web);
  - canal de WhatsApp.
- **Cobro y rutas**:
  - pago en línea: en el MVP se cobra a bordo;
  - optimización dinámica de rutas: en el MVP las rutas son fijas.
- **Integraciones**: con la app MasaCLM, la web del consorcio y GTFS-Flex. La API queda preparada para conectarlas.
- **Análisis**: cuadros de mando avanzados y predicción de demanda.
- **Fuera de nuestro alcance**: las tablets o móviles de los conductores, que aporta el servicio, y la operación diaria del servicio.

## Cómo lo construimos

- **Una sola aplicación bien organizada** con una base de datos geográfica (PostgreSQL con PostGIS). Es suficiente para 2 vehículos y decenas de viajes al día, es más barata de mantener y de asegurar, y crece sin rehacerse.
- **El agente de voz es un usuario más de la API**, igual que la web y la app del conductor. Usamos la plataforma de voz de Anunzi, que ya está en producción.
- **El diseño ya está hecho**: la maqueta navegable de la Plataforma Digital TAD sirve de base para las pantallas del conductor, de la web de reservas y del panel.
- **El desarrollo está asistido por IA** bajo dirección técnica senior, con un responsable de calidad dedicado. Así el equipo es pequeño y los plazos cortos sin bajar el nivel de revisión y pruebas.

## Seguridad y cumplimiento normativo

El sistema se aloja en **servidores contratados y administrados por Anunzi-Kuanthico dentro de la Unión Europea, en centros de datos en España**, con un proveedor que tenga certificación ENS de categoría alta. Los datos no salen de la UE.

| Norma | Qué hacemos |
| --- | --- |
| **RGPD y LOPDGDD** | El ayuntamiento es el responsable del tratamiento y Anunzi-Kuanthico es el encargado, con contrato de encargo (art. 28). Incluye:<br>• registro de actividades de tratamiento;<br>• evaluación de impacto (EIPD), porque se tratan datos de movilidad y discapacidad de personas mayores y vulnerables;<br>• minimización de datos;<br>• plazos de conservación;<br>• gestión de los derechos de los usuarios. |
| **ENS (RD 311/2022)** | El sistema se construye con las medidas de seguridad de **categoría MEDIA**:<br>• cifrado en tránsito y en reposo;<br>• doble factor para el personal;<br>• roles y permisos;<br>• registro de actividad;<br>• copias de seguridad diarias cifradas;<br>• monitorización;<br>• gestión de vulnerabilidades.<br>Se entregan la documentación de seguridad, el análisis de riesgos y la declaración de aplicabilidad. La certificación con auditoría externa es opcional en esta fase (ver más abajo). |
| **Reglamento europeo de IA** | El agente de voz avisa al inicio de cada llamada de que es un asistente automático, y siempre se puede pedir hablar con una persona. Las grabaciones se tratan conforme al RGPD, con aviso y plazo de conservación definido. |
| **Accesibilidad (RD 1112/2018)** | La web de reservas cumple WCAG 2.1 AA (UNE-EN 301549). La app del conductor está pensada para usarse con una mano, con letra grande y alto contraste. |
| **Pruebas de seguridad** | Prueba de intrusión externa antes de abrir el servicio y corrección de los hallazgos. |

**Certificación ENS:** como en cualquier sistema de una administración, el ayuntamiento decide la categoría del sistema. Si el contrato exige el **certificado de conformidad ENS de categoría MEDIA** desde el inicio, se añade la auditoría de certificación por una entidad acreditada: **+12.000 €** y unas 4 semanas más. Si no, el servicio puede arrancar con las medidas ya implantadas y la certificación se hace en los 6 meses siguientes, o al pasar a la plataforma completa.

## Equipo

- **Director tecnológico (Matías Casasola)**: arquitectura, desarrollo con agentes de IA, revisión de todo el código, integración del agente de voz y relación con el ayuntamiento.
- **Responsable de calidad (QA)**: plan de pruebas desde el primer día, pruebas funcionales, de accesibilidad y de seguridad, pruebas del agente de voz con personas mayores y seguimiento del piloto.
- **Apoyo externo especializado**: asesoría en protección de datos (EIPD y contrato de encargo), consultoría ENS y prueba de intrusión.

## Etapas y plazos

En total son 12 semanas desde la firma y la entrega de la información operativa (rutas, paradas, horarios y usuarios iniciales) hasta la puesta en producción, más 4 semanas de acompañamiento.

| Fase | Semanas | Qué se hace | Entrega |
| --- | --- | --- | --- |
| 0. Arranque | S1–S2 | Taller con el ayuntamiento: rutas, paradas, horarios, capacidades, reglas de reserva, textos de los SMS y del agente, carga inicial de usuarios. Alta de servidores y plan de seguridad. | Documento de reglas operativas aprobado |
| 1. Núcleo y API | S3–S6 | Usuarios y validación, reservas, disponibilidad, alternativas, asignación de vehículo, notificaciones, API documentada y panel de gestión | Reservas funcionando desde el panel, en el entorno de pruebas |
| 2. Web y conductor | S5–S8 | Aplicación web de reservas y app web del conductor | Recorrido completo, de la reserva a la recogida, en pruebas |
| 3. Agente de voz | S6–S9 | Flujo telefónico completo: reserva, cambios, cancelaciones, paso a una persona y avisos | Agente operativo en un número de pruebas |
| 4. Seguridad y piloto | S9–S11 | Prueba de intrusión, correcciones, documentación RGPD y ENS, piloto con vecinos reales, formación a la oficina y a los conductores | Informe del piloto y del pentest |
| 5. Producción | S12 (+4 semanas) | Apertura del servicio y acompañamiento intensivo | Servicio abierto y acta de recepción |

## Qué se entrega

- **Sistema en producción**:
  - API documentada;
  - panel de gestión;
  - aplicación web de reservas;
  - app web del conductor;
  - agente de voz en el número del servicio;
  - SMS y correos de confirmación y aviso;
  - encuesta.
- **Infraestructura**: entornos de pruebas y de producción en la UE, copias de seguridad diarias, monitorización y alertas.
- **Documentación de seguridad y datos**:
  - EIPD;
  - registro de tratamientos;
  - contrato de encargo;
  - política de seguridad y análisis de riesgos ENS;
  - informe de la prueba de intrusión.
- **Manuales y formación**:
  - manual de la oficina y del conductor;
  - 2 sesiones de formación;
  - informe del piloto con métricas: llamadas, reservas, ocupación, puntualidad y satisfacción.

## Precio

| Partida | Precio (€, sin IVA) |
| --- | --- |
| Arranque, reglas operativas y plan de seguridad | 6.000 |
| Núcleo de reservas, validación de usuarios, API y panel de gestión | 19.000 |
| Aplicación web de reservas y app web del conductor | 12.000 |
| Agente de voz con IA | 11.000 |
| Seguridad y protección de datos: EIPD, documentación ENS y prueba de intrusión | 9.000 |
| Piloto, formación, puesta en producción y acompañamiento | 8.000 |
| **Total implantación** | **65.000** |
| Opcional: certificación ENS de categoría MEDIA con auditoría acreditada | 12.000 |

**Servicio anual** (desde la puesta en producción): **24.000 € al año (2.000 € al mes)**. Incluye:

- **Alojamiento**: servidores en la UE, copias de seguridad, monitorización y actualizaciones de seguridad.
- **Agente de voz**: hasta 1.000 llamadas al mes. El exceso se factura a 0,60 € por llamada.
- **SMS**: hasta 1.500 al mes.
- **Soporte y mantenimiento**: soporte en horario laboral, respuesta en menos de 4 horas ante incidencias críticas y corrección de errores.

Las mejoras nuevas se presupuestan aparte, por bolsa de horas o por módulo.

**Paso a la plataforma completa:** si en los 12 meses siguientes a la puesta en producción se contrata la plataforma completa de la Mesa de Ocaña, el 50 % del precio de este MVP (32.500 €) se descuenta de su precio de implantación. Todo lo construido se reutiliza.

**Forma de pago:**

| Hito | Porcentaje |
| --- | --- |
| A la firma | 30 % |
| Al inicio del piloto (S9) | 40 % |
| Con el acta de recepción | 30 % |

**Validez de la oferta:** 60 días.

## Supuestos

El precio y el plazo se basan en estas condiciones. Si cambian, se revisan.

- **Operación**:
  - 2 vehículos (1 adaptado) y hasta 6 conductores;
  - Ocaña y hasta 2 municipios o núcleos más;
  - hasta 4 rutas fijas con sus paradas físicas y virtuales;
  - servicio en horario diurno;
  - castellano.
- **Volumen y tiempos**:
  - hasta 1.000 llamadas y 1.500 SMS al mes;
  - el ayuntamiento entrega la información operativa y los usuarios iniciales en las 2 primeras semanas.
- **Medios del ayuntamiento**: aporta los dispositivos de los conductores (tablet o móvil Android con datos) y el número de teléfono del servicio, o autoriza a portarlo.

## Riesgos y cómo los tratamos

| Riesgo | Cómo lo tratamos |
| --- | --- |
| Reglas operativas poco definidas | Se cierran por escrito en la fase 0, antes de construir. |
| Personas mayores y agente de voz | Pruebas con usuarios reales en el piloto, frases sencillas, paso a una persona siempre disponible y reserva también por la oficina. |
| Datos de usuarios iniciales incompletos | Alta en el momento de la primera reserva y verificación posterior en la oficina. |
| Exigencia de certificación ENS desde el día uno | Certificación opcional presupuestada; las medidas se implantan igualmente desde el inicio. |
| Más demanda de la prevista | El sistema escala sin cambios. El agente de voz tiene una cuota mensual y el exceso se factura aparte. |
