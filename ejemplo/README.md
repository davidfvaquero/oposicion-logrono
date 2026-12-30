# App de estudio — ejemplo

Plantilla de la app "Estudio de certificaciones" con un pack de ejemplo (Git básico, 12 preguntas).
La app es un solo `index.html`; el contenido de cada tema va en un "pack" JSON dentro de `packs/`.

## Probarla en local
El navegador no deja cargar los JSON abriendo el archivo con doble clic, así que levanta un servidor:

    cd ejemplo-app-estudio
    python3 -m http.server 8000

y abre http://localhost:8000. En local el progreso se guarda en el navegador (localStorage)
y los botones de Claude no aparecen: solo funcionan publicada como artefacto en Claude.

## Hacerla para otro tema
1. Copia `packs/ejemplo-git.json` con otro nombre y cambia `id`, `name`, `domains`, `questions`, etc.
2. Añádelo a `packs/index.json` (puede haber varios packs; el primero es el que se abre).
3. Otra opción: no tocar ficheros e importar el pack desde la pestaña Certificaciones.

## Formato del pack (cert-pack/1)
| Campo | Qué es |
|---|---|
| `id`, `name`, `short` | Identificador y nombres |
| `exam` | `questions`, `minutes`, `pass`, `target` (los simulacros duran minutes × nº preguntas / questions) |
| `domains` | `[{k, n, w}]`: código, nombre y peso en % (lo usa el examen a medida) |
| `sets` | Simulacros `[{n, label, note, reserved}]`; `reserved: true` los saca de la práctica por defecto |
| `questions` | `{id, s, d, t, q, o, a, e, src?, warn?}`: set, dominio, tema, enunciado, opciones, índices correctos (desde 0; varios = multirrespuesta), explicación |
| `guide` | Secciones `{id, title, d?, md}` en Markdown sencillo (negrita, listas, tablas, enlaces). `kind: "cues"` muestra la tabla de pistas |
| `cues` | Tarjetas `{d, cue, ans, trap}` |
| `plan` | `weeks[{id, title, start, end, tasks[{id, text}]}]`, `md` y `checkpoints[{date, label, set?}]` |
| `sources` | `{clave: {name, url?}}`, referenciadas desde `src` en cada pregunta |

## Publicarla como artefacto en Claude
Pide a Claude que publique la carpeta como artefacto y que declare las capacidades
`db` y `user` (guardar el progreso en tu cuenta) y `sample` (botones "Pregúntale a Claude", generar preguntas, verificar…).
