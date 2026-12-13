"""Copia en línea los iconos y el logo dentro de un HTML de la maqueta.

Uso:  python herramientas/iconos.py tad-mockup/control/mapa.html [otro.html …]

En el HTML se escriben marcadores y el script los reemplaza en el mismo archivo:
  {{i:mapa}}                 icono de assets/icons/mapa.svg (20 px, clase .c-icon)
  {{i:mapa:lg}}              el mismo a 24 px (.c-icon--lg)
  {{logo:full}}              logotipo horizontal (imagen); {{logo:full:oscuro}} en blanco, para fondos oscuros
  {{logo:compact:clase}}     icono del logo con una clase CSS
Después de correrlo no queda ningún marcador. Correrlo dos veces no cambia nada.
Los iconos se copian en línea (y no con <img>) para que tomen el color del texto
y para que la maqueta funcione también abriendo el archivo con doble clic.
"""
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent / "tad-mockup"


def icono(nombre, grande=False):
    ruta = RAIZ / "assets" / "icons" / f"{nombre}.svg"
    if not ruta.exists():
        raise SystemExit(f"No existe el icono «{nombre}» (assets/icons/{nombre}.svg).")
    svg = ruta.read_text(encoding="utf-8").strip()
    clase = "c-icon c-icon--lg" if grande else "c-icon"
    return svg.replace(' width="20" height="20"', f' class="{clase}" aria-hidden="true" focusable="false"')


PREFIJO = ""  # ruta relativa a la raíz de la maqueta desde el archivo que se procesa


def logo(tipo, clase=""):
    """Logo como imagen: compact = icono; full = logotipo horizontal (blanco con «oscuro» en la clase)."""
    if tipo == "compact":
        archivo = "logo-arraigia-icono.png"
    elif "oscuro" in clase:
        archivo = "logo-arraigia-horizontal-blanco.png"
    else:
        archivo = "logo-arraigia-horizontal.png"
    clase = " ".join(c for c in clase.split() if c != "oscuro")
    oculto = any(k in clase for k in ("bo-sidebar__logo", "pub-header__logo", "app-bar__logo"))
    attrs = f' class="{clase}"' if clase else ""
    return f'<img{attrs} src="{PREFIJO}assets/{archivo}" alt="{"" if oculto else "arraigIA"}">'


def expandir(texto):
    texto = re.sub(r"\{\{i:([a-z-]+)(:lg)?\}\}", lambda m: icono(m.group(1), bool(m.group(2))), texto)
    texto = re.sub(r"\{\{logo:(full|compact)(?::([^}]*))?\}\}", lambda m: logo(m.group(1), m.group(2) or ""), texto)
    return texto


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    global PREFIJO
    for arg in sys.argv[1:]:
        p = Path(arg)
        PREFIJO = "../" * (len(p.resolve().relative_to(RAIZ).parts) - 1)
        antes = p.read_text(encoding="utf-8")
        despues = expandir(antes)
        resto = re.findall(r"\{\{(?:i|logo):[^}]*\}\}", despues)
        if resto:
            raise SystemExit(f"{p}: quedan marcadores sin resolver: {resto}")
        if despues != antes:
            p.write_text(despues, encoding="utf-8", newline="\n")
            print(f"{p}: iconos copiados en línea")
        else:
            print(f"{p}: sin cambios")


if __name__ == "__main__":
    main()
