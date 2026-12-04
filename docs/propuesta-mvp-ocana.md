# Transporte a Demanda Ocaña — Propuesta de MVP

4 de diciembre de 2026 · Matías Casasola · Anunzi-Kuanthico

## Resumen

Proponemos poner en marcha en Ocaña, en unos 3 meses, una primera versión operativa del servicio de transporte a demanda (MVP).

El sistema cubre el recorrido completo:
1. El vecino pide el viaje por teléfono, por la web o en la oficina.
2. El sistema lo valida, comprueba si hay plaza y le confirma la reserva.
3. Al cerrar el plazo de reservas, el sistema organiza las rutas del día y prepara el itinerario de cada conductor.
4. Tras el viaje, el vecino responde una encuesta de satisfacción.

El servicio funciona con:
- los **2 vehículos del servicio**: uno adaptado para PMR y otro no;
- **rutas y paradas fijas**, físicas y virtuales;
- una **base de usuarios propia** del servicio.

En cifras:

- **Precio de implantación**: 65.000 € más IVA.
- **Plazo**: 12 semanas hasta la puesta en producción, más 4 semanas de acompañamiento.
- **Servicio anual**, a partir del fin del acompañamiento: 28.800 € al año (2.400 € al mes). Incluye alojamiento, agente de voz, SMS, soporte y mantenimiento.

## Qué hace el sistema

Sigue el proceso definido para el servicio, paso a paso:

| Paso | Qué ocurre | Cómo lo resuelve el MVP |
| --- | --- | --- |
| 1. Solicita el viaje | Por teléfono, por la web o en la oficina | **Teléfono**: agente de voz con IA que atiende las 24 horas y pasa la llamada a una persona en horario de oficina. **Web**: aplicación web de reservas, adaptada al móvil, sin instalar nada. **Oficina**: el personal municipal reserva desde el panel de gestión. |
| 2. Datos del viaje | Origen, destino, fecha, hora y necesidad PMR | Los mismos datos en los tres canales. Origen y destino se eligen entre las paradas del servicio. |
| 3. Recepción | Se registra la solicitud | Cada solicitud queda registrada con su canal, fecha y hora. |
| 4. Validación del usuario | Se comprueba quién es | Se valida contra una **base de usuarios propia del servicio**: DNI o NIE, teléfono, municipio y necesidades de accesibilidad. Si la persona no está registrada, se la da de alta en el momento. La oficina puede marcar a un usuario como «verificado» cuando presenta la documentación. Al arrancar, se pueden cargar los usuarios que ya tenga el ayuntamiento. |
| 5. Disponibilidad | ¿Hay plaza en esa fecha y hora? | El sistema comprueba las plazas libres en cada tramo del servicio y la plaza PMR del vehículo adaptado. Las reservas se hacen como mínimo con un día de antelación. |
| — Propuesta alternativa | Si no hay plaza | El sistema ofrece el servicio más cercano con plaza (antes o después) o el mismo horario otro día. |
| 6. Ruta y agrupación | Se organizan los viajeros | Al cerrarse el plazo de reserva de cada día, el sistema reúne todas las reservas y agrupa a los viajeros por servicio. Activa las paradas virtuales solo si alguien ha reservado en ellas y calcula la hora prevista en cada parada. Las rutas y sus horarios base son fijos. |
| — Vehículo y conductor | Se asignan el vehículo y el conductor | Con reglas sencillas: si viaja alguien con necesidad PMR, va el vehículo adaptado. El conductor se asigna según el cuadrante de turnos. El resultado es el **itinerario del día** de cada vehículo: paradas en orden, horas y viajeros. |
| 7. Confirmación | Al usuario | Al reservar, el usuario recibe un SMS (y un correo, si lo tiene) con la reserva. El día anterior al viaje recibe otro aviso con la hora y la parada de recogida definitivas. |
| Uso del servicio | Recogida y traslado | El conductor usa la **app web del conductor** en su tablet o móvil. Allí ve el itinerario que preparó el sistema: la ruta del día, la lista de viajeros con sus necesidades y las paradas en orden. Marca quién sube y quién no se presenta, y abre y cierra el servicio. |
| Encuesta | Opinión del usuario | Después del viaje, el usuario recibe un SMS con un enlace a una encuesta de 3 preguntas. |

**Además, el sistema incluye:**
- **Modificación y cancelación de reservas** por cualquiera de los tres canales, dentro del plazo de reserva.
- **Panel de gestión** para la oficina y el operador:
  - reservas del día y próximas;
  - itinerarios de cada vehículo;
  - usuarios y altas;
  - vehículos y conductores;
  - rutas, paradas y horarios;
  - incidencias;
  - informes básicos exportables: viajes, ocupación, no presentados y resultados de la encuesta.
- **API REST documentada** (OpenAPI), que es la vía por la que el agente de voz, la web, la app del conductor y el panel operan sobre el sistema. Más adelante se pueden conectar por la misma vía otros canales, como WhatsApp o apps de terceros, sin rehacer nada.

## Qué queda fuera de este MVP

- Validación con la Tarjeta Ciudadana: la sustituye la base de usuarios propia.
- App nativa para el usuario: la sustituye la aplicación web de reservas.
- Canal de WhatsApp.
- Pago en línea: en el MVP se cobra a bordo.
- Optimización dinámica de rutas: en el MVP, las rutas y los horarios base son fijos.
- Integraciones con sistemas de terceros. La API queda preparada para conectarlos.
- Cuadros de mando avanzados y predicción de demanda.
- Las tablets o los móviles de los conductores, que aporta el servicio.
- La operación diaria del servicio.

## Cómo lo construimos

- **Una sola aplicación bien organizada**, sobre una base de datos estándar de código abierto preparada para trabajar con mapas: PostgreSQL con su extensión geográfica PostGIS. Es suficiente para 2 vehículos y decenas de viajes al día, es más barata de mantener y de asegurar, y puede crecer sin rehacerse.
- **El agente de voz opera sobre la misma API** que la web y la app del conductor. Usamos la plataforma de voz de Anunzi, que ya está en producción.
- **El diseño ya está hecho.** La maqueta navegable de la Plataforma Digital TAD sirve de base para las pantallas del conductor, la web de reservas y el panel.
- **El desarrollo está asistido por IA** bajo dirección técnica senior, con un responsable de calidad dedicado. Así el equipo es pequeño y los plazos cortos, sin bajar el nivel de revisión ni de pruebas.

## Seguridad y cumplimiento normativo

El sistema se aloja en **servidores contratados y administrados por Anunzi-Kuanthico dentro de la Unión Europea**, con centros de datos en España y un proveedor con certificación ENS de categoría alta. Los datos no salen de la UE.

**Proveedores candidatos:**

| Proveedor | Ubicación del centro de datos |
| --- | --- |
| Amazon Web Services (AWS) | Región España, en Aragón |
| Microsoft Azure | Región España Central, en Madrid |
| Google Cloud | Región Madrid |
| Oracle Cloud | Región Madrid |
| Arsys | Proveedor español, en Logroño |

Todos tienen centros de datos en España y certificación ENS. Antes de contratar, se comprueba el certificado vigente en el catálogo del Centro Criptológico Nacional (CCN). La elección final se cierra en la fase de arranque, según precio y requisitos del ayuntamiento.

| Norma | Qué hacemos |
| --- | --- |
| **RGPD y LOPDGDD** | El ayuntamiento es el responsable del tratamiento y Anunzi-Kuanthico es el encargado, con contrato de encargo (artículo 28). Además:<br>• registro de actividades de tratamiento;<br>• evaluación de impacto (EIPD), porque se tratan datos de movilidad y de discapacidad de personas mayores y vulnerables;<br>• minimización de datos y plazos de conservación definidos;<br>• gestión de los derechos de los usuarios. |
| **ENS (RD 311/2022)** | El sistema se construye con las medidas de seguridad de **categoría MEDIA**:<br>• cifrado en tránsito y en reposo;<br>• doble factor para el personal, con roles y permisos;<br>• registro de actividad;<br>• copias de seguridad diarias cifradas;<br>• monitorización y gestión de vulnerabilidades.<br>Se entregan la documentación de seguridad, el análisis de riesgos y la declaración de aplicabilidad. |
| **Reglamento europeo de IA** | El agente de voz avisa al inicio de cada llamada de que es un asistente automático, y siempre se puede pedir hablar con una persona. Las grabaciones se tratan conforme al RGPD: se avisa de la grabación y el plazo de conservación está definido. |
| **Accesibilidad (RD 1112/2018)** | La web de reservas cumple WCAG 2.1 AA (UNE-EN 301549). La app del conductor está pensada para usarse con una mano, con letra grande y alto contraste. |
| **Pruebas de seguridad** | Prueba de intrusión externa antes de abrir el servicio y corrección de lo que se encuentre. |

**Certificación ENS.** Como en cualquier sistema de una administración, el ayuntamiento decide la categoría del sistema. Hay dos caminos:
- **Si el contrato exige el certificado de conformidad ENS de categoría MEDIA desde el inicio**, se añade la auditoría de certificación por una entidad acreditada. Esto suma **12.000 €** y unas 4 semanas más.
- **Si no lo exige**, el servicio puede arrancar con las medidas ya implantadas y la certificación se hace en los 6 meses siguientes.

## Equipo

- **Desarrollo y dirección técnica: Matías Casasola.** Se encarga de la arquitectura, el desarrollo con agentes de IA, la revisión de todo el código, la integración del agente de voz y la infraestructura.
- **Responsable de calidad (QA).** Prepara el plan de pruebas desde el primer día. Hace las pruebas funcionales, de accesibilidad y de seguridad, prueba el agente de voz con personas mayores y sigue el piloto.
- **Relación con el ayuntamiento: Guillermo.** Es el interlocutor con el ayuntamiento para las reglas operativas, las validaciones y la aprobación de entregas.
- **Apoyo externo especializado.** Asesoría en protección de datos (EIPD y contrato de encargo), consultoría ENS y prueba de intrusión.

## Etapas y plazos

El plan dura 12 semanas hasta la puesta en producción, más 4 semanas de acompañamiento. Las semanas empiezan a contar desde la firma y la entrega de la información operativa: rutas, paradas, horarios y usuarios iniciales.

| Fase | Semanas | Qué se hace | Entrega |
| --- | --- | --- | --- |
| 0. Arranque | S1–S2 | Taller con el ayuntamiento para definir rutas, paradas, horarios, capacidades, reglas de reserva y textos de los SMS y del agente. Carga inicial de usuarios. Alta de servidores y plan de seguridad. | Documento de reglas operativas aprobado |
| 1. Núcleo y API | S3–S6 | Usuarios y validación, reservas, disponibilidad y alternativas. Organización de rutas y asignación de vehículo. Itinerarios, notificaciones, API documentada y panel de gestión. | Reservas e itinerarios funcionando desde el panel, en el entorno de pruebas |
| 2. Web y conductor | S5–S8 | Aplicación web de reservas y app web del conductor | Recorrido completo en pruebas, de la reserva a la recogida |
| 3. Agente de voz | S6–S9 | Flujo telefónico completo: reserva, cambios, cancelaciones, paso a una persona y avisos | Agente operativo en un número de pruebas |
| 4. Seguridad y piloto | S9–S11 | Prueba de intrusión y correcciones. Documentación RGPD y ENS. Piloto con vecinos reales. Formación a la oficina y a los conductores. | Informe del piloto y del pentest |
| 5. Producción | S12, más 4 semanas | Apertura del servicio y acompañamiento intensivo | Servicio abierto y acta de recepción |

## Qué se entrega

- **Sistema en producción:**
  - API documentada;
  - panel de gestión;
  - aplicación web de reservas;
  - app web del conductor con itinerarios;
  - agente de voz en el número del servicio;
  - SMS y correos de confirmación y aviso;
  - encuesta de satisfacción.
- **Infraestructura:** entornos de pruebas y de producción en la UE, copias de seguridad diarias, monitorización y alertas.
- **Documentación de seguridad y datos:**
  - EIPD;
  - registro de tratamientos;
  - contrato de encargo;
  - política de seguridad y análisis de riesgos ENS;
  - informe de la prueba de intrusión.
- **Manuales y formación:**
  - manual de la oficina y manual del conductor;
  - 2 sesiones de formación;
  - informe del piloto con métricas: llamadas, reservas, ocupación, puntualidad y satisfacción.

## Precio

| Partida | Precio (€, sin IVA) |
| --- | --- |
| Arranque, reglas operativas y plan de seguridad | 6.000 |
| Núcleo de reservas, validación de usuarios, organización de rutas, API y panel de gestión | 19.000 |
| Aplicación web de reservas y app web del conductor | 12.000 |
| Agente de voz con IA | 11.000 |
| Seguridad y protección de datos (EIPD, documentación ENS, prueba de intrusión) | 9.000 |
| Piloto, formación, puesta en producción y acompañamiento | 8.000 |
| **Total implantación** | **65.000** |
| Opcional: certificación ENS de categoría MEDIA con auditoría acreditada | 12.000 |

**Servicio anual: 28.800 € al año (2.400 € al mes).** Las 4 semanas de acompañamiento posteriores a la puesta en producción están incluidas en el precio de implantación. El servicio anual empieza a facturarse al terminar ese acompañamiento. Incluye:

- **Alojamiento**: servidores en la UE, copias de seguridad, monitorización y actualizaciones de seguridad.
- **Agente de voz**: hasta 2.000 llamadas al mes.
- **SMS**: hasta 2.000 al mes.
- **Soporte y mantenimiento**: soporte en horario laboral, respuesta en menos de 24 horas y corrección de errores.

Las mejoras nuevas se presupuestan aparte, por bolsa de horas o por módulo.

**Forma de pago:**

| Momento | Porcentaje |
| --- | --- |
| A la firma | 30 % |
| Al inicio del piloto (S9) | 40 % |
| Con el acta de recepción | 30 % |

**Validez de la oferta:** 60 días.

## Supuestos

El precio y el plazo se basan en estas condiciones. Si cambian, se revisan.

- **Vehículos:** 2 (1 adaptado).
- **Territorio:** Ocaña y 3 municipios más.
- **Rutas:** hasta 10 rutas fijas, con sus paradas físicas y virtuales.
- **Horario:** servicio en horario diurno.
- **Idioma:** castellano.
- **Volumen:** hasta 2.000 llamadas y 2.000 SMS al mes. Si el volumen supera esa cifra de forma sostenida, se revisa la cuota con el ayuntamiento.
- **Información inicial:** el ayuntamiento entrega la información operativa y los usuarios iniciales en las 2 primeras semanas.
- **Medios del ayuntamiento:** aporta los dispositivos de los conductores (tablet o móvil Android con datos) y el número de teléfono del servicio, o autoriza a portarlo.

## Riesgos y cómo los tratamos

| Riesgo | Cómo lo tratamos |
| --- | --- |
| Reglas operativas poco definidas | Se cierran por escrito en la fase 0, antes de construir. |
| Personas mayores y agente de voz | Pruebas con usuarios reales en el piloto y frases sencillas. Siempre se puede pasar a una persona, y la reserva también puede hacerse en la oficina. |
| Datos de usuarios iniciales incompletos | Alta en el momento de la primera reserva y verificación posterior en la oficina. |
| Exigencia de certificación ENS desde el primer día | La certificación opcional está presupuestada, y las medidas se implantan igualmente desde el inicio. |
| Más demanda de la prevista | El sistema escala sin cambios. Si se superan las cuotas de llamadas y SMS de forma sostenida, se revisa la cuota. |
