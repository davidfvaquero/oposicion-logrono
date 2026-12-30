# Verificación externa — Específico 30 (esp-30)

Fecha de comprobación: 23-12-2026.

## Fuentes oficiales abiertas

- Guía técnica de contabilización de consumos (IDAE, Madrid, febrero de 2007; Guía ATECYR nº 6): https://www.idae.es/ Se descargó el PDF completo (56 páginas) y se leyeron los apartados 1, 2.1–2.6, 3.2–3.5.3, 4.1 y las tablas 1, 2, 3, 6 y 7.
- Real Decreto 178/2021, de 23 de marzo, por el que se modifica el RITE (Real Decreto 1027/2007): https://www.boe.es/buscar/doc.php?id=BOE-A-2021-4572. Se abrió el texto y se comprobó el artículo que modifica la IT 1.2.4.4 «Contabilización de consumos» (umbral de 70 kW para medir energía y consumo en centrales). Sirve de vigencia del umbral de 70 kW.

Vigencia: la guía es de 2007 y cita el RITE de 2007. El RITE sigue vigente, con modificaciones (RD 178/2021), y el umbral de 70 kW de contabilización de la IT 1.2.4.4 coincide con la guía. Los valores de Ke (tablas 6 y 7) son los de la guía de 2007; no encontré en la búsqueda norma posterior que los cambie, pero no hice una revisión exhaustiva de la legislación de metrología sobre contadores de gasóleo (PENDIENTE de revisión más amplia, ver nota al final).

## Tabla por pregunta

| id | estado | fuente oficial (URL abierta + artículo) | qué dice exactamente |
|---|---|---|---|
| e30-q01 | CONFIRMADA | Guía IDAE 2007, apartado 1 (objeto y campo de aplicación) | «se recomienda la contabilización de consumos en todas las instalaciones térmicas de potencia superior a 70 kW». |
| e30-q02 | CONFIRMADA | Guía IDAE 2007, apartado 1 | «no debe medirse de forma instantánea… debe medirse de forma estacional… aconsejablemente durante períodos anuales». |
| e30-q03 | CONFIRMADA (cita corregida) | Guía IDAE 2007, apartado 3.5.3 (Cuca) | «El volumen de agua (Va) para producción de ACS… se obtendrá mediante las lecturas del contador de agua fría ubicado en la entrada de los acumuladores de ACS». La cita antigua (2.1) no lo decía. |
| e30-q04 | CONFIRMADA | Guía IDAE 2007, apartado 2.2, tabla 1 | Agua fría: 273,15 K (0 °C) a 303,15 K (30 °C). Agua caliente: 303,15 K (30 °C) a 363,15 K (90 °C). |
| e30-q05 | CONFIRMADA | Guía IDAE 2007, apartado 2.3 | «Si el gas circula por los contadores a una presión relativa superior a 55 mbar se deberá instalar un corrector PT». |
| e30-q06 | CORREGIDA (opción) | Guía IDAE 2007, apartado 2.3 | El volumen se corrige a «presión relativa 0 mbar, temperatura 273,15 K (0 °C)». La opción «1.013 mbar absolutos» era casi equivalente y ambigua; se cambió por «1.013 mbar relativos», que es falsa. |
| e30-q07 | CORREGIDA (opción) | Guía IDAE 2007, apartado 2.4 | «Salvo en algunas Comunidades Autónomas, no existe, a nivel nacional, ninguna norma de homologación de contadores de gasóleo». Se añadió «a nivel nacional» en la opción correcta para recoger la excepción autonómica. |
| e30-q08 | CONFIRMADA | Guía IDAE 2007, apartado 2.4 | «es necesario prever la instalación de un filtro antes del mismo». |
| e30-q09 | CONFIRMADA | Guía IDAE 2007, apartado 2.5 | Centrales de frío/calor: «estáticos (electrónicos)», «combinados (activa y reactiva)», «clase 1 activa y clase 2 reactiva (tipo 4)». |
| e30-q10 | CONFIRMADA | Guía IDAE 2007, apartado 2.5 | Semi-indirecta recomendada «en alimentación trifásica» con intensidad nominal «superior a 80 A» y «60 A en alimentación monofásica». |
| e30-q11 | CONFIRMADA | Guía IDAE 2007, apartado 2.6 | Elementos: «caudalímetro», «sonda de temperatura de impulsión», «sonda de temperatura de retorno» e «integrador». |
| e30-q12 | CONFIRMADA | Guía IDAE 2007, apartado 2.6 | «En las instalaciones de calefacción y producción de ACS se deberá ubicar en la tubería de retorno». |
| e30-q13 | CONFIRMADA | Guía IDAE 2007, apartado 2.6, tabla 2 | Caudal nominal «hasta 3.500» l/h: «3 x DN». |
| e30-q14 | CONFIRMADA | Guía IDAE 2007, apartado 2.6 | Cables de control separados de cables de tensión, «distancia mínima… de, al menos, 25 cm». |
| e30-q15 | CONFIRMADA (cita y explicación corregidas) | Guía IDAE 2007, apartado 3.3.1 y fig. 9 | «Se instalarán los contadores de energía térmica en los subsistemas… y no por generadores». El ejemplo de la guía (dos calderas con solar para calefacción y ACS) usa 4 contadores. La cita antigua (3.3) era otra sección. |
| e30-q16 | CONFIRMADA | Guía IDAE 2007, apartado 3.3 | REA = Eu / Es (energía útil entre energía suministrada). |
| e30-q17 | CONFIRMADA | Guía IDAE 2007, apartado 3.2 | REAc = REA / Ke. Con varias energías: suma de Eu entre suma de (Es × Ke). |
| e30-q18 | CONFIRMADA | Guía IDAE 2007, apartado 3.4, tabla 7 | «Electricidad convencional peninsular» = 3,1814. Gasóleo C = 1,4069 (tabla 6); valle nocturno peninsular = 2,5343; extrapeninsular = 4,8088. |
| e30-q19 | CONFIRMADA | Guía IDAE 2007, apartado 3.3.2 | «Eco = Vco × PCI», con Vco en m³ (gas) o litros (gasóleo) y PCI aportado por el suministrador. |
| e30-q20 | CORREGIDA (opción) | Guía IDAE 2007, apartado 4.1 | «La periodicidad… será, como mínimo, mensual». Para instalaciones con solar «se recomienda… de forma semanal» (recomendación, no mínimo). La opción correcta quedó en «Mensual como mínimo»; las otras opciones se reescribieron. |

## Cuenta por estado

- CONFIRMADA: 17 (e30-q01 a q05, q08 a q19; en q03 y q15 se corrigió la cita de apartado, no la clave)
- CORREGIDA: 3 (e30-q06 opción, e30-q07 opción, e30-q20 opción)
- REFORMULADA: 0
- ELIMINADA: 0
- NO VERIFICABLE: 0
- PENDIENTE: 0

El banco se mantiene con 20 preguntas. No hizo falta reponer ninguna.

## Nota

- Pendiente de revisión más amplia (no bloquea el tema): la vigencia de la exclusión de contadores de gasóleo del control metrológico estatal. La guía de 2007 es la fuente; no se encontró una norma posterior que la cambie en la búsqueda, pero no se revisó toda la normativa de metrología.
