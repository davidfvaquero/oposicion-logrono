# Revisión estricta de `app/` (thermo-nuclear)

Fecha: 22-12-2026 · Revisor: opus · Alcance: `app/index.html` (HTML, CSS y JS, 793 líneas), `app/README.md`, y cómo la app usa `app/packs/index.json` y `app/packs/oposicion-fp2.json`. No se ha cambiado ningún fichero de la app.

## Qué se ha comprobado

- `python3 herramientas/probar_app.py --real` y `python3 herramientas/probar_app.py`: pasan en 390×844 y 1280×800. Navegación, progreso y simulacros funcionan, sin desbordes horizontales y sin peticiones a otros dominios.
- Prueba propia con Chromium (Playwright) sobre el foco del teclado y el diálogo (hallazgos 3 y 4).
- Lectura completa del código y recuento de datos del pack: 800 preguntas, todas con 4 opciones y una sola respuesta correcta, 10 simulacros de 75, 720 preguntas distintas dentro de simulacros, 80 fuera, 0 preguntas con `warn`, `plan` vacío.

## Lo que está bien

- El simulacro tiene 75 preguntas y dura 80 minutos. Puntúan las 70 primeras y las 5 últimas son de reserva. Un fallo o una pregunta en blanco valen 0 y no restan (`isCorrect`, línea 410; `finishSession`, líneas 413-418).
- El reloj usa la hora real (`startedAt`, línea 409). Si recargas la página, el tiempo sigue bien.
- La CSP es estricta (línea 7): no hay peticiones externas y todo se construye con `textContent`. No hay `innerHTML` con datos.
- No hay referencias a Claude ni a Anthropic.

## Hallazgos

### 1. 🟠 Todo el JS está en un único bloque denso y casi minificado
- **Dónde:** `app/index.html`, líneas 210-790 (también el CSS, líneas 9-202).
- **Problema:** hay 580 líneas de JS dentro de un IIFE en el HTML. 86 líneas pasan de 200 caracteres y la más larga tiene 582 (por ejemplo, las líneas 535, 544, 721 y 754). Cada línea mezcla varias sentencias y las variables son de una letra (`S`, `h`, `c`, `p`, `s`). No hay límites de módulo: estado, almacenamiento, puntuación y vistas comparten el mismo ámbito. Por eso no se puede probar ninguna función pura (puntuación, reparto, tiempo) sin abrir un navegador. Además, el script en línea obliga a mantener `script-src 'unsafe-inline'` en la CSP.
- **Arreglo:** sacar el CSS a `app/app.css` y el JS a `app/app.js`, sin build ni framework. Formatear una sentencia por línea. Separar al menos tres bloques con nombre: estado y `localStorage`, sesión y puntuación, y vistas. Después, cambiar la CSP a `script-src 'self'; style-src 'self' 'unsafe-inline'`.

### 2. 🟠 Los números 75/70/5 están repetidos a mano en vez de salir de la configuración
- **Dónde:** `app/index.html`, línea 351 (`a.t===70`), línea 383 (`ids.length===75?70:...`), línea 609 (`cnt===75`) y línea 754 (texto «Las 5 de reserva»).
- **Problema:** `exam()` (línea 297) ya lee `questions:75` del pack, pero la reserva solo existe como texto en `exam.note`. Si el pack cambia a 60+4, o un simulacro sale con 74 IDs, puntuación, «Preparación» (`readiness`), aviso y resultados se desincronizan sin ningún error. Además, `fullAttempts` (línea 351) mide distinto un simulacro (`t===70`) y un examen a medida (`t>=75`).
- **Arreglo:** añadir `"reserve": 5` a `exam` en el pack (desde `montar_pack.py`). Crear una sola función `scoredCount()` que devuelva `exam.questions - exam.reserve` y usarla en las cuatro líneas. El texto de la línea 754 debe usar `s.qids.length - s.scored`.

### 3. 🟠 Cada clic borra toda la página y el teclado pierde su sitio
- **Dónde:** `app/index.html`, `render()` en las líneas 460-468 (`v.innerHTML=""`), llamado desde `toggle` (línea 746), `go2` (línea 745), `check` (línea 748) y los buscadores (líneas 553 y 649).
- **Problema:** comprobado con Chromium. Si contestas una opción con Enter, el foco pasa a `BODY`. El siguiente Tab vuelve a «Salir» y la persona tiene que recorrer otra vez toda la pregunta. Un lector de pantalla no anuncia nada tras contestar. Los buscadores intentan arreglarlo con `document.querySelector("input[type=search]").focus()`. El de la guía conserva el cursor, pero el del banco no (línea 649): son dos parches distintos para el mismo problema.
- **Arreglo:** dar a cada control con foco un `data-key` estable, como `opt-<índice>`, `nav-next` o `search`. Al final de `render()`, devolver el foco al elemento con la misma clave. Usar un solo helper para todo y quitar los dos parches de los buscadores.

### 4. 🟠 La hoja de respuestas y las correcciones dependen solo del color
- **Dónde:** `app/index.html`, línea 740 (hoja de respuestas), línea 670 (banco), línea 764 (revisión) y líneas 432-442 (`dialog`).
- **Problema:** comprobado con Chromium. El botón de la pregunta actual no tiene `aria-current`. El `aria-label` siempre dice «Pregunta N» y no indica si está respondida, marcada, acertada o fallada. Eso solo se ve por el color o por un punto `::after`. En el banco y en la revisión, la opción correcta solo se reconoce por el verde. El diálogo tampoco atrapa el foco: tras 4 Tab, el foco ya está fuera del diálogo. Al cerrarlo, el foco no vuelve al botón que lo abrió.
- **Arreglo:** en la hoja, usar `aria-current="true"` y un `aria-label` como «Pregunta 5, respondida, marcada». En las opciones correctas, añadir texto visible o un texto para lector, como «(correcta)». En el diálogo, usar el `<dialog>` nativo con `showModal()`: atrapa el foco, cierra con Escape y devuelve el foco sin código propio. Así se pueden borrar `dialog-back` y el manejo manual de Escape (línea 779).

### 5. 🟠 La misma lógica está copiada en varios sitios
- **Dónde:** `app/index.html`
  - Color según nota (`p>=target?"good":p>=pass?"warn":"bad"`): líneas 475, 516, 535, 749, 754 y 755.
  - Marcar o quitar marca: líneas 679, 734 y 767, con tres implementaciones distintas (`filter`/`push` y `splice`).
  - Bloque «Ojo con la fuente»: líneas 672, 733 y 766.
  - Lista de opciones con letras y clases `right`/`wrong`: líneas 670, 728-729 y 764.
  - Selector «Todos los dominios + dominios»: líneas 596, 651, 685 y 577.
  - 71 estilos en línea (`style:"margin:0"` aparece 20 veces). La línea 197 llega a usar `.ledger .num[style]{width:auto !important}` para pisar un estilo en línea de la línea 477.
- **Problema:** si cambia una regla, como el umbral o el aspecto de una marca, hay que tocar 3-6 sitios. Si se olvida uno, el comportamiento queda distinto según la pantalla.
- **Arreglo:** crear helpers únicos: `grade(p)`, `toggleMark(id)`, `warnBox(q)`, `optionList(q, order, mine, show)` y `domainOptions(allLabel)`. Pasar los estilos repetidos a clases CSS, como `.m0`, o a reglas de `.stack > p`.

### 6. 🟡 Una sesión a medias se valida en dos sitios y no se comprueba contra la versión del pack
- **Dónde:** `app/index.html`, líneas 332-333 (arranque) y líneas 485-489 (Inicio).
- **Problema:** las dos validaciones no son iguales: la de Inicio no comprueba `qids.length`. Además, Inicio vuelve a leer `localStorage` en cada render, así que hay dos fuentes de verdad para la sesión pausada. La sesión guarda índices de opciones (`ans` y `order`), pero no guarda qué pack usó. Si se vuelve a montar el pack con las opciones en otro orden, las respuestas guardadas apuntan a otras opciones y la nota sale mal sin avisar.
- **Arreglo:** usar una sola función `loadSavedSession()` en ambos sitios. Guardar `pack.version` o un hash del pack en la sesión y descartarla si no coincide.

### 7. 🟡 Un progreso dañado aparece como «No se pudo cargar el material» y no se puede salir de ahí
- **Dónde:** `app/index.html`, líneas 225-226 (`lsGet` y `lsSet`), líneas 327-329 y líneas 335-338.
- **Problema:** si `oposicion-fp2:progreso` tiene otra forma (por ejemplo, `review` no es un array tras un cambio futuro), la línea 328 falla. El `catch` general muestra entonces un error de material, que no es la causa real, y Ajustes queda inaccesible para borrar el progreso. El progreso no tiene número de versión de esquema. `lsSet` no informa si el guardado falla (cuota llena o modo privado), así que la persona cree que su progreso está guardado.
- **Arreglo:** guardar `v:1` en el progreso. Validar o normalizar los campos y quedarse con `blankProgress()` y un aviso si están mal. Separar el `try` de carga del pack del `try` de lectura del progreso. Mostrar un aviso único si `lsSet` falla.

### 8. 🟡 Quedan restos de una app de certificaciones
- **Dónde:** `app/index.html`
  - Línea 319: formato `"cert-pack/1"`.
  - Textos con «dominio»: líneas 359, 403, 479, 507, 568, 596, 605, 651, 685, 693 y 757.
  - Soporte de varias respuestas correctas (`.multi`, «Elige N», `sameSet`): líneas 136, 234, 410, 716, 725, 746 y 763.
  - Letras A-H y teclas 1-8: líneas 233 y 782.
  - El pack tiene un campo `vendor`.
- **Problema:** «Dominio» y «Peso» son vocabulario de exámenes de certificación. En la oposición se usan «Parte general» y «Parte específica» (bloques). El pack nunca tiene más de una respuesta correcta ni más de 4 opciones, así que esa maquinaria nunca se usa (YAGNI) y nadie la prueba con datos reales. No es un fallo visible grave, pero el encargo pedía señalar referencias a certificaciones.
- **Arreglo:** en la interfaz, cambiar «Dominio» por «Parte» o «Bloque». Renombrar el formato a `oposicion-pack/1`, en el montador y en la app a la vez. Quitar el modo de varias respuestas o dejarlo documentado como no usado. Limitar letras y teclas a 4 (A-D, 1-4).

### 9. 🟡 Hay código y opciones sin uso
- **Dónde:** `app/index.html`
  - Líneas 20 y 26-30: tema `data-theme="dark"`/`"light"`. Ningún código pone `data-theme`, así que solo funciona `prefers-color-scheme`.
  - Clases CSS `.card.current` (línea 93) y `.hidden` (línea 177): no se usan.
  - Filtro del banco «Con aviso» (líneas 642 y 653): hay 0 preguntas con `warn`, así que siempre sale vacío.
  - Simulacros `reserved` (líneas 303 y 588): no hay ninguno.
  - Plan (líneas 481-482, 501-506 y 525-541): `pack.plan` es `null`, así que nunca se ejecuta con datos reales (está pendiente en t_54935365).
- **Arreglo:** borrar el bloque `data-theme`, las dos clases y el filtro «Con aviso», o dejar el filtro oculto si no hay avisos. Revisar el código del plan cuando llegue el plan real.

### 10. 🟡 Practicar gasta las preguntas de los simulacros
- **Dónde:** `app/index.html`, línea 303 (`practiceSetsDefault`) y líneas 304-306 (`poolFromSets`).
- **Problema:** ningún simulacro está marcado como reservado, así que «Practicar» usa por defecto las 800 preguntas. 720 de ellas están en algún simulacro. Si practicas antes, los simulacros ya no sirven para medir de verdad.
- **Arreglo:** marcar `reserved: true` en 2-3 simulacros desde el montador. Si no, que la práctica use por defecto solo las 80 preguntas sueltas y se puedan añadir simulacros a mano.

### 11. 🟡 Puedes copiar el progreso, pero no restaurarlo
- **Dónde:** `app/index.html`, líneas 709-710.
- **Problema:** «Copiar mi progreso» da un JSON, pero ningún botón lo vuelve a cargar. Como «Borrar mi progreso» no se puede deshacer, la copia no sirve de nada.
- **Arreglo:** añadir «Pegar progreso» con un `textarea` que valide el JSON con la misma normalización del hallazgo 7. Si no, quitar el botón de copiar.

### 12. 🟡 El porcentaje se redondea de dos formas distintas
- **Dónde:** `app/index.html`, línea 417 (`Math.floor`) y línea 228 (`pct` con `Math.round`).
- **Problema:** el simulacro redondea hacia abajo, y la práctica y los dominios redondean al más cercano. Por ejemplo, 34,6 % sale 34 % en un sitio y 35 % en otro.
- **Arreglo:** usar `pct()` en todos los sitios, o `floor` en todos. Elegir uno y documentarlo.

### 13. 🟡 El título visible no lleva tildes
- **Dónde:** `app/index.html`, línea 6, mostrado como `<h1>` en la línea 454. También está en `herramientas/probar_app.py`, línea 21.
- **Problema:** se ve «Oposicion Tecnico Especialista FP II · Logrono». El pack ya trae `name` bien escrito: «Oposición Técnico Especialista FP II · Logroño».
- **Arreglo:** corregir el `<title>` y la constante de la prueba en el mismo commit.

### 14. 🟡 Efectos y estado sin declarar
- **Dónde:** `app/index.html`
  - Línea 743: `renderSession` arranca el reloj (`setTimeout(startTimer,0)`) en cada render.
  - `S.sets`, `S.inSets`, `S.result` y `S.ui.cueD` no aparecen en la declaración de `S` (líneas 293-294). Se crean sobre la marcha en las líneas 320-326, 378 y 576.
  - `sets()`, `activePlan()` y `allCues()` (líneas 300, 482 y 549) solo devuelven un campo, sin aportar nada.
- **Problema:** la forma del estado no se ve en un solo sitio. Además, pintar la pantalla tiene un efecto escondido (arranca el reloj).
- **Arreglo:** declarar todos los campos en `S`. Arrancar el reloj en `beginSession` y al continuar una sesión, no dentro del render. Usar `S.sets` y `S.pack.cues` directamente.

### 15. 🟡 Detalles de accesibilidad menores
- **Dónde:** `app/index.html`, líneas 542, 553, 649, 675 y 583 (campos con solo `placeholder`), línea 694 (tarjeta) y líneas 428 y 719 (reloj).
- **Problema:**
  - Varios campos solo tienen `placeholder` y no tienen etiqueta: «Nueva tarea», los dos buscadores, la nota de la pregunta y el cuerpo de la sección.
  - La tarjeta es un `<button>` con `<div>` dentro, y eso no es HTML válido.
  - Cuando quedan 10 minutos, el reloj solo se pone rojo y no lo anuncia.
- **Arreglo:** añadir `aria-label` a esos campos. Cambiar los `div` de la tarjeta por `span` con `display:block`. Anunciar «Quedan 10 minutos» una sola vez en una región `aria-live="polite"`.

### 16. 🟡 Las preguntas en blanco y las de reserva van a «Fallos pendientes»
- **Dónde:** `app/index.html`, línea 415 (`recordAnswer(id,ok)` para todas las preguntas, contestadas o no).
- **Problema:** si entregas un simulacro con 40 preguntas en blanco, esas 40 pasan a repaso como fallos. Lo mismo ocurre con las de reserva que no puntúan. La lista de repaso se llena de preguntas que nunca intentaste.
- **Arreglo:** guardar en la estadística solo las preguntas contestadas. Si se quiere repasar las preguntas en blanco, ponerlas en una lista aparte.

## Resumen

0 🔴 · 5 🟠 · 11 🟡. Lo que la app debe hacer funciona: 75 preguntas, 80 minutos, sin penalización, progreso guardado, diseño responsive y sin peticiones externas. No se aprueba por mantenibilidad (hallazgos 1, 2 y 5) y accesibilidad (hallazgos 3 y 4).

VEREDICTO: NO APROBADO

## Actualización (22-12-2026)

El plan de estudio ya no es `null`: el montador escribe `plan` en el pack con
20 semanas, dos temas por semana, repaso y simulacro cada cuatro semanas y
cinco puntos de control. La app calcula las fechas con la fecha de examen
editable y, si no hay fecha, muestra las semanas sin días. La prueba
`probar_app.py --real` recorre la vista Plan con y sin fecha. El resto de
hallazgos de este documento siguen abiertos.
