# Resumen de la segunda pasada B2 (Específico 8, 10, 11, 12 y 14)

Fecha: 23-12-2026. Segundo verificador independiente de los informes de `luna`
(primera pasada hecha por otro perfil). Fuentes oficiales primarias leídas ahora,
texto completo y no solo extractos:

- BOE consolidado en XML: REBT (RD 842/2002, BOE-A-2002-18099, ITC-BT-01, 09, 18, 19 y 28), RD 1890/2008 (BOE-A-2008-18634), RD 106/2008 (BOE-A-2008-2387), RD 355/2024 (BOE-A-2024-7258), RD 3/2023 (BOE-A-2023-628) y RD 2032/2009 (BOE-A-2010-927).
- Guía técnica de aplicación del REBT, Anexo 4 (Ministerio de Industria, edición sep 03 R1) y Guía ITC-BT-09 (edición jul 2020 R2), ambas en industria.gob.es.
- Código Técnico de la Edificación, DB-HE (texto de 14 de junio de 2022) en codigotecnico.org.

No se usó ningún PDF privado, Wikipedia, blog ni IA.

## Cifras

Preguntas del banco final de estos cinco temas: **106** (e08: 21, e10: 25, e11: 20, e12: 20, e14: 20).

Estado según `luna` en el banco final:

| estado | e08 | e10 | e11 | e12 | e14 | total |
|---|---|---|---|---|---|---|
| CONFIRMADA | 2 | 3 | 0 | 11 | 8 | 24 |
| CORREGIDA | 0 | 1 | 2 | 6 | 10 | 19 |
| REFORMULADA | 3 | 5 | 1 | 3 | 2 | 14 |
| NUEVA (sustituta verificada) | 16 | 16 | 0 | 0 | 0 | 32 |
| NO VERIFICABLE, sustituida por pregunta nueva | 0 | 0 | 17 | 0 | 0 | 17 |
| PENDIENTE en el banco | 0 | 0 | 0 | 0 | 0 | 0 |
| **Total** | 21 | 25 | 20 | 20 | 20 | **106** |

Segunda pasada comprobada: **106 de 106**. Se pedía releer todas las CORREGIDA, REFORMULADA,
NO VERIFICABLE y PENDIENTE (19 + 14 + 17 = 50) y el 25 % de las CONFIRMADAS (mínimo 5 por tema).
Como cada tema tiene pocas CONFIRMADAS y el texto oficial ya estaba descargado, se comprobaron
también las 24 CONFIRMADAS y las 32 NUEVAS. Se contrastó con el texto oficial la respuesta
correcta, el apartado citado y que ningún distractor fuera también cierto.

## Desacuerdos con `luna` y cómo se resolvieron

1. **e11-q08 (RD 106/2008, art. 21): luna se equivocó.** Citaba «o a gestores de residuos
   debidamente registrados», y la opción correcta decía «puntos de recogida selectiva,
   comercios vendedores o gestores registrados». El art. 21 solo dice: «en los puntos de
   recogida selectiva, o en los correspondientes establecimientos de los distribuidores o
   vendedores». Los «gestores registrados» no aparecen. Se corrigió la opción correcta, la
   explicación, la línea equivalente de la guía y la fila del informe `esp-11.md`.
2. **e10-q17 (DB-HE 3.4), PENDIENTE de luna.** Luna no pudo leer las condiciones que acompañan a
   T(Aw/A) > 0,11. Están en el texto: a) ángulo θ > 65º en cerramientos al exterior; b) y c)
   patios o atrios con anchura mayor que cierta relación con su altura. La respuesta «menos de
   5 metros» era correcta; se completó la explicación.
3. **Mejoras de redacción (la respuesta correcta no cambia, no son errores de contenido):**
   - e08-q10: las cuatro opciones estaban en infinitivo y el enunciado pregunta por un
     «estado»; ahora son participios («desconectado de…», «conectado a…»).
   - e10-q08: «reduce las pérdidas de luz» no está en el texto oficial; el enunciado ahora pide
     una tarea que comprende el plan de mantenimiento (art. 12.3).
   - e14-q17: el enunciado era vago («qué debe garantizarse») y ahora cita el RD 3/2023 y el
     grifo de uso habitual (art. 7.1.a).

En el resto no hay desacuerdo de contenido: coinciden respuesta correcta y fuente.
Una nota: el esp-08 ya traía cambios sin confirmar de otro trabajo (q05, q08, q09, q10, q11,
q21). Los comprobé contra la Guía Anexo 4 y el REBT y son correctos, así que entran en el commit.

## Preguntas eliminadas

Ninguna en esta pasada. Las eliminaciones ya estaban hechas por `luna` en la primera pasada
(15 antiguas en e08, 11 antiguas en e10) y no las he reabierto.

## Tasa de error en la muestra de CONFIRMADAS

- CONFIRMADAS comprobadas: 24 de 24 (e08: 2, e10: 3, e11: 0, e12: 11, e14: 8).
- Errores de contenido encontrados: **0**. Tasa: 0 %.
- Ningún tema pasa de 1 error en CONFIRMADAS, así que no hacía falta reverificar un tema entero
  (se hizo igualmente porque se comprobaron todas).
- Errores de contenido en el total de 106 preguntas: **1** (e11-q08), 0,9 %. Venía de una pregunta
  NO VERIFICABLE sustituida por otra nueva, no de las CONFIRMADAS.

## Avisos

- **e11 pierde contenido de SAI y baterías de plomo.** Ni el RD 106/2008 ni el REBT hablan de SAI,
  rectificador/inversor ni tipos de batería por uso. Si el temario los pide, hace falta una fuente
  oficial abierta; hoy no hay. El tema queda en pilas (RD 106/2008) y servicios de seguridad
  (ITC-BT-28).
- **e08 y e10:** parte del tema original (instrumentos de medida, DALI, PWM, 1-10 V) quedó sin
  preguntas por no tener fuente oficial. Mismo motivo y misma solución.
- **e10-q25:** el IP 23 viene de la Guía ITC-BT-09, que no es vinculante. El REBT solo exige
  clase I o II. La pregunta lo dice en la explicación.
- **Montaje del pack:** `python3 herramientas/montar_pack.py` no se pudo completar al final porque
  falla por errores de otros temas (e09: fuente `Real Decreto 2032/2009, anexo, cap. II…` sin
  declarar; e29: opciones «todas las anteriores»), de otras tarjetas en curso. Ningún error es de
  e08, e10, e11, e12 ni e14. `validar_pack.py` sobre el pack existente da 0 errores y
  `python3 -m unittest herramientas.test_packs` pasa (24 tests). `app/packs/oposicion-fp2.json`
  no lo he tocado ni incluido en mis commits.
