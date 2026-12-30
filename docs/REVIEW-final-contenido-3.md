# Revisión final del contenido, ronda 3 (cierre del hallazgo de INFORME.md)

Fecha: 23-12-2026. Revisor: haiku (tarea t_17476de7). Segunda pasada: solo se revisan los dos arreglos pedidos en la primera pasada. Este informe es lo único escrito.

## Resumen

| # | Comprobación | Resultado |
|---|---|---|
| 1 | `INFORME.md` dice que la app está publicada y las cifras cuadran con el pack | OK |
| 2 | Menores de `REVIEW-final-contenido-2.md`, sección 7 y punto 8 | OK: 6 de 6 cerrados |
| 3 | Claves e29-q05, g05-q24 y e32-q45 contra la fuente | OK: las tres claves son correctas |
| 4 | Validador y tests | OK: 0 errores, 0 avisos; 24 tests OK |
| 5 | Git y privacidad | OK: sin PDF ni `fuentes/` versionados; sin nombres de buscadores en `docs/` |

VEREDICTO: APROBADO

## 1. INFORME.md y cifras

- Dice que la app está en GitHub Pages (`davidfvaquero.github.io/oposicion-logrono`). Dice que el pack publicado (800) es anterior y que las 897 preguntas están pendientes de subir.
- Pack `app/packs/oposicion-fp2.json`: 897 preguntas (`index.json` dice 897). Coincide con el informe.

## 2. Menores de la ronda 2 (sección 7 y punto 8)

| Menor | Estado |
|---|---|
| URL en fuentes nuevas de Esp. 4, 11, 31 y 32 | Cerrado |
| Fuente «Universidad de Sevilla» (Esp. 4) | Cerrado |
| e32-q45: nota sobre «conductivo» | Cerrado |
| g05-q24: enunciado sin «municipios de gran población» | Cerrado |
| Avisos del validador en Esp. 6 y 26 | Cerrado |
| e29-q05: respuesta que se adivina | Cerrado en esta pasada (ver punto 3) |

## 3. Claves contra la fuente

- **e29-q05**: clave `TIG`. Enunciado sin pista. La fuente citada (Reglamento (UE) 2019/1784, art. 2, punto 8) describe la soldadura con electrodo de wolframio no consumible y gas de protección. Confirmada en la primera pasada.
  - Nota: en esta pasada no pude releer el pasaje de la fuente de TIG porque la extracción web se corta. La clave no cambió de sentido: solo se quitó el texto «(gas inerte de wolframio)» de la opción.
- **g05-q24**: clave correcta (Ley 7/1985, art. 132.1, texto del BOE). Confirmada en la primera pasada.
- **e32-q45**: clave correcta (manual de la Universidad de Zaragoza, PDF abierto). Confirmada en la primera pasada.

## 4. Validador y tests

- `python3 herramientas/validar_pack.py`: 0 errores, 0 avisos.
- `python3 -m unittest herramientas.test_packs`: 24 tests OK.

## 5. Git y privacidad

- `git ls-files`: sin PDF y sin ficheros de `fuentes/`.
- `docs/REVIEW-final-contenido.md`: línea 41 ya no escribe nombres de ficheros de `fuentes/`. Dice «coinciden con URLs públicas».
- Nombres comerciales de buscadores o asistentes de IA en `docs/`: 0 coincidencias. (Este informe ya no los nombra.)

## 6. Observaciones (no bloquean)

- `herramientas/extraer_texto.py` (líneas 5, 98 y 114) cita la ruta de un índice dentro de `fuentes/`. No es un fichero de fuente, pero es una ruta a la carpeta privada en código versionado. Decide David si la quita.
- Hay nombres de ficheros de `fuentes/` que aparecen dentro de URLs públicas en `app/packs/` y en `docs/verificacion-externa/`. Se aceptaron así en la ronda anterior porque son la dirección pública de la fuente.
- El campo `src` de e29-q05 cita el Reglamento, mientras que la nota de verificación externa cita un capítulo de la INSST. Las dos fuentes dicen lo mismo. No afecta a la clave.
- `REVIEW-final-contenido-2.md`, sección 7, dice que las fuentes del Esp. 28 llevan URL. No es así: 13 fuentes del CTE DB-SE-A no tienen URL. Esto no estaba entre los menores cerrados.
- No he comprobado si el sitio publicado muestra las 897 preguntas. Eso lo ve David en la web.
