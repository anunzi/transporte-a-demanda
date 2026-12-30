/* ==========================================================================
   arraigIA — piezas comunes de la app de coche compartido (window.CC)

   Recuerda lo que se toca durante la demostración (rol, favoritos, solicitudes…)
   solo en esta pestaña del navegador: al cerrarla, la maqueta vuelve al principio.
   Se carga después de data.js, datos/coche-compartido.js, ui.js y nav.js.
   ========================================================================== */
(function () {
  "use strict";
  var D = TAD.compartido, f = TAD.fmt, h = f.html, CLAVE = "arraigia-compartido";
  var memoria = {};
  try { memoria = JSON.parse(sessionStorage.getItem(CLAVE)) || {}; } catch (e) { /* sin almacenamiento: se empieza de cero */ }

  function leer(clave, defecto) { return clave in memoria ? memoria[clave] : defecto; }
  function guardar(clave, valor) {
    memoria[clave] = valor;
    try { sessionStorage.setItem(CLAVE, JSON.stringify(memoria)); } catch (e) { /* idem */ }
  }

  var ESTADOS = { Aceptada: "success", Confirmado: "success", Realizado: "success", Resuelta: "success", Pendiente: "warning", Enviada: "warning",
    Cancelada: "neutral", Cancelado: "neutral", Rechazada: "neutral", "No viajas": "neutral", "Sin compañía": "info", "Recibida": "info", "En revisión": "warning", "Perfil verificado": "success", "Sin verificar": "neutral" };

  var CC = {
    leer: leer, guardar: guardar,
    $: function (s) { return document.querySelector(s); },
    todos: function (s, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(s)); },
    poner: function (s, t) { CC.todos(s).forEach(function (el) { el.textContent = t; }); },
    estado: function (e) { return '<span class="c-badge c-badge--' + (ESTADOS[e] || "neutral") + '">' + h(e) + "</span>"; },
    avatar: function (id, tam) {
      var p = D.persona(id), partes = p.nombre.split(" ");
      return '<span class="c-avatar' + (tam ? " c-avatar--" + tam : "") + (p.color ? " c-avatar--" + p.color : "") + '" aria-hidden="true">' + partes[0][0] + partes[1][0] + "</span>";
    },
    dia: function (iso) {
      var t = f.fechaLarga(iso).replace(/ de \d{4}$/, "");
      return iso === TAD.fecha ? "Hoy, " + t : t.charAt(0).toUpperCase() + t.slice(1);
    },
    lista: function (ids) {
      var n = ids.map(D.nombreCorto);
      return n.length > 1 ? n.slice(0, -1).join(", ") + (/^i/i.test(n[n.length - 1]) ? " e " : " y ") + n[n.length - 1] : n[0] || "";
    },
    favoritos: function () { return leer("favoritos", D.favoritos); },
    alternarFavorito: function (id) {
      var l = CC.favoritos().slice(), i = l.indexOf(id);
      if (i === -1) l.push(id); else l.splice(i, 1);
      guardar("favoritos", l);
      return i === -1;
    },
    /** Estado de lo que Laura ha pedido u ofrecido a una persona. */
    solicitud: function (id) {
      var inicial = {}; inicial.cc2 = "Aceptada";
      if (D.miCoche.aceptados.indexOf(id) !== -1) inicial[id] = "Aceptada";
      if (D.miCoche.pendientes.indexOf(id) !== -1) inicial[id] = "Pendiente";
      return leer("sol-" + id, inicial[id] || null);
    },
    /** Verificación del perfil de Laura: «sin», «revision» o «verificado». Habilita la opción entre mujeres. */
    perfil: function () { return leer("perfil", D.persona(D.yo).perfil); },
    verificado: function () { return CC.perfil() === "verificado"; },
    nombrePerfil: function (e) { return { sin: "Sin verificar", revision: "En revisión", verificado: "Perfil verificado" }[e]; },
    pedirRevision: function () { guardar("perfil", "revision"); esperarRevision(); },
    /** Quien solo viaja entre mujeres no aparece hasta que el perfil está verificado. */
    visible: function (id) { return D.soloMujeres.indexOf(id) === -1 || CC.verificado(); },
    /** Interruptor «solo entre mujeres»: bloqueado sin perfil verificado, con el motivo y el enlace. */
    opcionMujeres: function (sw, aviso, alCambiar) {
      function pintar() {
        var e = CC.perfil();
        sw.disabled = !CC.verificado();
        sw.checked = CC.verificado() && leer("mujeres", false);
        aviso.innerHTML = e === "verificado" ? "Solo verás a otras mujeres con el perfil verificado, y solo ellas te verán."
          : e === "revision" ? "Estamos revisando tu perfil. Te avisaremos cuando puedas activarla."
          : 'Para activarla, <a href="verificacion.html">verifica tu perfil</a>.';
      }
      pintar();
      sw.addEventListener("change", function () { guardar("mujeres", sw.checked); if (alCambiar) alCambiar(); });
      document.addEventListener("cc:perfil", pintar);
    },
    /** Alta nueva: se olvida lo tocado antes en la demostración. */
    reiniciar: function () { memoria = { paso: leer("paso", 0) }; guardar("perfil", "sin"); },
    ponerSolicitud: function (id, e) { guardar("sol-" + id, e); },
    /** Desglose de precio (pasajero) o de abono (conductora). */
    desglose: function (filas, totalTexto, total) {
      return '<dl class="cc-desglose">' + filas.map(function (x) {
        return "<div><dt>" + h(x[0]) + "</dt><dd>" + (x[1] < 0 ? "−" : "") + f.euros(Math.abs(x[1])) + "</dd></div>";
      }).join("") + '<div class="cc-desglose__total"><dt>' + h(totalTexto) + "</dt><dd>" + f.euros(total) + "</dd></div></dl>";
    },
    desglosePasajero: function (km) {
      var p = D.precio(km);
      return CC.desglose([["Aportación al viaje (" + f.km(km) + ")", p.aportacion], ["Incentivo del AUF (" + f.porcentaje(D.reglas.incentivoPasajeroPct) + ")", -p.incentivo]], "Pagas", p.paga);
    },
    desgloseConductora: function (kms) {
      var a = D.abono(kms);
      return CC.desglose([["Aportación de " + kms.length + (kms.length === 1 ? " pasajero" : " pasajeros"), a.aportaciones], ["Incentivo del AUF por compartir", a.incentivo]], "Recibes", a.total);
    },
    /** Mapa con el recorrido aproximado y sus puntos. */
    mapa: function (sel, lugares, destacado) {
      var m = TADMapa.crear(sel, { zoomControl: false });
      if (!m.disponible) return m;
      var puntos = lugares.map(D.lugar), linea = puntos.map(function (p) { return p.coord; });
      var ruta = L.polyline(linea, { className: "c-map-route c-map-route--r3" }).addTo(m.leaflet);
      puntos.forEach(function (p) {
        var si = p.id === destacado, tam = si ? 22 : 14;
        L.marker(p.coord, { icon: L.divIcon({ className: "", html: '<span class="c-map-stop c-map-stop--' + (si ? "fija c-map-stop--resaltada" : "intercambiador") + '"></span>', iconSize: [tam, tam], iconAnchor: [tam / 2, tam / 2] }), title: p.nombre, alt: p.nombre, keyboard: false })
          .addTo(m.leaflet).bindTooltip(h(p.nombre), { className: "c-map-tooltip", direction: "top", offset: [0, -tam / 2], permanent: si });
      });
      m.leaflet.fitBounds(ruta.getBounds(), { paddingTopLeft: [48, 160], paddingBottomRight: [48, 72] });
      return m;
    }
  };
  // En la maqueta, la revisión del perfil se resuelve sola a los pocos segundos
  function esperarRevision() {
    setTimeout(function () {
      if (CC.perfil() !== "revision") return;
      guardar("perfil", "verificado");
      document.dispatchEvent(new CustomEvent("cc:perfil"));
      TADUI.toast("Ya puedes activar la opción de viajar solo entre mujeres.", { titulo: "Perfil verificado" });
    }, 4500);
  }
  /** La portada empieza siempre un recorrido nuevo. */
  CC.empezar = function () { memoria = {}; guardar("paso", 0); };

  /* ---------- Recorrido guiado: barra con los cuatro pasos en todas las pantallas ---------- */
  var PASOS = [
    { nombre: "El chat", href: "chat.html", pista: "Pulsa «Reproducir la conversación» o escribe en cualquiera de los dos móviles." },
    { nombre: "Crear cuenta", href: "registro.html", pista: "Crea la cuenta de Laura y verifica su perfil. Los datos ya están rellenos." },
    { nombre: "La aplicación", href: "inicio.html", pista: "Cambia entre pasajera y conductora, busca compañeros y pide una plaza." },
    { nombre: "El panel", href: "panel.html", pista: "Revisa un perfil en «Perfiles» y prueba otros importes en «Reglas e incentivos»." }
  ];
  function guia() {
    var pag = (document.body.getAttribute("data-page") || "").replace("compartido-", "");
    if (pag === "index") return;
    var n = { registro: 2, verificacion: 2, panel: 4 }[pag] || 3;
    // El chat es el paso 1, salvo cuando se abre desde dentro de la aplicación
    if (pag === "chat" && leer("paso", 0) !== 3) n = 1;
    guardar("paso", n);
    var p = PASOS[n - 1], sig = PASOS[n], nav = document.createElement("nav");
    nav.className = "cc-guia"; nav.setAttribute("aria-label", "Recorrido");
    nav.innerHTML = '<a class="cc-guia__inicio" href="index.html">Coche compartido</a><ol>' + PASOS.map(function (x, i) {
      return '<li><a href="' + x.href + '" data-paso-guia="' + (i + 1) + '"' + (i + 1 === n ? ' aria-current="step"' : "") + "><span>" + (i + 1) + "</span> " + x.nombre + "</a></li>";
    }).join("") + '</ol><p><strong>Paso ' + n + " de " + PASOS.length + "<span> · " + p.nombre + "</span></strong> " + p.pista + "</p>" +
      (sig ? '<a class="c-btn c-btn--primary" href="' + sig.href + '" data-paso-guia="' + (n + 1) + '">Siguiente: ' + sig.nombre.toLowerCase() + "</a>" : '<a class="c-btn c-btn--primary" href="index.html">Terminar</a>');
    document.body.insertBefore(nav, document.body.firstChild);
    nav.addEventListener("click", function (e) {
      var a = e.target.closest("[data-paso-guia]");
      if (a) guardar("paso", Number(a.getAttribute("data-paso-guia")));
    });
  }
  guia();
  if (CC.perfil() === "revision") esperarRevision();
  window.CC = CC;
})();
