# Resumen de la segunda pasada independiente — B5 (esp-28, esp-30, esp-31, esp-32, gen-01)

Fecha: 23-12-2026. Verificador: perfil `sonnet` (segunda pasada). Primera pasada: informes de `luna`; revisión intermedia (cambios sin commit en los borradores): `haiku`.

## Método

Se releyó fuente oficial primaria, abierta ahora, para **todas** las preguntas de los cinco temas (no solo una muestra):

- Código Técnico de la Edificación, DB-SE-A (codigotecnico.org, PDF vigente; cabecera: texto modificado por RD 1371/2007 y corrección de errores de 25/01/2008; el listado de documentos de codigotecnico.org no muestra versión posterior).
- RD 773/1997 y RD 1215/1997 (BOE, texto consolidado por API de datos abiertos).
- RITE, RD 1027/2007 (BOE, texto consolidado) y RD 178/2021 (BOE-A-2021-4572, texto original).
- Guía técnica de contabilización de consumos, IDAE (2007), PDF completo.
- RD 311/2022 (ENS, BOE consolidado) y Reglamento (UE) 2016/679, artículo 33 (BOE, DOUE-L-2016-80807).
- Constitución Española (BOE consolidado), LO 2/1979 (BOE consolidado) y constitucion.congreso.es (fechas de aprobación).

Como se comprobaron todas, la muestra del 25 % de CONFIRMADAS (mínimo 5 por tema) queda cubierta al 100 % en los temas que tienen CONFIRMADAS.

## Números

| Tema | Preguntas vivas | Estado según luna | Segunda pasada |
|---|---|---|---|
| esp-28 | 20 | 20 NUEVA verificada (las 20 antiguas se eliminaron por NO VERIFICABLE) | 20 |
| esp-30 | 20 | 17 CONFIRMADA (2 con cita corregida), 3 CORREGIDA | 20 |
| esp-31 | 21 | 1 CONFIRMADA, 3 CORREGIDA, 1 REFORMULADA, 16 NUEVA (15 antiguas eliminadas por NO VERIFICABLE) | 21 |
| esp-32 | 20 | 20 NUEVA verificada (las 20 antiguas se eliminaron por NO VERIFICABLE) | 20 |
| gen-01 | 20 | 16 CONFIRMADA, 2 CORREGIDA, 2 REFORMULADA | 20 |
| **Total** | **101** | 34 CONFIRMADA, 8 CORREGIDA, 3 REFORMULADA, 56 NUEVA verificada | **101** |

PENDIENTE y NO VERIFICABLE: ninguna pregunta viva. Las 55 preguntas antiguas eliminadas por luna (NO VERIFICABLE) no se vuelven a incluir.

## Preguntas eliminadas en esta pasada

Ninguna. Una pregunta se sustituyó (e30-q07, ver abajo).

## Tasa de error en la muestra de CONFIRMADAS

34 CONFIRMADAS comprobadas (17 de esp-30, 1 de esp-31, 16 de gen-01): **0 errores de fondo** (0 %). Ningún tema supera 1 error, así que no hizo falta reverificar un tema entero (ya estaban comprobados todos).

Errores de fondo o de cita encontrados en preguntas que luna no marcó CONFIRMADA:

- e28-q17 (cita desactualizada): ver desacuerdo 1.
- e28-q02 (precisión): ver desacuerdo 2.
- e32-q27 (cita equivocada): ver desacuerdo 4.

## Desacuerdos luna / segunda pasada y cómo se resolvieron

1. **e28-q17, EPI de soldadura (RD 773/1997).** Luna cita «anexo I, apartado 3: pantallas para soldadura». El texto consolidado vigente (modificado por RD 1076/2021) ya no tiene esa lista en el anexo I: ahora el anexo I son riesgos y el anexo II es la lista de EPI. Allí, «Equipos de protección para los ojos y la cara» recoge gafas de montura universal o integral y pantallas faciales contra radiación no ionizante «de soldadura». La pregunta ya estaba corregida por haiku (cita al anexo II); se mejoró la opción correcta para que copie el texto vigente.
2. **e28-q02, tabla 4.1 DB-SE-A.** Luna dice «fu para t ≤ 16 mm». La tabla da fu solo para 3 ≤ t ≤ 100 mm. Haiku lo corrigió en q02 y en la fuente; confirmado.
3. **e31 (varias), numeración «IT 1.2.4.3.5.1/.2/.3».** Luna dijo que «IT 1.2.4.3.5.1» no existe. Tiene razón: el RITE solo titula «IT 1.2.4.3.5» y numera apartados 1, 2 y 3. Haiku había vuelto a escribir «.5.1», «.5.2», «.5.3» y «IT 1.2.4.3.1.1». Se restauró «IT 1.2.4.3.5, apartado N» y «IT 1.2.4.3.1, apartado 1» en preguntas, explicaciones, tarjetas y claves de estudio.
4. **e32-q27, trazabilidad.** Luna cita «anexo I, glosario». La definición está en el anexo IV (Glosario) del ENS. Corregido por haiku; confirmado.
5. **e30-q07, contadores de gasóleo.** Luna ajustó la opción («a nivel nacional»), pero la guía de 2007 no permite comprobar si sigue vigente la ausencia de norma estatal de homologación. Haiku sustituyó la pregunta por una del RITE (IT 1.2.4.4, apartado 2: medir y registrar combustible y electricidad en instalaciones de más de 70 kW), que sí está en texto consolidado vigente. Comprobado y aceptado; se quitó el «.2» de la cita.
6. **e30-q03, q15, q06, q20 (cita u opción corregida por luna).** Confirmadas contra la guía IDAE: 3.5.3 (volumen de agua de ACS por contador de agua fría), 3.3.1 y figura 9 (contadores por subsistema, 4 contadores en el ejemplo), 2.3 (0 mbar y 273,15 K), 4.1 (mínimo mensual; semanal solo recomendado con solar). Sin desacuerdo.
7. **gen-01.** Sin desacuerdos. Luna acierta en q15, q17, q19 y q20. Se comprobó además que la reforma de 2026 (art. 69.3, Senado) y las de 1992, 2011 y 2024 no afectan a ninguna pregunta.

## Resto de cambios en esta pasada

- esp-30: preguntas con «Según la guía IDAE de 2007» (haiku) con mayúscula inicial corregida en q12 y q18.
- Los cambios de haiku en esp-28, esp-30, esp-31, esp-32 y gen-01 estaban sin commit en el árbol de trabajo. Se revisaron, se aceptaron (todos conformes con la fuente oficial) y se incluyen en los commits de esta tarea.

## Montaje, validación y pruebas

- `python3 -m unittest herramientas.test_packs`: 24 pruebas, OK.
- En el árbol actual `montar_pack.py` no puede escribir el pack: fallan esp-01, esp-09 y esp-29 (fuentes sin definir en `sources`, trabajo en curso de otras tarjetas, fuera de B5). Para comprobar los cinco temas se montó en un directorio temporal con los borradores de HEAD y las versiones del último pack construido para esp-01, esp-09 y esp-29: 822 preguntas, 10 simulacros, `validar_pack.py` con 0 errores y 1 aviso (esp-26, opción más larga). El pack final tendrá que volver a montarse cuando terminen esos otros temas.

## Notas de vigencia (no bloquean)

- DB-SE-A: el texto vigente en codigotecnico.org es el de 2007/2008; no se vio versión posterior.
- Guía IDAE de 2007: valores de Ke y criterios son los de la guía, no del RITE vigente; las preguntas lo indican.
- «A más tardar en 2025» (RD 178/2021, disposición adicional tercera, e31-q24): sigue siendo el texto de la norma aunque la fecha ya haya pasado.
