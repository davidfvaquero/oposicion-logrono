# Segunda pasada B4: Específico 22, 23, 24, 26 y 27

Fecha: 23-12-2026. Segundo verificador independiente (perfil sonnet). Primera pasada: informes `esp-22`, `esp-23`, `esp-24`, `esp-26`, `esp-27` de esta carpeta (luna), con una revisión posterior (haiku) que dejó cambios sin confirmar en los borradores. Todo se ha comprobado sobre el borrador tal como estaba en el árbol de trabajo.

Fuentes primarias leídas hoy (texto completo descargado, no solo buscador):
- BOE consolidado: RD 919/2006 (BOE-A-2006-15345), RD 1427/1997 (BOE-A-1997-22316), RD 1027/2007 RITE (BOE-A-2007-15820), RD 809/2021 (BOE A-2021-16407), RD 614/2001 (BOE-A-2001-11881), RD 513/2017 (BOE A-2017-6606) y metadatos de publicación del BOE, RD 314/2006 (BOE-A-2006-5515).
- codigotecnico.org: DB-SI, versión de 4 de marzo de 2025 (SI 3 y SI 4).
- miteco.gob.es: páginas del gas natural, de los GLP y de medidas de seguridad.

## Cifras

| Tema | Total | CONFIRMADA | CORREGIDA | REFORMULADA | ELIMINADA (sustituida) | NO VERIF. | PENDIENTE | Segunda pasada: no confirmadas | Segunda pasada: muestra de confirmadas |
|---|---|---|---|---|---|---|---|---|---|
| esp-22 | 20 | 11 | 2 | 6 | 1 | 0 | 0 | 9 | 5 (q03, q06, q14, q16, q17) |
| esp-23 | 20 | 14 | 4 | 2 | 0 | 0 | 0 | 6 | 5 (q02, q12, q16, q17, q20) |
| esp-24 | 20 | 17 | 2 | 1 | 0 | 0 | 0 | 3 | 5 (q01, q06, q09, q13, q18) |
| esp-26 | 20 | 11 | 6 | 3 | 0 | 0 | 0 | 9 | 5 (q01, q06, q07, q13, q16) |
| esp-27 | 20 | 16 | 3 | 1 | 0 | 0 | 0 | 4 | 5 (q10, q15, q18, q19, q20) |
| **Total** | **100** | **69** | **17** | **13** | **1** | **0** | **0** | **31** | **25** |

Segunda pasada comprobadas: 56 preguntas (31 no confirmadas + 25 de muestra). La muestra de 5 por tema (más del 25 % de las confirmadas de cada tema, que tienen entre 11 y 17) se sacó al azar con semilla fija (`random.seed(20261223)`) antes de leer las fuentes. En la práctica leí también los artículos completos de RD 614/2001, RD 809/2021 (art. 6 y anexo III), RD 513/2017 (arts. 4-23, anexos II y III) y SI 3 (tablas 2.1, 3.1, 4.1, 4.2), así que casi todas las confirmadas de esos temas quedaron cotejadas de paso; solo cuenta como muestra formal la lista de arriba.

## Resultado por pregunta (las 31 no confirmadas, todas conformes con la fuente)

- esp-22: q01 (metano, MITECO: «superior al 95 %»), q09 (art. 2.1.h: llave de acometida excluida, llaves de aparato incluidas), q10 (art. 2.1.a: 16 bar), q11 (ITC-ICG 06, 2.2.1: inversor y, sin reserva, regulador), q12 (llama azul y recta, MITECO), q15 (ITC-ICG 06, 2.1 y 2.2.2: sótanos), q18 (RITE art. 2.1), q19 (ITC-ICG 11: UNE 60670, MOP ≤ 5 bar), q20 (ITC-ICG 07, 3.3: prueba de estanquidad).
- esp-23: q11 (anexo III tabla 1, nota 1.ª), q13 (art. 6.7 y anexo III 4.1), q14 (art. 6.10), q15 (preámbulo: sustituye al RD 2060/2008), q18 (tabla 3: nivel C «No obligatorio» en I-2 y II-2), q19 (art. 6.11 y anexo V).
- esp-24: q12 (art. 3.2), q16 (art. 4.8, ver desacuerdos), q20 (art. 1.3).
- esp-26: q03 (anexo II, tablas I, II y III), q08 (art. 21.1), q09 (art. 21.2), q11 (art. 22.2.d: menor de 500 m²), q12 (anexo III.1), q14 (anexo II.5, redacción vigente tras el RD 164/2025), q17 (art. 19.2), q19 (arts. 4 y 5), q20 (art. 17.d).
- esp-27: q07 (tabla 3.1: 25 m), q14 (tabla 4.2 empieza en 1,00 m), q16 (tabla 3.1: dos escaleras), q17 (tabla 2.1: aulas 1,5 m²).

Claves: 0 errores de clave en las 56 preguntas.

## Desacuerdos y defectos encontrados (3), todos arreglados

1. **e24-q16 (REFORMULADA por luna; el borrador tenía un cambio posterior sin confirmar).** El enunciado se había cambiado a «¿Qué anexo regula…?», pero las opciones siguen siendo frases de procedimiento («Se efectúan según lo dispuesto en el anexo VI…», «Se prohíben…»). Enunciado y opciones no encajaban. Arreglo: «Según el artículo 4.8, ¿cómo se efectúan los trabajos en emplazamientos con riesgo de incendio o explosión y los procesos con posible acumulación peligrosa de carga electrostática?». La clave (anexo VI) no cambia y coincide con el art. 4.8.
2. **e27-q20 (CONFIRMADA por luna, estaba en la muestra).** La clave es correcta (ocupación nula: zonas de mantenimiento como salas de máquinas), pero un distractor decía «aparcamientos robotizados», y la nota (2) de la tabla 2.1 dice que en los aparcamientos robotizados no existe ocupación. Distractor parcialmente cierto. Arreglo: «Escaleras protegidas y pasillos protegidos del edificio» (no figuran en la tabla como ocupación nula).
3. **e26-q20 (CORREGIDA por luna).** La clave (al menos cinco años) es correcta (art. 17.d), pero «desde cada operación» no consta en el artículo. Arreglo: «Al menos cinco años, con fechas, resultados e incidencias» (literal del art. 17.d).

Cambios sin confirmar de haiku que acepté tras comprobarlos con la fuente (no hubo desacuerdo): e22-q01 (opción sin cifra, la cifra «superior al 95 %» sí está en MITECO), e22-q09/q10/q11/q15 (enunciados y explicaciones), e23-q01/q18/q19/q20, e26-q04/q12/q19, e27-q07 (explicación) y e27-q15 (enunciado). En e22-q11 la clave depende de leer la ITC-ICG 06, 2.2.1 así: el inversor ejerce la primera etapa y solo si no hay envases de reserva basta un regulador; esa lectura es la natural del texto, pero es la única pregunta del lote donde la redacción oficial admite otra interpretación. La dejo.

## Preguntas eliminadas

Ninguna en esta pasada. (La única eliminada del lote, e22-q20 sobre el termopar, ya la sustituyó luna por una pregunta nueva sobre la prueba de estanquidad, que he comprobado: ITC-ICG 07, 3.3.)

## Tasa de error en la muestra de CONFIRMADAS (25)

- Claves o hechos erróneos: 0 de 25 (0 %).
- Defectos de redacción (distractor ambiguo): 1 de 25 (4 %, e27-q20).
- Ningún tema pasa de 1 defecto, así que no hizo falta reverificar un tema entero (aun así los cuatro temas de normas con articulado se leyeron casi enteros).

## Estado técnico

- `python3 herramientas/validar_pack.py` sobre el pack ensamblado actual: 0 errores. `python3 -m unittest herramientas.test_packs`: 24 pruebas OK.
- Los cinco borradores de este lote no dan ningún error en `montar_pack.py`. El montaje completo no se pudo escribir hoy porque otras tarjetas de la segunda pasada tienen aún a medias otros temas (esp-09 con `src` fuera de `sources`, esp-29 con opciones «todas/ninguna de las anteriores»). Por eso no he tocado ni commiteado `app/packs/oposicion-fp2.json`; hay que volver a montarlo cuando acaben esas tarjetas.
- Commit de los borradores: ver `git log` («Segunda pasada B4»).
