# Hoja de ruta

**Estado al 29 de diciembre de 2026:** propuesta aprobada y tecnología elegida. El desarrollo empieza el 4 de enero.

| Fase | Fechas | Está cumplida cuando… | Estado |
| --- | --- | --- | --- |
| **0. Arranque** | 4 – 15 ene | Las reglas operativas están aprobadas, los ambientes funcionan y la voz cumple con los datos en la UE | Próxima |
| **1. Reservas, API y panel** | 18 ene – 12 feb | La oficina reserva desde el panel y el sistema crea los itinerarios en staging | Pendiente |
| **2. Web y conductor** | 1 – 26 feb | Un viaje se completa en pruebas, de la reserva a la recogida | Pendiente |
| **3. Voz, avisos y encuesta** | 8 feb – 5 mar | El agente reserva en un número de pruebas y llegan los avisos | Pendiente |
| **4. Seguridad y pruebas internas** | 1 – 19 mar | No quedan fallos graves, y la oficina y los conductores lo han probado | Pendiente |
| **5. Producción y presentación** | 22 – 31 mar | **El producto se presenta terminado, sin abrir** | Pendiente |
| **6. Piloto y apertura** | Desde abril, por fijar | El piloto con vecinos termina y se firma el acta de recepción | Por planificar |

Las fases 1 a 4 se solapan a propósito: cada pantalla empieza cuando la parte de la API que necesita ya está.

## Fechas de control

| Fecha | Qué comprobamos | Si no se cumple |
| --- | --- | --- |
| **15 ene** | Datos del ayuntamiento, acceso a Tarjeta Ciudadana y ambientes | Seguimos con datos ficticios y se avisa por escrito del riesgo |
| **12 feb** | Reservas completas desde el panel y API real de Tarjeta Ciudadana en pruebas | Se decide el plan alternativo de verificación |
| **5 mar** | Todas las funciones están hechas; desde aquí solo se corrige | Se decide qué se recorta |
| **19 mar** | Producto terminado y probado | El único margen que queda son Semana Santa y los días 29 y 30 |
| **31 mar** | Presentación | — |

## Cómo se actualiza

Los viernes se cambia el estado de cada fase según ClickUp. Si una fecha de control se mueve, se anota el motivo en [Decisiones](./proyecto/decisiones.md).
