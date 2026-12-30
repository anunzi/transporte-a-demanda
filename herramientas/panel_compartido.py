"""Genera el panel del recorrido de coche compartido (sin marca ni menú de la plataforma).

Uso:  python herramientas/panel_compartido.py

El contenido es el mismo que el de admin/coche-compartido.html: los dos salen de
herramientas/fuentes/admin-compartido.html. Si se cambia esa fuente, hay que volver a correr
este script y también: nueva_pantalla.py admin-compartido herramientas/fuentes/admin-compartido.html
"""
import sys
from pathlib import Path

HERR = Path(__file__).resolve().parent
RAIZ = HERR.parent / "tad-mockup"
sys.path.insert(0, str(HERR))
import iconos  # noqa: E402
from nueva_pantalla import bloque  # noqa: E402

texto = (HERR / "fuentes" / "admin-compartido.html").read_text(encoding="utf-8")
principal = bloque(texto, "MAIN").replace('<script defer src="../js/datos/coche-compartido.js"></script>', "")
html = f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Panel de la administración · Coche compartido</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap">
<link rel="stylesheet" href="../css/tokens.css">
<link rel="stylesheet" href="../css/components.css">
<link rel="stylesheet" href="../css/layout-backoffice.css">
<link rel="stylesheet" href="../css/layout-compartido.css">
<script defer src="../js/data.js"></script>
<script defer src="../js/datos/coche-compartido.js"></script>
<script defer src="../js/ui.js"></script>
<script defer src="../js/nav.js"></script>
<script defer src="../js/charts.js"></script>
<script defer src="../js/coche-compartido.js"></script>
</head>
<body class="cc-panel" data-module="compartido" data-page="compartido-panel">
<main class="cc-panel__main" id="contenido">
<header class="cc-panel__cabecera"><span class="cc-marca">{{{{i:coche:lg}}}} Coche compartido</span><h1>Panel de la administración</h1></header>
{principal}
</main>
<script>
{bloque(texto, "SCRIPT")}
</script>
</body>
</html>
"""
(RAIZ / "coche-compartido" / "panel.html").write_text(iconos.expandir(html), encoding="utf-8", newline="\n")
print("Escrita tad-mockup/coche-compartido/panel.html")
