# Revisión final 3: ampliación a 30 preguntas por tema

David: **no apruebo**. Las pruebas, el pack, la privacidad y la muestra nueva están bien (0 fallos en 30). El problema está en la ronda 3. Leyó una versión antigua del RITE y con eso **estropeó dos preguntas que estaban bien** (`e21-q11` y `e16-n33`). Además dejó sin cambiar las dos de 400 kW. También creó **4 repeticiones nuevas** al sustituir las antiguas.

Solo añado este informe; no he tocado borradores, pack ni app.

## Por qué la ronda 3 se equivocó con el RITE

El texto consolidado del BOE (BOE-A-2007-15820, en XML) trae **todas las versiones** de cada bloque. La vigente es la **última**: la del RD 178/2021, con la corrección del RD 390/2021 (BOE-A-2021-9176). La ronda 3 tomó una versión anterior. Lo he comprobado de dos formas: con la última versión del XML y con la página consolidada del BOE (última actualización publicada el 02/08/2022). Las dos dicen lo mismo:

| Precepto vigente | Dice | La ronda 3 puso |
|---|---|---|
| IT 1.2.4.4, apartados 3 y 4 | centrales y refrigeración de **más de 70 kW** | dejó 400 kW |
| IT 1.2.4.5.2, apartado 1 | caudal expulsado **superior a 0,28 m³/s** | cambió a 0,5 m³/s |
| IT 1.2.4.3.5, apartado 1 | **existe**: automatización y control en edificios no residenciales de **más de 290 kW** | dice que no existe |
| IT 1.2.4.1.2.3 | gas: regulación **siempre modulante**; líquido ≤ 70 kW: una o dos marchas si se justifica | usa la tabla 2.4.1.1 de 2007, que ya no existe |

Por tanto, **no hay que reescribir el Específico 31**: sus referencias a la IT 1.2.4.3.5 y a 290 kW son correctas. El informe `docs/verificacion-externa/ronda-3-cierre.md` repite estos cuatro errores y hay que corregirlo.

## Qué falta para aprobar

1. **`e21-q11` (crítico, la clave está mal).** Hoy marca «superior a 0,5 m³/s», y marca como incorrecta la respuesta buena («superior a 0,28 m³/s»). Hay que volver a 0,28 m³/s en la pregunta, en el apartado de la fuente, en la guía y en las dos tarjetas de Específico 21.
2. **`e16-n33` (crítico, enseña una norma derogada).** Pregunta por la tabla 2.4.1.1 («tres marchas o modulante» para 500 kW). Además contradice a otra pregunta del mismo tema, que dice bien «siempre modulante». Hay que sustituirla por otra pregunta que no repita esa. También hay que corregir la frase de la guía de Específico 16 y la tarjeta «¿Qué regulación de quemadores exige la tabla 2.4.1.1 por encima de 400 kW?».
3. **`e30-q21` y `e30-q25` (importante, sin cambiar).** Hay que pasar de 400 a 70 kW en estos sitios: los dos enunciados, las dos explicaciones, el apartado de la fuente («centrales de más de 400 kW»), la frase de la guía y la tarjeta «¿Qué mide la IT 1.2.4.4 en centrales de más de 400 kW?». La «trampa» de esa tarjeta también es falsa, porque dice que 70 kW no vale para esta medida. Las claves siguen siendo correctas.
4. **Repeticiones nuevas (bloquea).** Cada sustituta pregunta el mismo dato que otra pregunta que ya estaba en su tema:
   - `e16-n32` repite `e16-n24`: más de 400 kW, dos o más generadores (IT 1.2.4.1.2.2).
   - `e04-q17` repite `e04-q04`: 100 kW para el autoconsumo con compensación (RD 244/2019, art. 4.2.a).
   - `e04-q14` repite `e04-q01`: mecanismo antivertido (RD 244/2019, art. 4.1.a).
   - `e11-q15` repite `e11-q05`: 0,002 % de cadmio (RD 106/2008, art. 4.3.b).
5. **Pendientes de la ronda 1 que siguen abiertos:**
   - `e01-q05`: está igual que en la ronda 2. La IT 3.3, apartado 1, vigente dice que la periodicidad depende del uso del edificio, del tipo de aparato y de la potencia, y la clave no menciona el uso. La explicación aún describe una tabla 3.1 partida solo en ≤ 70 kW y > 70 kW. La tabla vigente separa viviendas y restantes usos, por equipo y potencia.
   - `e01-q30`: `src` sigue con el epígrafe «Tipos de mantenimiento». El dato está en la parte de la NTP 460 sobre el diseño de las instalaciones para facilitar el mantenimiento.
   - `e29-q24`: la fuente ya cita «Carcasa», pero sigue el distractor «Con una capa de pintura aislante».

Menor, fuera de la lista: la explicación de `e17-q27` cita «IT 3.3.1». Ese número no existe: es la IT 3.3, en el párrafo que sigue a la tabla 3.1 para más de 70 kW. La fuente ya dice bien «IT 3.3».

## Resultado por punto

| # | Comprobación | Resultado |
|---|---|---|
| a | 6 parejas repetidas | Ya no se repiten entre sí. Pero solo `e32-q34`/`e32-q35` quedan limpias y correctas. `e31-q11` es correcta y no repite. `e16-n33` y `e21-q11` están mal, y 4 sustitutas repiten otra pregunta. **No pasa.** |
| b | `e30-q21`, `e30-q25` y su tarjeta | Siguen con 400 kW; lo vigente es 70 kW. **No pasa.** |
| c | Pendientes de la ronda 1 | De los 11 sin corregir quedan cerrados 8. Siguen abiertos `e16-n32`, `e21-q11` y `e01-q05`. De los 6 a medias quedan cerrados 3 (`e16-n35`, `e27-q23` y `g07-q16`). Siguen abiertos `e30-q21`, `e01-q30` y `e29-q24`. **No pasa.** |
| d | Muestra nueva de 30 | **0 fallos** (tolerancia 1). **Pasa.** |
| e | Posición de la clave por tema | Máximo **30,0 %** (Específico 6). Ningún tema pasa del 35 %. Global A/B/C/D = 320/321/309/292. **Pasa.** |
| f | «Correcta más larga» | **37,04 %** global (460/1.242, contando empates); 20,53 % si es la única más larga. **Pasa.** |
| g | Pack de `HEAD` = montado | Idéntico byte a byte (`oposicion-fp2.json` e `index.json`), también con el árbol de trabajo. **1.242** preguntas y **10** simulacros. **Pasa.** |
| h | Privacidad (estado actual) | 0 ficheros versionados en `fuentes/` y 0 PDF. **Pasa.** |
| i | Validador, tests, navegador | 0 errores y 0 avisos. 29 tests OK. `probar_app.py` y `--real` OK en 390×844 y 1280×800. **Pasa.** |

## Detalle de (a): las preguntas sustituidas, una por una

| Pregunta | ¿Es correcta? | ¿Repite? |
|---|---|---|
| `e16-n32` (IT 1.2.4.1.2.2, más de 400 kW) | Sí. Detalle: el RITE dice «potencia útil nominal», no «térmica». | Sí, `e16-n24` |
| `e16-n33` (tabla 2.4.1.1, 500 kW) | **No**: la tabla está derogada | No |
| `e11-q15` (RD 106/2008, art. 4.3.b) | Sí | Sí, `e11-q05` |
| `e04-q17` (RD 244/2019, art. 4.2.a.ii) | Sí; el texto se actualizó el 28-11-2026 y sigue diciendo 100 kW | Sí, `e04-q04` |
| `e04-q14` (RD 244/2019, art. 4.1.a) | Sí | Sí, `e04-q01` |
| `e32-q34` (LCSP, art. 100.1) | Sí | No |
| `e32-q35` (LCSP, art. 101.2) | Sí | No |
| `e21-q11` (corregida) | **No**: es 0,28 m³/s | No |
| `e31-q11` (IT 1.2.4.3.1, apartado 10) | Sí | No |

Método: el mismo de la ronda 2. Primero se calculó la similitud de palabras del enunciado, y del enunciado más la correcta (Jaccard ≥ 0,4 o SequenceMatcher ≥ 0,6). Luego se buscaron cifras compartidas en la correcta. Se miraron todos los pares en los que alguna pregunta cambió desde `30eb7b7` (22 preguntas). Salieron 25 candidatos y los leí todos a mano. Solo los 4 de arriba son repeticiones. Los otros solo se parecen en la forma («¿Qué es…?», «Cuál de estas…») o preguntan datos distintos.

## Detalle de (c): pendientes de la ronda 1

Cerrados, comprobados contra la norma:

- `e01-q07` y `e01-q12`: la Orden EFD/206/2026 pone ECP0837_2 en el anexo XXIII, y los IC citados existen.
- `e01-q15`: anexo XXVII, ECP0845_3, IC3.6, que coincide palabra por palabra.
- `e14-q09` (art. 45), `e14-q16` (art. 22.2.h), `e14-q18` (art. 2.1.b) y `e14-q19` (art. 24.a): todas del RD 3/2023.
- `e27-q08`: nota (2) de la tabla 3.1 de SI 3.
- `e27-q23`: SI 3, apartado 6.5.a y b.
- `e16-n35`: IT 1.3.4.1.3.2, apartados 2 y 3.
- `g07-q16`: se quitó la cita errónea y la explicación queda bien.

## Detalle de (d): muestra nueva

Se tomaron las preguntas que cambiaron de contenido entre `011b68e` (informe de la ronda 1) y `HEAD`, sin contar el orden de las opciones: son 255. Se quitaron las ya revisadas: las citadas en el informe de la ronda 2 (muestra y tablas) y las 22 de la ronda 3. Quedan 133. De ahí se sacaron 30 con `random.Random(20261228).sample(sorted(pool), 30)`.

IDs: `e01-q29`, `e03-q28`, `e07-q26`, `e07-q27`, `e07-q28`, `e08-q28`, `e09-q25`, `e09-q26`, `e09-q29`, `e09-q30`, `e12-q23`, `e17-q26`, `e19-q21`, `e19-q23`, `e22-q26`, `e24-q26`, `e26-q24`, `e26-q28`, `e30-q30`, `g01-q29`, `g03-q21`, `g03-q25`, `g04-q28`, `g05-q32`, `g05-q34`, `g07-q24`, `g07-q27`, `g08-q22`, `g08-q28`, `g08-q30`.

Resultado: **30 OK, 0 fallos.** Abrí cada una en su fuente. La tabla 3 de la ITC EA-03 y la tabla 4 del anexo VI del RD 487/2022 las leí en el PDF del BOE y en las celdas del XML.

Fuentes abiertas, por número BOE: 1978-31229, 1982-15030, 1985-5392, 1995-24292, 2001-11881, 2002-18099, 2006-15345, 2007-15820, 2008-2387, 2008-18634, 2015-10565, 2017-6606, 2017-12902, 2019-5089, 2020-9272, 2022-10297, 2023-628, 2024-7258 y 2026-5872. Además: CTE DB-SI (codigotecnico.org), NTP 460 (insst.es) y guía BT anexo 4 del Ministerio.

## Detalle de (e)–(i)

- **Pack:** se sacó `app/packs` de `HEAD` con `git archive` a una carpeta temporal y se montó con `montar_pack.py --directorio`. El resultado es igual al de `HEAD` y al del árbol de trabajo. El árbol estaba limpio antes de este informe.
- **Privacidad:** se buscaron en el contenido de `HEAD` todos los nombres de fichero de `fuentes/`: completos, y sin extensión si la base tenía 10 caracteres o más. También se buscaron marcas de buscadores (dominios habituales y rutas de búsqueda). Solo coinciden identificadores BOE oficiales y el nombre de una materia del temario, igual que en la ronda 2. Ninguno identifica archivos. No hay marcas de buscadores. El historial no se revisó.
- **Comandos:** `python3 herramientas/validar_pack.py app/packs/oposicion-fp2.json` dio 0 errores y 0 avisos. `python3 -m unittest herramientas.test_packs` dio 29 OK. `python3 herramientas/probar_app.py` y `--real` dieron OK.

VEREDICTO: NO APROBADO
