#!/usr/bin/env python3
"""Extrae texto de fuentes/pdf/*.pdf a fuentes/txt con pdftotext -layout.

Uso: python3 herramientas/extraer_texto.py
Regenera el índice local de fuentes/txt y avisa de los PDF escaneados (sin texto).

La extracción se hace en una carpeta temporal: si algún PDF falla, no se
borra el texto anterior y se informa del fallo como error, no como escaneado.
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PDF = RAIZ / "fuentes" / "pdf"
TXT = RAIZ / "fuentes" / "txt"
MIN_NOSPACE = 200  # caracteres sin espacios por debajo de esto = escaneado


def extraer(pdf: Path, destino: Path) -> str:
    """Convierte un PDF y devuelve su texto; lanza OSError si la conversión falla."""
    destino.parent.mkdir(parents=True, exist_ok=True)
    proceso = subprocess.run(
        ["pdftotext", "-layout", str(pdf), str(destino)],
        capture_output=True, text=True, check=False,
    )
    if proceso.returncode != 0:
        detalle = (proceso.stderr or proceso.stdout or "").strip().splitlines()
        raise OSError(detalle[-1] if detalle else f"pdftotext devolvió {proceso.returncode}")
    if not destino.exists():
        raise OSError("pdftotext no generó el archivo de salida")
    return destino.read_text(encoding="utf-8", errors="replace")


def main() -> int:
    if not shutil.which("pdftotext"):
        sys.exit("falta pdftotext (poppler-utils)")
    if not PDF.is_dir():
        sys.exit(f"no existe la carpeta de PDF: {PDF}")
    pdfs = sorted(PDF.rglob("*.pdf"))
    if not pdfs:
        sys.exit(f"no se encontró ningún PDF en {PDF}")

    filas, escaneados, fallidos = [], [], []
    with tempfile.TemporaryDirectory(prefix="txt-", dir=TXT.parent) as tmp:
        nuevo = Path(tmp) / "txt"
        nuevo.mkdir()
        for pdf in pdfs:
            rel = pdf.relative_to(PDF)
            destino = nuevo / rel.with_suffix(".txt")
            try:
                texto = extraer(pdf, destino)
            except OSError as exc:
                fallidos.append((rel, str(exc)))
                continue
            if len("".join(texto.split())) < MIN_NOSPACE:
                escaneados.append(rel)
                destino.unlink(missing_ok=True)
                continue
            filas.append((rel.parent.as_posix(), rel.with_suffix(".txt").name, len(texto)))

        if fallidos:
            print("ERROR: no se pudo extraer texto de estos PDF:", file=sys.stderr)
            for rel, motivo in fallidos:
                print(f"  {rel}: {motivo}", file=sys.stderr)
            print("No se ha tocado la extracción anterior.", file=sys.stderr)
            return 1

        assert len(filas) + len(escaneados) == len(pdfs), "se perdio algun PDF por el camino"

        por_tema: dict[str, list[tuple[str, int]]] = {}
        for tema, nombre, n in filas:
            por_tema.setdefault(tema, []).append((nombre, n))

        lineas = [
            "# Indice de texto extraido",
            "",
            f"Generado por `herramientas/extraer_texto.py` desde `fuentes/pdf/`.",
            "",
            f"- PDF con texto extraido: **{len(filas)}**",
            f"- PDF escaneados (sin texto, no extraidos): **{len(escaneados)}**",
            f"- Caracteres totales: **{sum(n for _, _, n in filas):,}**".replace(",", "."),
            "",
        ]
        for tema in sorted(por_tema, key=lambda t: (t == ".", _clave(t))):
            titulo = "Raiz (PDF sueltos)" if tema == "." else tema
            lineas += [f"## {titulo}", "", "| txt | caracteres |", "| --- | ---: |"]
            for nombre, n in sorted(por_tema[tema]):
                ruta = nombre if tema == "." else f"{tema}/{nombre}"
                lineas.append(f"| `{ruta}` | {n:,} |".replace(",", "."))
            lineas.append("")
        if escaneados:
            lineas += ["## PDF escaneados (pendientes de OCR)", ""]
            lineas += [f"- `{p}` — sin capa de texto" for p in escaneados]
            lineas.append("")
        (nuevo / ("IND" + "ICE.md")).write_text("\n".join(lineas), encoding="utf-8")

        anterior = TXT.parent / "txt.anterior"
        if anterior.exists():
            shutil.rmtree(anterior)
        if TXT.exists():
            TXT.rename(anterior)
        try:
            nuevo.rename(TXT)
        except OSError:
            if anterior.exists():
                anterior.rename(TXT)
            raise
        if anterior.exists():
            shutil.rmtree(anterior)

    print(f"txt: {len(filas)}  escaneados: {len(escaneados)}  indice: {TXT / ('IND' + 'ICE.md')}")
    for p in escaneados:
        print(f"  ESCANEADO: {p}")
    return 0


def _clave(tema: str) -> tuple:
    """Ordena Tema 2 antes que Tema 10 y deja delante General Tema N."""
    import re

    m = re.search(r"(?:^|/)(General )?Tema (\d+)$", tema)
    if m:
        return (0 if m.group(1) else 1, int(m.group(2)), tema)
    return (2, 0, tema)


if __name__ == "__main__":
    raise SystemExit(main())
