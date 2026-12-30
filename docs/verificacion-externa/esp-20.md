# Verificación externa — Específico 20 (esp-20)

Temas: bienestar térmico, confort, psicrometría y calidad del aire interior (RITE, INSST).

Fuentes oficiales abiertas y leídas en esta ejecución:

- Reglamento de Instalaciones Térmicas en los Edificios (RITE), RD 1027/2007, texto consolidado del BOE (BOE-A-2007-15820), descargado con la API de datos abiertos: `https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/BOE-A-2007-15820/texto`. Incluye las modificaciones del RD 178/2021 (vigencia desde 1 de julio de 2021). El XML consolidado repite el articulado en varias versiones; se usó la última, que contiene la redacción vigente de IT 1.1.4.1.2 (PPD «menor al 10 %») y de las tablas IDA, CO2 y filtración.
- INSST, NTP 0779 «Bienestar térmico: criterios de diseño para ambientes térmicos confortables» (2007): `https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/22-serie-ntp-numeros-751-a-785-ano-2007/nota-tecnica-de-prevencion-ntp-779`.
- INSST, página «Ambiente térmico» (apartado «Información básica»): `https://www.insst.es/materias/riesgos/riesgos-fisicos/ambiente-termico`.

No se pudo acceder a las normas UNE-EN ISO 7730 ni UNE-EN ISO 16890 (AENOR, de pago). Las preguntas que dependían solo de esas normas, o de psicrometría sin fuente oficial abierta, se han eliminado. No se usó ninguna otra fuente.

Vigencia: se comprobó el texto consolidado del RITE que consta como vigente (última modificación 02/08/2022 en la ficha del BOE, con las modificaciones del RD 178/2021 ya incorporadas).

## Tabla de estado

| id | estado | fuente oficial (URL abierta + artículo) | qué dice exactamente |
|---|---|---|---|
| e20-q03 | CONFIRMADA (explicación ajustada) | INSST, página «Ambiente térmico» (información básica); RITE, IT 1.1.4.1.2 | INSST: «Tipo de indumentaria… Se expresa en “clo”, donde 1 clo = 0,155 ºC·m2/W». RITE: 0,5 clo en verano y 1 clo en invierno. Distractor 3 (calor latente) no figura en la fuente, pero es falso como definición de clo. |
| e20-q04 | REFORMULADA | NTP 0779 (INSST), apartado 1 | «la combinación de las seis variables… la temperatura del aire, la temperatura radiante media, la humedad relativa, la velocidad del aire, la actividad metabólica y el aislamiento del vestido». La pregunta original hablaba de «factores» sin lista cerrada. |
| e20-q06 | CONFIRMADA | RITE, IT 1.1.4.1.2, tabla 1.4.1.1 | Verano: temperatura operativa 23…25; humedad relativa 45…60 %. |
| e20-q07 | CONFIRMADA | RITE, IT 1.1.4.1.2, tabla 1.4.1.1 | Invierno: temperatura operativa 21…23; humedad relativa 40…50 %. |
| e20-q08 | CONFIRMADA | RITE, IT 1.1.4.1.2, apartado 1.a | «Para el dimensionamiento de los sistemas de calefacción… 21 ºC. Para los sistemas de refrigeración… 25 ºC.» |
| e20-q09 | CONFIRMADA (cita ajustada) | NTP 0779, apartado 2; RITE, IT 1.1.4.1.2.a | NTP: el PPD «permite predecir de forma cuantitativa el porcentaje de insatisfechos». RITE: PPD «menor al 10 %». Se citan la NTP y el RITE. |
| e20-q20 | CORREGIDA (opción) | RITE, IT 1.1.4.2.4, apartado 4 | «Se emplearán prefiltros para mantener limpios los componentes… así como para alargar la vida útil de los filtros finales.» La opción anterior («retener las partículas gruesas») no aparece en el texto y se sustituyó. |
| e20-q21 | NUEVA (verificada) | INSST, página «Ambiente térmico», «Información básica» | «Esta temperatura interna sólo puede ser mantenida constante si existe un equilibrio entre el calor producido por el organismo y el calor que se cede al ambiente. Este equilibrio es lo que se denomina balance térmico.» |
| e20-q22 | NUEVA (verificada) | INSST, página «Ambiente térmico» | Actividad física (M): «Se expresa en vatios (W) o en vatios por metro cuadrado (W/m2) si se refiere a la superficie corporal.» |
| e20-q23 | NUEVA (verificada) | INSST, página «Ambiente térmico» | Humedad relativa: «Se mide con un psicrómetro. Se expresa en tanto por ciento (%).» |
| e20-q24 | NUEVA (verificada) | INSST, página «Ambiente térmico» | Velocidad del aire: «Se mide con un anemómetro o con un velómetro. Se expresa en metros por segundo (m/s).» |
| e20-q25 | NUEVA (verificada) | INSST, página «Ambiente térmico» | Temperatura radiante media: «Se mide directamente con radiómetros o, de forma indirecta, a partir de la temperatura de globo.» |
| e20-q26 | NUEVA (verificada) | RITE, IT 1.1.4.2.3, método A, tabla 1.4.2.1 | «Caudales de aire exterior, en dm3/s por persona»: IDA 1 = 20; IDA 2 = 12,5; IDA 3 = 8; IDA 4 = 5. |
| e20-q27 | NUEVA (verificada) | RITE, IT 1.1.4.2.3, método C, tabla 1.4.2.3 | «Concentración de CO2 en los locales» (por encima del exterior): IDA 1 = 350; IDA 2 = 500; IDA 3 = 800; IDA 4 = 1.200 ppm. |
| e20-q28 | NUEVA (verificada) | RITE, IT 1.1.4.2.2 | IDA 1 (aire de óptima calidad): hospitales, clínicas, laboratorios y guarderías. |
| e20-q29 | NUEVA (verificada) | RITE, IT 1.1.4.2.4, tabla 1.4.2.5 | Fila ODA 1, columna IDA 1: F9. ODA 1 = aire puro que se ensucia solo temporalmente (por ejemplo, polen). |
| e20-q30 | NUEVA (verificada) | RITE, IT 1.1.4.2.4, apartado 7 | «Las secciones de filtros de la clase G4 o menor para… IDA 1, IDA 2 e IDA 3 solo se admitirán como secciones adicionales a las indicadas en la tabla 1.4.2.5.» |
| e20-q31 | NUEVA (verificada) | RITE, IT 1.1.4.2.5, apartado 3 | «Sólo el aire de categoría AE 1, exento de humo de tabaco, puede ser retornado a los locales.» |
| e20-q32 | NUEVA (verificada) | RITE, IT 1.1.4.1.2, apartado 3 | Piscinas climatizadas: «La humedad relativa del local se mantendrá siempre por debajo del 65 %, para proteger los cerramientos de la formación de condensaciones.» |
| e20-q33 | NUEVA (verificada) | RITE, IT 1.1.4.1.2, apartado 2 | «Se podrá admitir una humedad relativa del 35 % en las condiciones extremas de invierno durante cortos períodos de tiempo.» |

Preguntas originales eliminadas (sin fuente oficial abierta que las respalde). Se sustituyeron por las preguntas nuevas indicadas:

| id original | estado | motivo | sustituida por |
|---|---|---|---|
| e20-q01 | ELIMINADA | La redacción «sin sudar ni tiritar» no está en la fuente abierta. | e20-q21 |
| e20-q02 | ELIMINADA | La definición de «met» (58,2 W/m²) no aparece en fuente oficial abierta. | e20-q22 |
| e20-q05 | ELIMINADA | La composición de la temperatura operativa no aparece en fuente oficial abierta. | e20-q25 |
| e20-q10 | ELIMINADA | Definición física de humedad relativa (cociente de presiones) no encontrada en fuente oficial abierta. | e20-q23 |
| e20-q11 | ELIMINADA | Punto de rocío: no encontrado en fuente oficial abierta. | e20-q24 |
| e20-q12 | ELIMINADA | Humedad absoluta: no encontrada en fuente oficial abierta. | e20-q26 |
| e20-q13 | ELIMINADA | Calor sensible frente a latente: no encontrado en fuente oficial abierta. | e20-q27 |
| e20-q14 | ELIMINADA | Enfriamiento evaporativo adiabático: no encontrado en fuente oficial abierta. | e20-q28 |
| e20-q15 | ELIMINADA | Calor latente frente a sensible: no encontrado en fuente oficial abierta. | e20-q29 |
| e20-q16 | ELIMINADA | Clases ISO 16890: la norma no es accesible y el RITE solo cita su título. | e20-q30 |
| e20-q17 | ELIMINADA | Umbral del 50 % para clases ePM: norma ISO 16890 no accesible. | e20-q31 |
| e20-q18 | ELIMINADA | Efecto del polvo sobre la pérdida de carga: no encontrado en fuente oficial abierta. | e20-q32 |
| e20-q19 | ELIMINADA | Efecto de calentar aire sin variar su vapor: no encontrado en fuente oficial abierta. | e20-q33 |

## Cuenta por estado (banco final: 20 preguntas)

- CONFIRMADA: 5 (e20-q03, q06, q07, q08, q09)
- CORREGIDA: 1 (e20-q20, opción)
- REFORMULADA: 1 (e20-q04)
- NUEVA (verificada): 13 (e20-q21 a q33)
- ELIMINADA: 13 preguntas originales (sustituidas por las nuevas)
- NO VERIFICABLE: 0
- PENDIENTE: 0

Total del banco final: 5 + 1 + 1 + 13 = 20 preguntas.

Reparto de claves tras la revisión: 5/5/5/5 (índices 0, 1, 2 y 3).

## Notas

- El tema queda con 20 preguntas, el mínimo del encargo; no hay 35. Se podría ampliar con más preguntas del RITE o del INSST, pero en esta pasada no se hizo.
- Las cifras del RITE se leyeron en la última versión del texto consolidado (post RD 178/2021). Si el BOE publicara una nueva modificación del RITE, habría que repetir la comprobación de las tablas 1.4.1.1, 1.4.2.1, 1.4.2.3 y 1.4.2.5.
- Pendiente de la fuente de pago: UNE-EN ISO 7730 y UNE-EN ISO 16890 (AENOR). Ninguna pregunta del banco depende de ellas.
