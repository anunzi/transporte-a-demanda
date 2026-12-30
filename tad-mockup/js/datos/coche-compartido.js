/* ==========================================================================
   arraigIA — datos ficticios del coche compartido (window.TAD.compartido)

   Módulo complementario del transporte a demanda. Usa el mismo territorio y el
   mismo día (martes 14/04/2026, 09:40), pero personas, trayectos e importes propios.
   Se carga después de data.js. El bloque entre marcas es JSON puro y lo revisa
   herramientas/datos.py. Los importes, porcentajes y plazos son de ejemplo: los
   definitivos dependen de las reglas que apruebe el AUF. Los precios no se escriben
   en ninguna pantalla: salen de precio() y abono(), al final de este archivo.
   ========================================================================== */
(function () {
  "use strict";
  if (!window.TAD) return;

  var D = /*DATOS-INICIO*/{
  "nombre": "Coche compartido",
  "yo": "cc1",
  "reglas": {
    "aportacionKm": 0.10,
    "incentivoPasajeroPct": 50,
    "incentivoConductorViaje": 0.50,
    "cancelacionSinCosteMin": 120,
    "maxPasajeros": 3
  },
  "lugares": [
    {"id": "dehesa", "nombre": "La Dehesa", "coord": [40.9588, -3.6238]},
    {"id": "robledillo", "nombre": "Iglesia (Robledillo)", "coord": [40.9453, -3.6417]},
    {"id": "puente", "nombre": "Puente Viejo", "coord": [40.9302, -3.661]},
    {"id": "chaparral", "nombre": "El Chaparral", "coord": [40.9163, -3.5843]},
    {"id": "estacion", "nombre": "Estación de autobuses (Valdecerro)", "coord": [40.8958, -3.6046]},
    {"id": "poligono", "nombre": "Polígono El Río (Santa Olalla)", "coord": [40.8662, -3.5522]}
  ],
  "personas": [
    {"id": "cc1", "perfil": "verificado", "nombre": "Laura Benito Sanz", "genero": "mujer", "nucleo": "Robledillo", "rol": "ambos", "correo": "laura.benito@ejemplo.es", "telefono": "6XX XXX 482", "valoracion": 4.9, "viajes": 38, "coche": {"modelo": "Utilitario blanco", "matricula": "0418 LBS", "plazas": 3}},
    {"id": "cc2", "perfil": "verificado", "nombre": "Marcos Villar Peña", "genero": "hombre", "nucleo": "La Dehesa", "rol": "conductor", "valoracion": 4.8, "viajes": 64, "color": "orange", "coche": {"modelo": "Familiar azul", "matricula": "0927 MVP", "plazas": 3}},
    {"id": "cc3", "perfil": "verificado", "nombre": "Nerea Campos León", "genero": "mujer", "nucleo": "Robledillo", "rol": "pasajero", "valoracion": 4.7, "viajes": 21, "color": "purple"},
    {"id": "cc4", "perfil": "verificado", "nombre": "Sonia Prieto Mora", "genero": "mujer", "nucleo": "Puente Viejo", "rol": "conductor", "valoracion": 4.9, "viajes": 45, "color": "green", "coche": {"modelo": "Compacto rojo", "matricula": "0356 SPM", "plazas": 3}},
    {"id": "cc5", "perfil": "revision", "nombre": "Rubén Aguado Rey", "genero": "hombre", "nucleo": "El Chaparral", "rol": "pasajero", "valoracion": 4.6, "viajes": 9, "color": "orange"},
    {"id": "cc6", "perfil": "verificado", "nombre": "Elena Fuentes Marín", "genero": "mujer", "nucleo": "Valdecerro", "rol": "pasajero", "valoracion": 5, "viajes": 27, "color": "purple"},
    {"id": "cc7", "perfil": "sin", "nombre": "Hugo Lorente Díaz", "genero": "hombre", "nucleo": "Robledillo", "rol": "conductor", "valoracion": 4.5, "viajes": 12, "coche": {"modelo": "Berlina gris", "matricula": "0781 HLD", "plazas": 3}}
  ],
  "favoritos": ["cc2", "cc6"],
  "soloMujeres": ["cc4"],
  "trayecto": {
    "nombre": "Casa – Trabajo", "origen": "robledillo", "destino": "poligono", "km": 14, "duracionMin": 22,
    "ida": "07:25", "vuelta": "15:10", "flexMin": 10, "dias": [1, 2, 3, 4, 5]
  },
  "semana": [
    {"fecha": "2026-04-13", "ida": "07:25", "vuelta": "15:10", "rol": "pasajera", "con": ["cc2", "cc3"], "estado": "Realizado"},
    {"fecha": "2026-04-14", "ida": "07:25", "vuelta": "15:10", "rol": "pasajera", "con": ["cc2", "cc3"], "estado": "Confirmado"},
    {"fecha": "2026-04-15", "ida": "07:25", "vuelta": "18:00", "rol": "pasajera", "con": [], "estado": "Sin compañía", "cambio": "Vuelta a las 18:00 solo este día"},
    {"fecha": "2026-04-16", "ida": "07:25", "vuelta": "15:10", "rol": "conductora", "con": ["cc6"], "estado": "Confirmado"},
    {"fecha": "2026-04-17", "ida": null, "vuelta": null, "rol": null, "con": [], "estado": "No viajas", "cambio": "Sin viaje solo este día"}
  ],
  "compatibles": [
    {"persona": "cc2", "pct": 98, "salida": "07:25", "vuelta": "15:10", "dias": "L M X J V", "desvioMin": 0, "desvioKm": 0, "km": 14, "ocupadas": 2, "recogida": "robledillo", "pasa": ["dehesa", "robledillo", "estacion", "poligono"]},
    {"persona": "cc4", "pct": 91, "salida": "07:30", "vuelta": "18:00", "dias": "L M X J", "desvioMin": 4, "desvioKm": 3, "km": 14, "ocupadas": 1, "recogida": "robledillo", "pasa": ["puente", "robledillo", "estacion", "poligono"]},
    {"persona": "cc6", "pct": 94, "salida": "07:40", "vuelta": "15:10", "dias": "M J", "desvioMin": 1, "desvioKm": 0.5, "km": 6, "recogida": "estacion", "pasa": ["robledillo", "estacion", "poligono"]},
    {"persona": "cc5", "pct": 83, "salida": "07:35", "vuelta": "15:15", "dias": "J V", "desvioMin": 5, "desvioKm": 4, "km": 8, "recogida": "chaparral", "pasa": ["robledillo", "chaparral", "estacion", "poligono"]},
    {"persona": "cc7", "pct": 71, "salida": "07:50", "vuelta": "15:30", "dias": "L X V", "desvioMin": 2, "desvioKm": 1, "km": 14, "ocupadas": 0, "recogida": "robledillo", "pasa": ["robledillo", "estacion", "poligono"]}
  ],
  "enviadas": [
    {"id": "s1", "persona": "cc2", "fecha": "2026-04-14", "hora": "15:10", "estado": "Aceptada"},
    {"id": "s2", "persona": "cc7", "fecha": "2026-04-08", "hora": "07:50", "estado": "Cancelada", "nota": "La cancelaste tú, sin coste."}
  ],
  "miCoche": {"fecha": "2026-04-16", "salida": "07:25", "aceptados": ["cc6"], "pendientes": ["cc5"], "mensaje": "Hola, Laura. El jueves entro a las ocho. ¿Te queda una plaza?"},
  "chat": {
    "conductor": "cc2", "pasajeros": ["cc1", "cc3"],
    "mensajes": [
      {"de": "cc2", "hora": "09:28", "texto": "Buenos días. Esta tarde salimos a las 15:10, como siempre."},
      {"de": "cc3", "hora": "09:30", "texto": "Perfecto, allí estaré."},
      {"de": "cc1", "hora": "09:32", "texto": "Yo salgo de una reunión a las 15:05. ¿Me esperáis cinco minutos si me retraso?"},
      {"de": "cc2", "hora": "09:33", "texto": "Claro, sin problema. ¿Quedamos en la puerta principal del polígono?"},
      {"de": "cc1", "hora": "09:35", "texto": "Sí, en la puerta principal. ¡Gracias!"},
      {"de": "cc3", "hora": "09:36", "texto": "Marcos, ¿puedes dejarme hoy en la estación de Valdecerro?"},
      {"de": "cc2", "hora": "09:38", "texto": "Sí, nos pilla de camino. Os aviso cuando salga hacia la puerta."}
    ],
    "respuestas": {
      "cc2": ["Recibido. Luego nos vemos.", "De acuerdo, lo tengo en cuenta.", "Perfecto, gracias por avisar."],
      "cc1": ["Vale, gracias por avisar.", "Perfecto, Marcos.", "Genial, allí nos vemos."]
    },
    "rapidos": {
      "cc1": ["Ya estoy en el punto de encuentro", "Llego 5 minutos tarde", "Hoy no puedo ir"],
      "cc2": ["Salgo ahora", "Llego en 5 minutos", "Ya estoy en la puerta"]
    }
  },
  "enCurso": {"hora": "15:12", "salida": "15:10", "llegada": "15:34", "persona": "cc2", "numero": "CC-2026-01873"},
  "historial": [
    {"id": "CC-2026-01861", "fecha": "2026-04-14", "sentido": "Ida", "hora": "07:25", "rol": "pasajera", "con": ["cc2", "cc3"], "km": 14, "estado": "Realizado"},
    {"id": "CC-2026-01844", "fecha": "2026-04-13", "sentido": "Vuelta", "hora": "15:10", "rol": "pasajera", "con": ["cc2", "cc3"], "km": 14, "estado": "Realizado"},
    {"id": "CC-2026-01829", "fecha": "2026-04-13", "sentido": "Ida", "hora": "07:25", "rol": "pasajera", "con": ["cc2", "cc3"], "km": 14, "estado": "Realizado"},
    {"id": "CC-2026-01790", "fecha": "2026-04-09", "sentido": "Vuelta", "hora": "15:10", "rol": "conductora", "con": ["cc6"], "km": 14, "kmPasajeros": [6], "estado": "Realizado"},
    {"id": "CC-2026-01772", "fecha": "2026-04-09", "sentido": "Ida", "hora": "07:25", "rol": "conductora", "con": ["cc6"], "km": 14, "kmPasajeros": [6], "estado": "Realizado"},
    {"id": "CC-2026-01755", "fecha": "2026-04-08", "sentido": "Ida", "hora": "07:50", "rol": "pasajera", "con": ["cc7"], "km": 14, "estado": "Cancelado"}
  ],
  "incidencias": [
    {"id": "CCI-0037", "fecha": "2026-04-09", "tipo": "Uso de la aplicación", "texto": "El aviso de salida llegó tarde", "estado": "Resuelta"}
  ],
  "gestion": {
    "meses": [
      {"mes": "2026-01", "registrados": 480, "realizados": 446, "pasajeros": 669, "km": 7360},
      {"mes": "2026-02", "registrados": 540, "realizados": 505, "pasajeros": 770, "km": 8470},
      {"mes": "2026-03", "registrados": 620, "realizados": 584, "pasajeros": 908, "km": 9990}
    ],
    "personas": {"total": 214, "verificadas": 168, "revision": 3, "sinVerificar": 43, "soloMujeres": 31},
    "revisiones": [
      {"id": "cv1", "nombre": "Inés Carrasco Vega", "nucleo": "Robledillo", "fecha": "2026-04-14", "hora": "08:52", "pide": "Solo entre mujeres"},
      {"id": "cv2", "nombre": "Rubén Aguado Rey", "nucleo": "El Chaparral", "fecha": "2026-04-13", "hora": "19:20", "pide": "Perfil verificado"},
      {"id": "cv3", "nombre": "Paula Otero Luna", "nucleo": "Valdecerro", "fecha": "2026-04-13", "hora": "17:05", "pide": "Solo entre mujeres"}
    ],
    "viajes": [
      {"id": "CC-2026-01873", "fecha": "2026-04-14", "hora": "15:10", "sentido": "Vuelta", "conduce": "cc2", "con": ["cc1", "cc3"], "km": [14, 14], "estado": "Confirmado"},
      {"id": "CC-2026-01863", "fecha": "2026-04-14", "hora": "07:30", "sentido": "Ida", "conduce": "cc4", "con": ["cc6"], "km": [6], "estado": "Realizado"},
      {"id": "CC-2026-01861", "fecha": "2026-04-14", "hora": "07:25", "sentido": "Ida", "conduce": "cc2", "con": ["cc1", "cc3"], "km": [14, 14], "estado": "Realizado"},
      {"id": "CC-2026-01844", "fecha": "2026-04-13", "hora": "15:10", "sentido": "Vuelta", "conduce": "cc2", "con": ["cc1", "cc3"], "km": [14, 14], "estado": "Realizado"},
      {"id": "CC-2026-01790", "fecha": "2026-04-09", "hora": "15:10", "sentido": "Vuelta", "conduce": "cc1", "con": ["cc6"], "km": [6], "estado": "Realizado"},
      {"id": "CC-2026-01755", "fecha": "2026-04-08", "hora": "07:50", "sentido": "Ida", "conduce": "cc7", "con": ["cc1"], "km": [14], "estado": "Cancelado"}
    ],
    "incidencias": [
      {"id": "CCI-0036", "fecha": "2026-04-08", "tipo": "Seguridad", "texto": "Conducción peligrosa", "estado": "En revisión"},
      {"id": "CCI-0035", "fecha": "2026-04-07", "tipo": "Uso de la aplicación", "texto": "Error en un abono", "estado": "Pendiente"},
      {"id": "CCI-0037", "fecha": "2026-04-09", "tipo": "Uso de la aplicación", "texto": "El aviso de salida llegó tarde", "estado": "Resuelta"},
      {"id": "CCI-0034", "fecha": "2026-04-06", "tipo": "Seguridad", "texto": "El coche no coincidía con el de la app", "estado": "Resuelta"}
    ]
  }
}/*DATOS-FIN*/;

  function porId(lista, id) { return lista.filter(function (x) { return x.id === id; })[0]; }
  function redondear(n) { return Math.round(n * 100) / 100; }

  D.persona = function (id) { return porId(D.personas, id); };
  D.lugar = function (id) { return porId(D.lugares, id); };
  D.compatible = function (id) { return D.compatibles.filter(function (c) { return c.persona === id; })[0]; };
  D.conduce = function (p) { return p.rol !== "pasajero"; };
  D.nombreCorto = function (id) { return D.persona(id).nombre.split(" ")[0]; };

  /** Lo que cuesta un trayecto a un pasajero: aportación, incentivo y lo que paga. */
  D.precio = function (km) {
    var a = redondear(km * D.reglas.aportacionKm), i = redondear(a * D.reglas.incentivoPasajeroPct / 100);
    return { aportacion: a, incentivo: i, paga: redondear(a - i) };
  };
  /** Lo que recibe quien conduce, según los km de cada pasajero. */
  D.abono = function (kms) {
    var a = redondear(kms.reduce(function (s, k) { return s + D.precio(k).aportacion; }, 0));
    var i = kms.length ? D.reglas.incentivoConductorViaje : 0;
    return { aportaciones: a, incentivo: i, total: redondear(a + i) };
  };
  /** Movimiento económico de un viaje del historial (negativo = cargo; cero si se canceló). */
  D.movimiento = function (v) {
    if (v.estado !== "Realizado") return 0;
    return v.rol === "conductora" ? D.abono(v.kmPasajeros).total : -D.precio(v.km).paga;
  };

  /** Incentivos que financia el AUF en un conjunto de viajes (km sumados de todos los pasajeros). */
  D.incentivos = function (kmPasajeros, viajes) {
    var p = D.precio(kmPasajeros).incentivo, c = redondear(viajes * D.reglas.incentivoConductorViaje);
    return { pasajeros: p, conductores: c, total: redondear(p + c) };
  };

  window.TAD.compartido = D;
})();
