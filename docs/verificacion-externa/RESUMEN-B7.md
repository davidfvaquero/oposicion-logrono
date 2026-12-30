# Resumen segunda pasada B7 (gen-08)

Fecha: 23/12/2026. Revisor: sonnet (segunda pasada; primera pasada por luna, tema verificado antes por haiku).
Fuente primaria leída ahora: BOE consolidado, Ley 31/1995 (BOE-A-1995-24292), API de legislación consolidada, bloques de los artículos 1, 4, 14, 15, 16, 19, 20, 22, 25, 26 y 38. Última versión consolidada: 09/04/2026 (el informe de luna decía 06/11/2026; no cambia ningún artículo usado).

## Cifras (gen-08)

| Concepto | Preguntas |
|---|---|
| Total | 20 |
| CONFIRMADA (según luna) | 16 |
| CORREGIDA (según luna) | 2 (q06, q14) |
| REFORMULADA (según luna) | 2 (q09, q15) |
| NO VERIFICABLE / PENDIENTE / ELIMINADA | 0 |
| Comprobadas en segunda pasada | 20 (4 no confirmadas + 16 confirmadas; muestra aleatoria obligatoria de 5: q07, q08, q10, q11, q20, y se leyeron además las otras 11) |

Estado final: CONFIRMADA 16, CORREGIDA 3 (q06, q09, q14), REFORMULADA 1 (q15), eliminadas 0.

## Desacuerdos luna / segunda pasada

- **g08-q09: desacuerdo real, corregido.** Luna dio por buena la cita «la acción preventiva se planificará… a partir de una evaluación inicial» en el art. 16.1. Ese es el texto de 1995; la Ley 54/2003 reescribió el art. 16.1 (ahora es el plan de prevención) y la evaluación inicial está en el art. 16.2.a). Luna dijo además que la LPRL no contiene «plan de prevención»: sí lo contiene (título del art. 16 y 16.1). Resolución: pregunta reescrita sobre el art. 16.2.a) («¿qué debe realizar el empresario teniendo en cuenta la naturaleza de la actividad y las características de los puestos de trabajo?» → evaluación inicial de los riesgos), explicación, `src`, clave de `sources` y línea de la guía corregidas; informe `gen-08.md` anotado.
- Resto (q06, q14, q15 y las 16 confirmadas): sin desacuerdo; el texto de 15.1.d), f), i), 15.3, 38.2, 4.2.º, 4.3.º, 14.1, 19.1, 20, 22.1, 25.1 y 26 coincide con lo escrito.

## Tasa de error en la muestra de CONFIRMADAS

0 errores en 5 de 5 preguntas de la muestra (0 %); 0 errores en las 16 confirmadas leídas. No hizo falta reverificar el tema entero (el umbral era más de 1 error). El único error estaba en una pregunta REFORMULADA.

## Validación

- `python3 -m unittest herramientas.test_packs`: 24 pruebas OK.
- `validar_pack.py` sobre el pack actual: 0 errores.
- `montar_pack.py` no se pudo ejecutar de forma completa ahora: otros borradores en curso (esp-01, esp-09, esp-29 y otros) tienen errores de `sources` y respuestas prohibidas, ajenos a gen-08 (sin ningún error de g08). El pack montado `oposicion-fp2.json` no se ha tocado ni commiteado; hay que volver a montar cuando terminen esas tarjetas para que recoja el cambio de g08-q09.
