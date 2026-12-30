# Segunda pasada independiente — bloque B6 (General 2, 3, 4, 6 y 7)

Fecha: 23/12/2026. Segundo verificador (perfil distinto de `luna`). Fuentes oficiales primarias leídas en esta pasada, en su texto consolidado del BOE (API de datos abiertos, última actualización de cada norma comprobada): Constitución Española (BOE-A-1978-31229) y la reforma del art. 69.3 (BOE-A-2026-10881); LO 2/1979 del Tribunal Constitucional (BOE-A-1979-23709); LO 3/1982, Estatuto de Autonomía de La Rioja (BOE-A-1982-15030) y Ley 21/2010 (BOE-A-2010-11415); Ley 7/1985 (BOE-A-1985-5392); RDL 5/2015, EBEP (BOE A-2015-11719); Ley 53/1984 (BOE-A-1985-151); Ley 39/2015 (BOE-A-2015-10565); Ley 40/2015 (BOE-A-2015-10566). No se usó ninguna fuente privada ni no oficial.

## Cifras

| Tema | Preguntas | CONFIRMADA | CORREGIDA | REFORMULADA | ELIMINADA / NO VERIF. / PENDIENTE | Revisadas a fondo (no confirmadas) | Muestra de CONFIRMADAS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| General 2 | 20 | 16 | 2 | 2 | 0 | 4 | 5 |
| General 3 | 20 | 19 | 1 | 0 | 0 | 1 | 5 |
| General 4 | 20 | 16 | 4 | 0 | 0 | 4 | 5 |
| General 6 | 20 | 15 | 3 | 2 | 0 | 5 | 5 |
| General 7 | 20 | 8 | 7 | 5 | 0 | 12 | 5 (ver nota) |
| **Total** | **100** | **74** | **17** | **9** | **0** | **26** | **25** |

Segunda pasada comprobada de forma formal: 26 (todas las no confirmadas) + 25 (muestra aleatoria de CONFIRMADAS, semilla fija, 5 por tema, que es más del 25 % de cada tema) = **51 preguntas**. Además, al tener ya abierto el texto oficial, se contrastó la clave de las otras 49 preguntas con el mismo artículo; en total la clave de las 100 preguntas se ha comparado con el texto vigente.

Muestra de CONFIRMADAS: g02-q02, q03, q09, q14, q17; g03-q04, q06, q09, q17, q20; g04-q02, q08, q14, q15, q20; g06-q01, q03, q06, q09, q11; g07-q01, q04, q14, q16, q20.

Nota General 7: solo había 8 CONFIRMADAS; se tomaron 5 (mínimo exigido) y, como el tema tiene 12 preguntas cambiadas, se revisó entero.

## Tasa de error en la muestra de CONFIRMADAS

- Errores de clave o de contenido en la muestra de 25: **0** (0 %). Ningún tema pasó del umbral de más de 1 error, así que no hizo falta ampliar la muestra por esa causa.
- En el resto de CONFIRMADAS (49 más, revisadas de paso) apareció **1** imprecisión de cita, sin efecto en la clave: g03-q12 citaba «Título Preliminar (arts. 2 a 6)» y el Título Preliminar del texto consolidado abarca los arts. 1 a 7. Corregido en el pack y en el informe de luna.

## Desacuerdos con luna y cómo se resolvieron

1. **g04-q11 (CORREGIDA por luna).** El informe decía que se había quitado «con carácter general» del enunciado, pero el borrador seguía con la frase, que el art. 23.4 LBRL no contiene. Se aplicó la corrección que el informe ya declaraba. La clave era correcta.
2. **g07-q06 (REFORMULADA por luna).** La reformulación dejaba la respuesta correcta repetida en el enunciado («derecho que permite formular alegaciones y aportar documentos antes de la audiencia» → «formular alegaciones y aportar documentos antes de la audiencia»), así que se acertaba sin saber nada. Se rehízo la pregunta sobre el art. 53.1.e) con tres distractores falsos y plausibles (solo si lo requiere el instructor, solo en la audiencia, solo tras la resolución). La respuesta sigue en la posición 1.
3. **g07-q02 (CORREGIDA).** La clave era correcta. Se añadió a la explicación que el principio de legalidad lo garantiza el art. 9.3 CE, porque el art. 103.1 solo habla de «sometimiento pleno a la ley y al Derecho».
4. **g03-q12:** imprecisión de rango del Título Preliminar (arriba).

En el resto de preguntas comprobadas hubo acuerdo con luna sobre la clave y la cita. Dos observaciones de vigencia confirmadas: art. 69.3 CE (reforma de 2026, art. 69.1 sin cambios, y eficacia pospuesta hasta las primeras elecciones al Senado tras la reforma, según su disposición transitoria única) y art. 21.3 / 24.1 de la Ley 39/2015 (sin cambios en la versión consolidada).

## Preguntas eliminadas

Ninguna.

## Estado del repositorio

- Commits de esta pasada (solo mis ficheros): gen-02 (cambios de la primera pasada que estaban sin commitear, ya verificados), gen-03, gen-04 y gen-07, más este resumen. gen-06 no necesitó cambios.
- Montaje y validación: `montar_pack.py` sobre el árbol de trabajo completo falla ahora por borradores de otros temas que otros perfiles están editando (Específico 9 y 29), ajenos a este bloque. Para comprobar mi parte se montó en una carpeta temporal con el último estado ya publicado de los demás temas más mis cinco temas: 0 errores y 0 avisos, y `validar_pack.py` sobre ese pack: 0 errores, 0 avisos. `python3 -m unittest herramientas.test_packs`: 24 pruebas, OK. `app/packs/oposicion-fp2.json` no se ha tocado: quien cierre los otros bloques debe volver a montarlo.
