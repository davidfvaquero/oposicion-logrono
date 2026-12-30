# Re-revisión final: ¿cierran los arreglos los hallazgos?

- **Fecha:** 22-12-2026. **Revisor:** perfil opus. Solo lectura: no se ha cambiado nada salvo este informe.
- **Qué se compara:** los hallazgos 🔴 y 🟠 de `docs/REVIEW-app.md`, `REVIEW-herramientas.md`, `REVIEW-datos.md` y `REVIEW-docs.md`, frente al estado en `f93b9a9` (arreglos `65d012d`, `bf8d077`, `6ceaede`, `a55bf5f` y bloques nuevos en `f93b9a9`).

## Resumen para David

La app, las herramientas y casi toda la documentación están arregladas y funcionan. Los bloques 15 a 20 ya tratan su tema oficial, y en la muestra revisada las respuestas están bien. **Sigue habiendo dos problemas graves en las preguntas:**

1. El **Específico 30 sigue tratando de contabilidad** (cuentas 600, 628, 472…), no de contadores de energía. Además, `docs/PENDIENTES.md` dice que la cobertura del temario está «resuelta», y eso no es verdad.
2. **La respuesta correcta sigue siendo la opción más larga en el 61 % de las preguntas** (487 de 800). Antes era el 81 %, pero elegir siempre la más larga todavía aprueba un simulacro sin estudiar.

También siguen abiertos: los distractores de broma, la cobertura parcial de los bloques 2, 10, 11 y 13, los nombres y formatos mezclados de los borradores y algunos nombres de ficheros privados en los informes.

## Comprobaciones hechas

| Comprobación | Resultado |
| --- | --- |
| `python3 herramientas/validar_pack.py` | 0 errores, 50 avisos (salida 0) |
| `python3 -m unittest herramientas.test_packs` | 20 tests OK |
| `python3 herramientas/probar_app.py` y `--real` | OK en 390×844 y 1280×800 |
| Prueba propia en Chromium (foco, diálogo, banco) | OK; detalle en los hallazgos de la app |
| `git ls-files` y todo el historial | 0 PDF, 0 imágenes y 0 rutas `fuentes/` |
| Autor de los commits `65d012d..f93b9a9` | Todos `davidfvaquero`, sin `Co-authored-by` |
| Recuento propio sobre el pack | Correcta = opción más larga en 487/800 (60,9 %). 106 preguntas con dos o más distractores falsos que empiezan por «Solo», «Nunca» o «Nada». 1 enunciado repetido (`e15-q09` = `e16-q20`) |
| Muestra de los bloques nuevos 15-20 | Unas 30 claves contrastadas con el RITE IT.3 (tablas 3.1 y 3.2), el RD 487/2022 (anexo III y tabla 3 del anexo V), el CTE HS-4 y el HE-4. Ninguna clave falsa |

## Estado de cada hallazgo

### Herramientas (`REVIEW-herramientas.md`)

| # | Hallazgo | Estado | Prueba |
| --- | --- | --- | --- |
| 1 🟠 | El validador acepta `NaN` | **Cerrado** | `cargar_json` rechaza `NaN` e `Infinity`, `es_numero` usa `math.isfinite`, y `exam` exige enteros. Hay tests `test_exam_questions_nan`, `test_json_con_nan_no_se_lee` y `test_exam_peso_infinito` |
| 2 🟠 | Un pack sin simulacros pasa | **Cerrado** | Da error con `sets: []`, sin `questionIds`, con un número de ids distinto de `exam.questions`, con ids repetidos y con ids desconocidos. Todos tienen test |
| 3 🟠 | `extraer_texto.py` da por bueno un PDF fallido y borra la extracción anterior | **Cerrado** | Comprueba el código de salida de `pdftotext`, trabaja en una carpeta temporal y solo cambia la carpeta al final. Si algo falla, no toca la extracción anterior |
| 4 🟠 | Los tests no cubren las reglas | **Cerrado** | Hay 20 tests: tabla de mutaciones, pack sintético completo y escritura atómica del montador |

### App (`REVIEW-app.md`)

| # | Hallazgo | Estado | Prueba |
| --- | --- | --- | --- |
| 1 🟠 | JS denso dentro del HTML | **Cerrado** | `app/app.css` y `app/app.js` están separados, con 12 secciones con nombre. La CSP es `script-src 'self'`. Solo 8 líneas pasan de 160 caracteres |
| 2 🟠 | 75/70/5 escritos a mano | **Cerrado** | El pack trae `exam.reserve: 5`. `scoredCount()` se usa en la puntuación, en `fullAttempts`, al crear el simulacro y en el aviso de reserva. Solo queda el valor por defecto de `exam()` |
| 3 🟠 | El foco se pierde en cada clic | **Cerrado** | Hay `data-key` en todos los controles. En Chromium, tras pulsar Enter en una opción, el foco sigue en esa opción (`opt-N`) y Tab pasa a la siguiente. El buscador del banco conserva el foco y lo escrito |
| 4 🟠 | Estado solo por color y diálogo sin trampa de foco | **Cerrado** | La hoja de respuestas tiene `aria-current="true"` y etiquetas como «Pregunta 1, respondida, actual». El banco muestra «(correcta)». El `<dialog>` nativo es modal (`:modal`), Tab no sale a la página y Escape devuelve el foco a «Salir» |
| 5 🟠 | Lógica copiada en varios sitios | **Cerrado, con un resto menor** | Existen `grade`, `toggleMark`, `warnBox`, `optionList` y `domainOptions`. Queda una copia de la lógica «(correcta)/(tu respuesta)» en la vista de sesión (`app.js` 1590-1610), porque allí las opciones son botones. Es 🟡 |

Nota 🟡: `app/app.js` tiene 1860 líneas en un solo fichero. El arreglo pedido lo permitía (un fichero con secciones), pero es el siguiente candidato a partir si la app crece.

### Documentación (`REVIEW-docs.md`)

| # | Hallazgo | Estado | Prueba |
| --- | --- | --- | --- |
| 1 🔴 | Rutas y nombres de fuentes privadas | **Parcial: baja a 🟠** | Ya no hay rutas absolutas, nombres de PDF ni rutas `fuentes/`. Pero aún se ven nombres de ficheros de la copia privada en varios informes de `docs/verificacion` (muestras y temas 12, 31 y 38). El detalle exacto queda en la nota local privada, fuera de Git |
| 2 🟠 | Copias largas de las bases y del anexo | **Cerrado en HEAD** | `bases-bor-2026-12-14.txt` (33 líneas) y `temario-anexo.txt` (71 líneas) son resúmenes propios con el código de verificación. Ojo: el texto completo sigue en commits antiguos. Si algún día se publica el repositorio, habrá que publicar uno sin ese historial |
| 3 🟠 | `.gitignore` no bloquea PDF ni capturas | **Cerrado** | Ignora `*.pdf`, `*.png`, `*.jpg`, `*.jpeg`, `*.webp`, `*.tif`, `*.tiff`, `capturas/` y `docs/capturas/` |
| 4 🟠 | Informes sin rastro comprobable | **Parcial** | Los 40 informes llevan la misma frase: «todas las del bloque (`xNN-q01` a `q20`)» y un criterio. Pero `docs/verificacion/tema-38.md` afirma que las claves del Específico 30 se revisaron contra la guía del IDAE. Esa guía no contiene ninguna de las cuentas 600, 628, 472 ni 2819, ni cita el PGC. El rastro, por tanto, no es fiable |

### Datos (`REVIEW-datos.md`)

| # | Hallazgo | Estado | Prueba |
| --- | --- | --- | --- |
| 1 🔴 | Específicos 15-20 repiten los temas 23-28 | **Cerrado** | `tema-23…28.json` tratan ahora HS-4/HS-5, calefacción y ACS, RITE IT.3, solar térmica, RD 487/2022 y aire climatizado. La muestra no tiene claves falsas. Quedan detalles 🟡: el dato «ACS a 60 ºC, retorno a 50 ºC» sale tres veces (`e15-q09`, `e16-q20` y `e19-q13`, y las dos primeras son el mismo enunciado). `e20-q08` («21 ºC y 25 ºC para dimensionar») no tiene una cita clara del RITE. `e16-q15` (IT 1.2.4.2.9) no se ha podido cotejar porque no hay texto local completo del RITE |
| 2 🔴 | Específico 30 trata de contabilidad | **Abierto** | `e30-q01…q20` siguen preguntando por cuentas del PGC (600, 601, 602, 610-612, 621, 628, 472, 400, 572, 681/2819). La guía del IDAE (263 menciones de «contador») sigue sin usarse. Además, `docs/PENDIENTES.md` §1 dice «Cobertura del temario: resuelta… los siete bloques», pero su tabla solo tiene seis |
| 3 🔴 | Correcta = opción más larga en el 80,6 % | **Abierto (ha mejorado)** | Ahora es el 60,9 % (487/800). Los bloques nuevos están bien, pero 32 de los 40 bloques superan el umbral del 35 %. Esp. 25 llega a 20/20 y Esp. 6, 10, 11, 24 y 28 a 19/20. El validador ya lo avisa, pero aviso no es arreglo |
| 4 🟠 | Distractores absurdos | **Abierto (ha mejorado)** | Hay 106 preguntas con dos o más distractores falsos que empiezan por «Solo», «Nunca» o «Nada» (antes 224). Siguen los ejemplos citados: `e31-q13` («Solo el carné de conducir»), `e32-q07` («Solo juegos») y `e31-q03`. `g08-q16` aún trae la respuesta en el enunciado. `e14-q16` ya está bien construida y su clave coincide con el art. 22.2 del RD 3/2023, pero sus distractores son flojos («…S y X y Z», «Solo A, B y C») |
| 5 🟠 | Cobertura parcial de los bloques 2, 10, 11 y 13 | **Abierto** | `tema-10`, `18` y `19` solo tienen cambios de una o dos líneas, y `tema-21` ninguno. `e11-q11` sigue preguntando por el histórico de alarmas del SAI de JEMA |
| 6 🟠 | Cinco preguntas mal hechas o ambiguas | **Cerrado** | `e14-q16`, `g06-q08` (ahora «Servicio activo»), `e26-q04` (incluye viviendas y establecimientos de hasta 100 m²), `e01-q01` (fin = funcionamiento, seguridad y eficiencia) y `g02-q17` (el Gobierno presenta los proyectos de ley) están corregidas |
| 7 🟠 | Dos numeraciones y cuatro formatos de borrador | **Abierto** | Los ficheros siguen llamándose `tema-NN.json`, con tres formatos de cabecera: 22 sin cabecera, 8 con `format`/`version` y 11 con `domains`, `sets` y `exam` sin uso. El propio `PENDIENTES.md` lo da como pendiente |

## Lo que se aprueba

- Herramientas: los 4 hallazgos 🟠 están cerrados.
- App: los 5 hallazgos 🟠 están cerrados. Funciona en móvil y escritorio, sin errores de consola y sin peticiones externas.
- Privacidad en Git: no hay PDF, imágenes ni ficheros de `fuentes/` en el índice ni en el historial.
- Simulacros: las 70 evaluables tienen 18 de parte general y 52 de específica, y la reserva tiene 1 + 4.
- Bloques 15-20: tratan su tema oficial y la muestra no tiene claves falsas.

## Qué falta para aprobar

1. Rehacer el Específico 30 (`tema-38.json`: preguntas, guía y tarjetas) con la guía del IDAE: contadores, equipos de medida, REAC, REA, KE y registro de consumo. Quitar el PGC. Corregir `PENDIENTES.md` §1 y `verificacion/tema-38.md`.
2. Igualar la longitud de las opciones hasta que ningún bloque supere el 35 % del aviso del validador.
3. Cambiar los distractores «Solo…/Nunca/Nada» que sobran y el enunciado de `g08-q16`.
4. Repartir las preguntas de los bloques 2, 10, 11 y 13 entre los epígrafes del anexo.
5. Renombrar los borradores (`gen-01…08`, `esp-01…32`) con un solo formato.
6. Quitar de `docs/verificacion/` los nombres de ficheros de la copia privada. Dejar solo referencias públicas, como el BOE o el título de la publicación.

VEREDICTO: NO APROBADO
