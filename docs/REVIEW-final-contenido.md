# Revisión final ligera del contenido (antes de republicar)

Fecha: 23-12-2026. Revisor: perfil `opus` (tarea t_9a45da84). No he escrito
nada del contenido revisado y no he modificado ningún fichero salvo este
informe.

Alcance: lo cambiado desde la última publicación (`git diff --stat
83a11e7..HEAD`: 87 commits, 99 ficheros; borradores, pack montado, 48 informes
de `docs/verificacion-externa/`, `docs/PENDIENTES.md`, `docs/INFORME.md`,
`docs/verificacion/especifico-2.md` y cuatro ficheros de `herramientas/`).
Árbol de trabajo limpio al empezar y al terminar.

Gravedad: 🔴 crítico · 🟠 importante · 🟡 menor.

## Resumen

| # | Comprobación | Resultado | Gravedad |
|---|---|---|---|
| 1 | Privacidad | Pack, `app/` y los informes nuevos limpios. Queda una mención a buscadores en `docs/REVIEW-datos.md` (ya publicada antes). | 🟡 |
| 2 | Volumen y cobertura | 822 preguntas, 40 temas con ≥ 20, Específico 2 con 35, 10 simulacros válidos. **Pero** varios temas ya no cubren su epígrafe del temario; el Específico 32 trata otra materia. | 🟠 |
| 3 | Sesgos | Global 20,7 % de «correcta más larga». Esp. 9 al 50 %. 5 temas con una posición de clave > 35 % (la app baraja las opciones). 0 «todas/ninguna», 0 enunciados repetidos. | 🟡 |
| 4 | Fuentes | Las 822 con `src` definido. 25/25 URLs cargan y dicen lo afirmado. 25/25 CONFIRMADAS con clave correcta. 11 `src` sin artículo o apartado. | 🟡 |
| 5 | Coherencia | No existe `docs/verificacion-externa/RESUMEN.md`. `PENDIENTES.md`, `INFORME.md` y `verificacion/especifico-2.md` están desfasados y en parte dicen lo contrario que el pack. | 🟠 |
| 6 | No regresiones | Validador 0 errores (3 avisos); 24 tests OK; `probar_app.py` y `--real` OK en 390×844 y 1280×800; el pack versionado es idéntico al que sale de montar los borradores. | OK |

Totales: 0 🔴 · 2 🟠 · 4 🟡.

VEREDICTO: NO APROBADO

## 1. Privacidad — 🟡

Qué comprobé:

- `git ls-files`: 166 ficheros. Ninguno es PDF, docx, odt ni xlsx, y ninguno está bajo `fuentes/`.
- Busqué en todos los ficheros versionados los 271 nombres de fichero de `fuentes/` (raíz del nombre ≥ 8 caracteres). También busqué nombres de buscadores y de asistentes con IA, sus modos de respuesta automática, y rutas `fuentes/...`.
- Busqué citas entre comillas latinas de 250 caracteres o más en los `.md`, `.json`, `.txt` y `.html` versionados.

Resultado:

- `app/` y el pack: ningún nombre de buscador ni ruta privada. Coinciden algunos identificadores BOE (p. ej. `BOE A-2022-10297`). Son públicos y algunos ficheros de `fuentes/` se llaman igual, así que no son fuga.
- `docs/verificacion-externa/*.md`: solo dicen «no se usó `fuentes/`», sin nombres de fichero. Los nombres que aparecen coinciden con URLs públicas, no son fuga.
- `docs/verificacion/*.md`: sin buscadores ni rutas. `PENDIENTES.md` dice «captura de buscador», sin nombrarlo. Es aceptable.
- No hay citas largas copiadas: la búsqueda de citas de 250 caracteres o más no encontró ninguna en los informes. Las citas de los informes son frases cortas de normas oficiales.
- 🟡 `docs/REVIEW-datos.md` (sección 14) nombraba dos buscadores y su modo de respuesta con IA. No es nuevo: ya estaba en el commit publicado y en `origin/main`. Sí incumple la regla «nada versionado con nombres de buscadores». Arreglo: reescrito como «resúmenes de buscadores con IA» antes de republicar (hecho).

## 2. Volumen y cobertura — 🟠

Qué está bien:

- Total: 822 preguntas, por encima del objetivo de unas 800. `index.json` dice 822.
- 40 temas y ninguno por debajo de 20. El Específico 2 tiene 35, el 10 tiene 25 y el 8 y el 31 tienen 21.
- Los ids son únicos.
- Los 10 simulacros tienen 75 ids sin repetir, todos existentes. Las 70 evaluables son 18 GEN y 52 ESP; las 5 de reserva, 1 GEN y 4 ESP.

🟠 Cobertura del temario. La regla de «solo fuente oficial abierta» hizo retirar preguntas sin sustituirlas por otras del mismo epígrafe. Contrastado con `docs/temario-anexo.txt`:

| Tema | Temario oficial | Qué pregunta ahora el banco | Hueco |
|---|---|---|---|
| Esp. 32 | Informática aplicada al mantenimiento (GMAO), ofimática, CAD y presupuestos | Esquema Nacional de Seguridad, art. 33 del RGPD y registro de mantenimiento del RITE | Casi todo: no hay GMAO, ofimática, CAD ni presupuestos |
| Esp. 28 | Mecánica general, cerrajería y metalistería: herramientas, materiales, tratamientos y herrajes | DB-SE-A (aceros estructurales y tornillería), EPI y equipos de trabajo | Cerrajería, herrajes, tratamientos térmicos y otros metales (lo admite `esp-28.md`) |
| Esp. 11 | Acumuladores, baterías y pilas; SAI | RD 106/2008 e ITC-BT-28 | SAI y baterías de plomo, VRLA y AGM |
| Esp. 4 | Fotovoltaica: tipos, equipos, montaje y mantenimiento | RD 244/2019, RD 1699/2011 e ITC-BT-40, que se solapa con el Esp. 6 | Células, módulos, inversor y mantenimiento |
| Esp. 31 | Automatización y control de edificios; autómatas programables | IT 1.2.4.3.5 del RITE y RD 178/2021 | Autómatas programables |

Ninguna de estas preguntas está mal; el problema es que al temario le faltan
preguntas. El hueco más grave es el del Específico 32, que vuelve a ser un
bloque que «trata otro tema» (`PENDIENTES.md` §1 lo daba por resuelto). El
estudiante preparará con el banco un tema que no es el que caerá en el examen.
Está pendiente una decisión de David (ver t_6ae993fa): volver al temario de
informática con fuentes no normativas, o dejarlo así y avisar de forma visible
en la guía del tema.

## 3. Sesgos — 🟡

Qué está bien:

- La correcta es la opción más larga (única más larga) en 170 de 822 preguntas, el 20,7 %. El objetivo es ≤ 40 %.
- 37 de 40 temas están en ≤ 35 %.
- No hay ninguna opción «todas/ninguna de las anteriores».
- No hay enunciados repetidos (comparé el texto normalizado, sin tildes ni signos).
- Todas las preguntas tienen 4 opciones y una sola clave.

Problemas:

- 🟡 La correcta es la más larga en el **Esp. 9 en 10 de 20 (50 %, por encima del 45 %)**, en el Esp. 6 en 8 de 20 (40 %) y en el Esp. 26 en 8 de 20 (40 %). Son los 3 avisos del validador. El Esp. 9 es además el tema con 12 preguntas nuevas, para el que RESUMEN-A ya recomienda revisión humana.
- 🟡 Cinco temas tienen una posición de clave por encima del 35 %:

  | Tema | Reparto de la clave (posiciones 0 / 1 / 2 / 3) |
  |---|---|
  | General 2 | 8 / 4 / 4 / 4 |
  | Esp. 6 | 10 / **0** / 9 / 1 |
  | Esp. 13 | 8 / 4 / 4 / 4 |
  | Esp. 15 | 0 / 10 / 4 / 6 |
  | Esp. 16 | 3 / 11 / 4 / 2 |

  El efecto en el estudio es nulo, porque `app.js` (`beginSession`, línea 482) baraja el orden de las opciones en cada sesión. Lo dejo en menor; conviene igualarlo si el pack se reutiliza en otra herramienta.
- 🟡 Hay 40 distractores que empiezan por «Solo», «Nunca» o «Nada», el 1,6 % de los 2.466 distractores. Seis preguntas tienen dos (e01-q02, e01-q04, e06-q18, e10-q10, e30-q07 y e30-q15). Los del Esp. 30 son 7 y los miré: son técnicos y plausibles (p. ej. «Solo en contadores de turbina»), no de broma.
- 🟡 La respuesta de e29-q05 se adivina. El enunciado dice «electrodo de tungsteno no consumible» y solo la opción correcta repite «(electrodo de tungsteno)».

## 4. Fuentes — 🟡

`src` en el pack:

- Las 822 preguntas tienen `src`, y todas las claves están definidas en `sources`.
- Hay 353 nombres de documento distintos. Todos son de organismos públicos: BOE, codigotecnico.org, IDAE, MITECO, INSST, Ministerio de Industria, Sanidad, Congreso, mjusticia y DOUE.
- 🟡 Hay 11 `src` sin artículo ni apartado:
  - e16-q03 y e16-q04: guía MITECO de centrales de calor.
  - e20-q03 y e20-q21: página «Ambiente térmico» del INSST.
  - e22-q01, q02, q04, q05, q06 y q12: páginas web de MITECO.
  - e22-q13: mjusticia, monóxido de carbono.
  - Además, g05-q24 cita la LBRL sin artículo. El artículo es el 132.1 y conviene decir en el enunciado que es régimen de gran población.

**25 URLs al azar** de las 98 distintas de los informes (semilla 20261223): las 25 cargan con HTTP 200. En cada una busqué en el texto descargado al menos una afirmación concreta del informe, y apareció en las 25. Muestra de lo comprobado:

| Fuente | Afirmación encontrada |
|---|---|
| RD 513/2017 (eli/con) | «800.000 euros por siniestro» |
| DB-SI | «Plantas de vivienda 20» |
| ITC-BT-28 | «1 persona por cada 0,8 m²» |
| API del RITE | PPD menor del 10 % |
| BQ.pdf de Sanidad | «presión positiva con respecto a los pasillos» |
| ITC-BT-40, ancla #ib-40 | «potencia superior a 100 kVA» |
| Estatuto de La Rioja (art. 4) | la capital es Logroño |
| LBRL (art. 20.1.b) | «superior a 5.000 habitantes» |
| RD 2032/2009 | lux = lm/m² |
| REBT (art. 2.1) | «1.000 voltios… 1.500 voltios» |
| RD 919/2006 (ITC-ICG 07) | «igual o inferior a 70 kW» |
| NTP 494 | «electrodos» |
| Guía IDAE de climatización | «1 ó 2 % … purga» |

Además cargaron y coincidieron: RD 524/2023, Ley 40/2015 (XML), RD 614/2001, CTE HS, RD 809/2021, MITECO GLP, INSST ambiente térmico, RITE eli/con, RD 3/2023, el estudio IDAE de solar térmica y el BOE-A-2024-3099.

**25 preguntas CONFIRMADAS al azar** (403 en los informes; semilla 20261223), contrastadas con el texto oficial vigente descargado ahora:

- g04-q16, g01-q04, e29-q05, g04-q15, e03-q20, g01-q07, g06-q15, e06-q03, e06-q02, e06-q11, e09-q02, g01-q06 y g04-q07.
- e16-q17, e30-q03, e02-q21, g05-q24, e19-q20, e03-q06, g04-q03, e18-q12, e30-q01, e02-q35, e05-q03 y e27-q13.

Resultado: **0 claves erróneas, 0 ambiguas y 0 citas erróneas.** Solo hay
observaciones de redacción: e29-q05 (la respuesta se adivina, ver §3), e06-q11
(conviene decir «instalación asistida») y g05-q24 (falta el artículo).

## 5. Coherencia — 🟠

- 🟠 **No existe `docs/verificacion-externa/RESUMEN.md`.** La tarjeta que debía escribirlo (t_17161dbc) se archivó por límite de uso. En su lugar hay ocho resúmenes parciales, `RESUMEN-A.md` y `RESUMEN-B1.md` a `RESUMEN-B7.md`.
  - Sus totales suman 180 + 115 + 106 + 100 + 100 + 101 + 100 + 20 = **822**, y el número por tema coincide con el pack.
  - Las categorías de estado no son homogéneas entre ellos (SUSTITUIDA, NUEVA, NO VERIFICABLE sustituida, ELIMINADA sustituida). Por eso no hay una cuenta global por estado que se pueda contrastar.
  - Tampoco existe el «total final por tema» en un solo sitio, que pidió el orquestador.
- 🟡 Informes por tema desfasados:
  - 77 preguntas del pack no tienen fila en su informe: e01-q06–q20, e09-q06–q20, e17-q06–q20, e29-q06–q20, 11 de e15 y e16-n21–n26.
  - `esp-17.md`, `esp-25.md` y `esp-29.md` aún marcan como PENDIENTE 21 preguntas que la segunda pasada ya resolvió.
  - La trazabilidad pregunta a pregunta solo existe en RESUMEN-A, y de forma parcial.
- 🟠 `docs/PENDIENTES.md` no está al día:
  - Dice 815 preguntas; el pack tiene 822.
  - Dice que el validador da «0 errores y 0 avisos»; hoy da 3 avisos.
  - Da la cobertura del temario por «resuelta» y describe el Esp. 11 con «plomo, VRLA/AGM, … SAI», que ya no están (ver §2).
  - No menciona la verificación externa, la recomendación de revisar a mano el Esp. 9, ni los epígrafes perdidos de los Esp. 4, 8, 11, 28, 31 y 32.
- 🟠 `docs/INFORME.md` dice 815 preguntas y 203 tarjetas; el pack tiene 822 preguntas y 210 tarjetas. También dice «No publicar todavía… No se ha publicado nada», pero el repo ya está en `origin/main`.
- 🟡 `docs/verificacion/especifico-2.md` dice que la electrificación elevada incluye «secadora». La verificación externa (esp-02.md, e02-q28) la quitó con razón, porque es el circuito C10 y no un supuesto de 2.3.2. También dice «815 preguntas, 0 avisos».

## 6. No regresiones — OK

| Comprobación | Resultado |
|---|---|
| `python3 herramientas/validar_pack.py` | 0 errores; 3 avisos (correcta más larga en Esp. 6, 9 y 26) |
| `python3 -m unittest herramientas.test_packs` | 24 tests, OK |
| `python3 herramientas/probar_app.py` | 390×844 y 1280×800: «navegación, progreso, simulacros y peticiones OK» |
| `python3 herramientas/probar_app.py --real` | 390×844 y 1280×800: OK |
| Montaje de los borradores en un directorio temporal con `montar_pack.py --directorio` | 822 preguntas y 10 simulacros; `oposicion-fp2.json` e `index.json` idénticos byte a byte a los versionados |

Nota: contra lo que decía el encargo, `herramientas/` sí cambió desde 83a11e7.
Los cambios son cuatro:

- `montar_pack.py` ya no repite ids dentro de un simulacro.
- El validador admite guías de 8 a 20 líneas y 5 tarjetas o más por tema.
- `probar_app.py` comprueba el índice de la guía en pantalla estrecha.
- Hay 4 tests nuevos.

Son cambios pequeños, con pruebas, y no veo regresión.

## Qué hay que hacer para aprobar

1. 🟠 Decidir qué hacer con la cobertura del Esp. 32 (y, en menor medida, de los Esp. 28, 11, 4 y 31). Hay dos opciones: reponer preguntas del epígrafe con la mejor fuente disponible, marcada como no normativa, o aceptar el hueco y avisarlo en la guía de cada tema y en `PENDIENTES.md`.
2. 🟠 Escribir `docs/verificacion-externa/RESUMEN.md`. Debe tener el total, el número por tema, una cuenta por estado con categorías homogéneas, la tasa de error de cada bloque y enlaces a RESUMEN-A y B1–B7.
3. 🟠 Poner al día `PENDIENTES.md` e `INFORME.md`: 822 preguntas, avisos reales, temas con huecos y estado de publicación.
4. 🟡 Opcional antes de republicar:
   - Corregir `verificacion/especifico-2.md` (lo de la secadora).
   - Quitar los nombres de buscadores de `REVIEW-datos.md`.
   - Arreglar el enunciado de e29-q05.
   - Añadir artículo o apartado a los 11 `src`.
   - Bajar el Esp. 9 del 50 % de «correcta más larga».

## Cierre (23-12-2026)

Lo resuelto después de este informe, en la tarea de cierre:

- Cobertura: los cinco temas tienen 15 preguntas nuevas cada una (75 en total)
  con fuentes técnicas abiertas y no normativas, marcadas en su `src`. El pack
  pasa de 822 a **897 preguntas**; los informes están en
  `docs/verificacion-externa/esp-*-cobertura.md`.
- Existe `docs/verificacion-externa/RESUMEN.md`, con el total, el reparto por
  tema, la cuenta por estado homogénea, las segundas pasadas, los desacuerdos y
  la tasa de error de la muestra.
- `PENDIENTES.md`, `INFORME.md` y `verificacion/especifico-2.md` están al día:
  897 preguntas, 230 tarjetas, 2 avisos reales, estado de publicación y la
  secadora como circuito C10.
- `REVIEW-datos.md` ya no nombra buscadores (sección 14).
- Los 11 `src` sin localización llevan artículo o apartado comprobado (más
  g05-q24, con el art. 132.1). El Esp. 9 baja del 50 % al 30 % de «correcta más
  larga» y los seis temas con una posición de clave por encima del 35 % quedan
  repartidos.

Sigue pendiente (opcional): el enunciado de e29-q05. Los avisos que quedan son
dos (Esp. 6 y Esp. 26, 8 de 20 en cada uno), que este informe ya marcaba como
menores.

