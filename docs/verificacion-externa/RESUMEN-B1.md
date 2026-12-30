# Resumen de la segunda pasada B1 (Específico 2, 3, 4, 5 y 7)

Fecha: 23-12-2026. Segundo verificador independiente de los informes de `luna`. Todas las
fuentes son oficiales y primarias, leídas ahora en el texto consolidado completo del BOE
(API de datos abiertos, XML): REBT (RD 842/2002, BOE-A-2002-18099, ITC-BT-01, 02, 05, 07, 17,
18, 19, 22, 23, 24, 25, 28, 40 y 52), RD 244/2019 (BOE-A-2019-5089), RD 1699/2011
(BOE-A-2011-19242), RD 346/2011 (BOE-A-2011-5834) y Orden ITC/1644/2011 (BOE-A-2011-10457).
No se usó ningún PDF privado, Wikipedia, blog ni IA.

## Cifras

Preguntas del banco final de estos cinco temas: **115** (e02: 35, e03: 20, e04: 20, e05: 20, e07: 20).

Estado según `luna` en el banco final:

| estado | e02 | e03 | e04 | e05 | e07 | total |
|---|---|---|---|---|---|---|
| CONFIRMADA | 20 | 15 | 0 | 14 | 14 | 63 |
| CORREGIDA | 15 | 4 | 0 | 4 | 0 | 23 |
| REFORMULADA | 0 | 1 | 2 | 2 | 2 | 7 |
| NUEVA / NO VERIFICABLE sustituida por pregunta nueva | 0 | 0 | 18 | 0 | 4 | 22 |
| PENDIENTE | 0 | 0 | 0 | 0 | 0 | 0 |
| **Total** | 35 | 20 | 20 | 20 | 20 | **115** |

Segunda pasada comprobada: **100 de 115**.

- Obligatorias: las 52 preguntas CORREGIDA, REFORMULADA, NUEVA o sustituida (23 + 7 + 22): 52 de 52.
- Muestra aleatoria de CONFIRMADAS (semilla fija, mínimo 5 por tema; e04 no tiene ninguna): e02 q04, q06, q26, q31, q33; e03 q03, q06, q08, q13, q16; e05 q01, q09, q12, q15, q16; e07 q01, q02, q05, q09, q15. Total 20.
- Extra: el texto oficial ya estaba descargado, así que también se comprobaron las demás CONFIRMADAS de e03 (10), e05 (9) y e07 (9). Quedan sin releer 15 CONFIRMADAS de e02 (fuera de la muestra).

En cada pregunta se contrastó con el texto oficial la respuesta correcta, el apartado citado y que ningún distractor fuera también cierto.

## Estado del árbol de trabajo al empezar

Al empezar había ediciones sin commit en `esp-02`, `esp-03`, `esp-05` y `esp-07` (enunciados más precisos, opciones acortadas, fuentes ITC-BT-28 2.1 y ITC-BT-25 2.3.2 con ITC-BT-52 6.1). No eran mías. Se tomaron como texto a verificar: se comprobaron contra el BOE junto con el resto y se commitearon tras la revisión.

## Desacuerdos con `luna` (y con las ediciones sin commit) y cómo se resolvieron

Ninguna clave de respuesta era errónea. Hubo tres cambios de redacción:

1. **e02-q28 (ITC-BT-25, 2.3.2).** La edición sin commit había dejado una explicación vaga («entre otros supuestos, en los indicados…») que ya no enumeraba los supuestos del apartado. Se reescribió con la lista del texto oficial (más de 160 m², calefacción eléctrica, aire acondicionado, automatización o gestión técnica, recarga en unifamiliar) y la aclaración de que la secadora es el circuito C10. Clave sin cambio.
2. **e07-q01 (ITC-BT-19, 2.2.1), CONFIRMADA por `luna`.** La opción correcta decía «normalmente aislados; se exceptúa…», cuando la norma dice «siempre aislados, excepto cuando vayan montados sobre aisladores». Se cambió a «siempre aislados salvo si van montados sobre aisladores». La clave no cambia; era una imprecisión de redacción.
3. **e07, método de `luna`.** Su informe reconoce que leyó la mayoría de apartados en fragmentos de búsqueda y no en el documento completo. Releído el texto completo, todas sus citas y valores coinciden (ITC-BT-01, 07 tabla 2 y 3.1.1, 19, 22, 25, 52).

Observaciones sin cambio:

- e02-q33: la norma dice línea aérea «con conductores desnudos o aislados»; la opción correcta solo cita «desnudos». Es cierta y única (las otras tres son falsas), así que se dejó.
- e04: el texto consolidado del RD 244/2019 incluye cambios de noviembre de 2026 (RD 1063/2026) que `luna` ya anotó. No afectan a los artículos usados.

## Preguntas eliminadas

Ninguna.

## Tasa de error en la muestra de CONFIRMADAS

- Muestra: 20 CONFIRMADAS (más 28 extra de e03, e05 y e07).
- Errores de clave o de hecho: **0 de 20** (0 de 48 contando las extra).
- Imprecisiones de redacción corregidas: **1 de 20** (e07-q01), 5 % de la muestra.
- Ningún tema tuvo más de 1 hallazgo en la muestra, así que no hizo falta reverificar un tema entero (e03, e05 y e07 se comprobaron enteros de todos modos; e02 solo los 15 CORREGIDA y la muestra).

## Cambios hechos

- `esp-02`: e02-q28 (explicación). Resto de ediciones sin commit, verificadas.
- `esp-03`, `esp-05`: sin cambios propios; ediciones sin commit, verificadas y commiteadas.
- `esp-04`: sin cambios (20 de 20 correctas contra RD 244/2019, RD 1699/2011 y REBT ITC-BT-18 y 40).
- `esp-07`: e07-q01 (opción). Resto de ediciones sin commit, verificadas.
- `herramientas/montar_pack.py`: error del montador, ajeno al contenido. En cada simulacro, la preselección de reserva podía volver a elegir una pregunta ya elegida en ese mismo simulacro (le pasó al simulacro 9 al subir el banco a 822 preguntas) y el validador daba «sets[8]: ids repetidos». Ahora las ya elegidas se excluyen de los candidatos.

## Montaje y validación

- `python3 -m unittest herramientas.test_packs`: 24 pruebas, OK.
- `python3 herramientas/montar_pack.py` sobre el repositorio **sigue fallando por temas que no son de esta tarjeta**: `esp-09` (fuente «Real Decreto 2032/2009, anexo, cap. II…» sin definir en `sources`) y `esp-29` (opciones «ninguna/todas» en e29-q16, q18 y q19). Con la corrección del montador ya no sale el error de `sets[8]`.
- Comprobación en una copia fuera del repositorio con esas dos incidencias parcheadas solo en la copia: montaje sin errores (822 preguntas, 10 simulacros) y `validar_pack.py` sobre el pack montado: **0 errores**. Los avisos restantes no son de e02, e03, e04, e05 ni e07.
- No se tocaron `app/packs/oposicion-fp2.json` ni `app/packs/index.json` (contienen trabajo de otras tarjetas sin commitear; hay que regenerarlos cuando `esp-09` y `esp-29` estén arreglados).
