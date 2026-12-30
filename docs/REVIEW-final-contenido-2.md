# Revisión final del contenido, ronda 2

Fecha: 23-12-2026. Revisor: perfil `opus` (tarea t_1368e4e0). No he escrito
nada del contenido revisado y no he modificado ningún fichero salvo este
informe.

Alcance: comprobar que se cierran los hallazgos de
`docs/REVIEW-final-contenido.md` (commits `9e65f54` a `310e940`) y repetir las
comprobaciones de privacidad, volumen, validador, tests y app. El árbol de
trabajo estaba limpio al empezar.

Gravedad: 🔴 crítico · 🟠 importante · 🟡 menor.

## Resumen

| # | Comprobación | Resultado | Gravedad |
|---|---|---|---|
| 1 | 🟠 anterior: cobertura de los Esp. 32, 28, 11, 4 y 31 | Cerrado. Cada tema tiene 15 preguntas nuevas del epígrafe del temario, con fuente técnica marcada como no normativa y su informe de cobertura. | OK |
| 2 | 🟠 anterior: `RESUMEN.md` y documentos desfasados | `RESUMEN.md` existe y cuadra con el pack. `PENDIENTES.md` y `verificacion/especifico-2.md` están al día. **`INFORME.md` dice que la app no está publicada en ninguna web, y sí lo está.** | 🟠 |
| 3 | 🟡 anteriores: buscadores en `REVIEW-datos.md`, 11 `src` sin apartado, Esp. 9 y claves > 35 % | Cerrados los cuatro. | OK |
| 4 | Muestra de 15 preguntas nuevas contra su fuente | 15 de 15 correctas: 0 claves erróneas, 0 ambiguas y 0 citas erróneas. | OK |
| 5 | Privacidad | Sin nombres de ficheros ni carpetas de `fuentes/`, sin buscadores y sin citas largas. Un informe dice que leyó una fuente en la «copia local» y no da URL. | 🟡 |
| 6 | Volumen | 897 preguntas, 40 temas y todos con 20 o más. 10 simulacros válidos. | OK |
| 7 | Validador, tests y app | Validador: 0 errores y 2 avisos. 24 tests OK. `probar_app.py` y `--real` OK en 390×844 y 1280×800. El pack versionado es idéntico al montado. | OK |
| 8 | Restos menores | Faltan URL en las fuentes nuevas de 4 temas. Hay informes por tema con PENDIENTE ya resuelto. Quedan e29-q05, g05-q24, e32-q45 y los avisos de los Esp. 6 y 26. | 🟡 |

Totales: 0 🔴 · 1 🟠 · 5 🟡.

VEREDICTO: NO APROBADO

El contenido del banco está bien. Lo único que impide aprobar es una frase de
`docs/INFORME.md` sobre el estado de publicación, que dice lo contrario de la
realidad (ver §2). Se arregla en una línea.

## 1. Cobertura del temario: cerrado

Contrastado con `docs/temario-anexo.txt`. Leí los 75 enunciados nuevos:

| Tema | Epígrafe del temario | Qué preguntan ahora las 15 nuevas |
|---|---|---|
| Esp. 32 | GMAO, ofimática, CAD y presupuestos | GMAO (ESM, árboles, contadores, tipos de mantenimiento), hoja de cálculo (referencias absolutas, validación, tablas dinámicas), CAD (plantilla, verdadera magnitud, límites) y presupuesto (PEM, contrato) |
| Esp. 28 | Herramientas, materiales, tratamientos y herrajes | Llaves, sierras, martillos, machos de roscar, pie de rey, latón, acero y fundición, anodizado, normalizado, revenido, nitruración, bombín y escudo |
| Esp. 11 | Baterías y SAI | Plomo-ácido (celdas, densidad, local de carga, hidrógeno), VRLA/AGM, SAI off-line, interactivo y VFI, bypass, paralelo y Smart ECO |
| Esp. 4 | Tipos, equipos, montaje y mantenimiento de fotovoltaica | Regulador, inclinación, CEM, TONC, células, diodos de bypass, inversor (MPPT, rendimiento, IP), tierra, riesgos en cubierta, mantenimiento y PR |
| Esp. 31 | Autómatas programables | Ciclo, watchdog, optoacopladores, salidas, entradas analógicas, memoria, IEC 61131-3, GRAFCET, forzado, mantenimiento, consignación y PL |

Todas las fuentes nuevas llevan «Fuente técnica (no normativa)» o «Fuente del
fabricante» en su nombre. El hueco que marcaba la revisión anterior ya no
existe.

## 2. Coherencia de documentos: 🟠 por `INFORME.md`

Qué está bien:

- `docs/verificacion-externa/RESUMEN.md` existe. Da 822 preguntas revisadas más 75 nuevas, que suman 897. Da el reparto por tema, igual que el pack (lo comparé tema a tema). Usa cinco estados homogéneos: 463 + 117 + 69 + 173 = 822. Incluye la tabla de las 75 nuevas, que cuadra con los cinco informes de cobertura, las segundas pasadas, los desacuerdos y la tasa de error.
- `PENDIENTES.md`: 897 preguntas, 230 tarjetas, 2 avisos reales y los cinco temas repuestos. Coincide con el pack.
- `verificacion/especifico-2.md`: la secadora ya figura como circuito C10, con 897 preguntas y 2 avisos.
- `INFORME.md`: las cifras (897, 230, 2 avisos) son correctas.

🟠 **`INFORME.md` da mal el estado de publicación.** Dice: «La app no está
publicada en ninguna web: en GitHub el repositorio sigue en la versión inicial y
esta tanda de trabajo no se ha subido». Lo comprobé:

- La rama `main` de GitHub sigue en el commit inicial. Esa parte es cierta.
- Pero la rama `gh-pages` existe, y `https://davidfvaquero.github.io/oposicion-logrono/` responde con HTTP 200. Sirve la app con el título «Oposición Técnico Especialista FP II · Logroño».
- Su `packs/index.json` anuncia **800 preguntas**. Su `oposicion-fp2.json` lleva fecha `Last-Modified` del 22-12-2026 a las 08:52 GMT, la hora del commit `83a11e7`, que fue la última publicación.

Así que hay una versión antigua publicada y abierta a cualquiera. No tiene las
correcciones de la verificación externa ni las 97 preguntas añadidas después.
Esto era justo lo que pedía el punto 3 del informe anterior («estado de
publicación»), y sigue mal. Importa porque es el dato con el que se decide si
hay que republicar ya.

Arreglo: decir en `INFORME.md` que la app sí está publicada en GitHub Pages,
con la versión de 800 preguntas del 22-12-2026, y que falta republicar.

🟡 Siguen desfasados los informes por tema de la primera pasada:

- `esp-17.md` tiene 6 líneas con PENDIENTE, `esp-25.md` 17 y `esp-29.md` 2.
- Siguen sin fila las preguntas que se añadieron más tarde.

`RESUMEN.md` deja claro que no queda ninguna pendiente. Pero no avisa de que
esas filas están superadas. Basta con una línea en `RESUMEN.md`, o en la cabecera
de cada uno de esos informes.

## 3. Hallazgos menores anteriores: cerrados

| Hallazgo | Comprobación | Estado |
|---|---|---|
| Buscadores en `REVIEW-datos.md` | Busqué nombres de buscadores y asistentes con IA en todo lo versionado. Solo aparece el dominio de una tipografía web en `ejemplo/index.html`, que no es un buscador. | Cerrado |
| 11 `src` sin artículo o apartado, más g05-q24 | Los 12 llevan ahora apartado o artículo (p. ej. «apartado 4.2.3», «art. 132.1»). | Cerrado |
| Esp. 9 con la correcta más larga en el 50 % | Ahora 6 de 20 (30 %). En el diff de `310e940` solo cambian distractores de e09-q07, q10, q14 y q19. La clave sigue igual y los distractores siguen siendo falsos. | Cerrado |
| Temas con una posición de clave por encima del 35 % | Ningún tema la supera. Gen. 2, Esp. 6, 13, 15 y 16 quedan en 5/5/5/5. En los ficheros reordenados, el texto de la correcta y el conjunto de opciones de cada pregunta son los mismos que antes, comparados pregunta a pregunta. | Cerrado |

Global: la correcta es la más larga en 179 de 897 preguntas (20,0 %). Siguen 0
«todas/ninguna», 0 enunciados repetidos, todas con 4 opciones y una sola clave.

## 4. Muestra de 15 preguntas nuevas

Elegí 3 por tema al azar (semilla 20261223) y abrí cada fuente citada. Leí el
texto, no solo el título.

| id | Fuente abierta | Lo que dice la fuente | Resultado |
|---|---|---|---|
| e04-q29 | IDAE, PCT conectadas a red (2011), 5.4.1–5.4.2 | «Seguimiento automático del punto de máxima potencia del generador»; extraer «en todo momento la máxima potencia» | Correcta |
| e04-q31 | ídem, 5.4.7 | «IP 20 … inaccesibles, IP 30 … accesibles, y de IP 65 para inversores instalados a la intemperie» | Correcta |
| e04-q34 | ídem, 8.2.6 | «una visita (anual … hasta 100 kWp y semestral para el resto)» | Correcta |
| e11-q22 | Univ. de Córdoba, Tema 6 Acumuladores, 6.1.1 e) | Densidad entre 1,3 y 1,1 kg/L, cargada y descargada; la mayoría de las cargadas, 1,27–1,30 | Correcta |
| e11-q29 | Univ. de Valladolid, TFG «Tecnologías de Baterías», SAI interactivos | Controla las fluctuaciones de ±15 % con el «efecto Buck/Boost AVR Integrado», «sin que entren a funcionar las baterías» | Correcta |
| e11-q31 | Salicru, manual SLC CUBE3+ (español) | Si el ondulador no mantiene la tensión «debido a sobrecargas, cortocircuitos, límite de corriente o fallos», el bypass alimenta desde la red | Correcta |
| e28-q22 | INSST, NTP 393, «Sierras» | «Chapas, flejes, tubos de pared delgada, láminas: 32 dientes cada 25 cm», el valor más fino de la tabla | Correcta |
| e28-q32 | Univ. de Cantabria OCW, Lección 13 | Revenido: «complementario al temple … mejora la tenacidad disminuyendo la dureza» | Correcta |
| e28-q33 | ídem | Nitruración: «endurecimiento superficial por absorción de N2 … formación de nitruros» | Correcta |
| e31-q38 | UPC, «Automatismos eléctricos programables» (Boix, Saigí, Zabaleta) | El watchdog comprueba «que el ciclo de programa no sobrepasa un tiempo fijado como límite» | Correcta |
| e31-q39 | UMH, «Autómatas programables», tema 2 | Aislamiento «con separación galvánica (optoacopladores)» | Correcta |
| e31-q51 | INSST, NTP 946 | PL: «cinco niveles que se definen en términos de probabilidad media de fallo peligroso por hora (PFH)» | Correcta |
| e32-q45 | Univ. de Zaragoza, manual de GMAO (2010), prólogo | «gestión del mantenimiento correctivo, preventivo y conductivo» | Correcta (ver 🟡 en §7) |
| e32-q49 | LibreOffice, Guía de Calc 26.2, cap. 10 | Los cambios en el origen «no provocan una actualización automática … Deberá actualizar manualmente» | Correcta |
| e32-q51 | Univ. de Cantabria OCW, DAO, tema 1, 1.5 | «la unidad de dibujo … se hace coincidir con la unidad de medida del modelo»; los gráficos «representan verdaderas magnitudes» | Correcta |

Resultado: **15 de 15 correctas.** 0 claves erróneas, 0 ambiguas y 0 citas
erróneas.

Una observación de redacción: la explicación de e28-q32 dice «calienta por
debajo de la austenización». Es correcto en técnica, pero la lección citada solo
dice «a T adecuada».

## 5. Privacidad: 🟡

Qué comprobé:

- `git ls-files`: 173 ficheros. Ninguno es PDF, docx, odt ni xlsx, y ninguno está bajo `fuentes/`.
- Busqué en todos los ficheros versionados los nombres de fichero de `fuentes/` (raíz del nombre de 8 caracteres o más) y los nombres de sus carpetas. Busqué también rutas `fuentes/...` y citas entre comillas latinas de 250 caracteres o más.

Resultado:

- Los nombres de fichero que coinciden son identificadores BOE públicos (p. ej. `BOE A-2022-10297`) y los dos finales de URL pública que ya explicó la revisión anterior. No hay fuga.
- Las carpetas que coinciden son títulos genéricos como «Tema 6». En `esp-11.json` es el título público de la lección de la Universidad de Córdoba. No es fuga.
- La única ruta `fuentes/` está en `herramientas/extraer_texto.py`, que no cambia desde la revisión anterior.
- No hay citas largas.
- Las URL de las fuentes nuevas (ehu.es, unican.es, policia.es, insst.es, idae.es, etc.) no coinciden con ningún fichero privado.

🟡 `esp-04-cobertura.md` dice que la fuente de la Universidad de Sevilla se
«leyó en la copia local del material de estudio», y no da URL. No nombra ningún
fichero, así que no es una fuga. Pero contradice lo que dice
`RESUMEN.md` §8: «No se usaron PDF privados del material local». Las preguntas
que dependen de esa fuente son e04-q22 y e04-q25, entre otras. Su contenido sí
aparece en fuentes públicas: comprobé que la inclinación «latitud menos 10°»
está en documentos abiertos de la propia Universidad de Sevilla y en el pliego
del IDAE. Arreglo: citar la URL pública del documento, o cambiar la cita a una
fuente abierta.

## 6. Volumen, validador, tests y app: OK

| Comprobación | Resultado |
|---|---|
| Total y temas | 897 preguntas en 40 temas, sin ninguno por debajo de 20. Pasan de 20 los Esp. 2, 4, 11, 28 y 32 (35 cada uno), el Esp. 31 (36), el Esp. 10 (25) y el Esp. 8 (21). Los ids son únicos. |
| Tarjetas y guías | 230 tarjetas y 40 guías. |
| Simulacros | 10. Cada uno tiene 75 ids sin repetir y todos existen. Las 70 evaluables son 18 GEN y 52 ESP; las 5 de reserva, 1 GEN y 4 ESP. |
| `python3 herramientas/validar_pack.py` | 0 errores. 2 avisos: la correcta es la más larga en 8 de 20 en el Esp. 6 y en el Esp. 26. |
| `python3 -m unittest herramientas.test_packs` | 24 tests, OK. |
| `python3 herramientas/probar_app.py` | 390×844 y 1280×800: «navegación, progreso, simulacros y peticiones OK». |
| `python3 herramientas/probar_app.py --real` | 390×844 y 1280×800: OK. |
| Montaje de los borradores en un directorio temporal con `montar_pack.py --directorio` | 897 preguntas y 10 simulacros. `oposicion-fp2.json` e `index.json` son idénticos byte a byte a los versionados. |
| `src` | Las 897 tienen `src` y todos están definidos en `sources`. |

## 7. Menores que quedan: 🟡

- **Faltan URL en las fuentes nuevas.** Las del Esp. 28 llevan `url` en el pack; las de los Esp. 4, 11, 31 y 32 no la llevan. Los informes de cobertura de los Esp. 11 y 32 tampoco dan URL. Encontré todas las de la muestra buscando el título, pero el estudiante no puede ir a la fuente desde la app. Arreglo: añadir `url` a esas entradas de `sources`.
- **e32-q45** pregunta, «según el manual», por «correctivo, preventivo y conductivo». La clave es fiel a la fuente. Pero «conductivo» es un término propio de ese programa de GMAO, y lo habitual es «predictivo». Conviene una nota en la explicación para que el estudiante no lo tome como clasificación general.
- **e29-q05** sigue con la respuesta que se adivina: el enunciado dice «electrodo de tungsteno» y solo la correcta lo repite. El informe anterior ya lo daba por opcional.
- **g05-q24** ya cita el art. 132.1, pero el enunciado no dice que se refiere a los municipios de gran población.
- **Avisos de los Esp. 6 y 26**: 40 % de «correcta más larga», por debajo del umbral del validador. Son los que ya se aceptaron como menores.

## Qué hay que hacer para aprobar

1. 🟠 Corregir en `docs/INFORME.md` el estado de publicación. La app está en GitHub Pages con la versión de 800 preguntas del 22-12-2026, y falta republicar.

Opcional (🟡):

- Dar la URL pública de la fuente de Sevilla, o cambiar esa cita.
- Añadir `url` a las fuentes nuevas de los Esp. 4, 11, 31 y 32.
- Marcar como superadas las filas PENDIENTE de `esp-17.md`, `esp-25.md` y `esp-29.md`.
- Arreglar e29-q05, g05-q24 y la explicación de e32-q45.
