# Verificación externa: Específico 10 (esp-10.json)

Fecha de comprobación: 23/12/2026. Cada respuesta se contrasta con texto oficial abierto (BOE, Ministerio de Industria, CTE), no con apuntes, PDFs de apoyo ni respuestas de IA. Las 20 preguntas originales se revisaron una por una; 11 no tienen respaldo oficial y se eliminaron. El banco queda con 25 preguntas, todas con fuente oficial.

## Fuentes oficiales abiertas

- **Real Decreto 842/2002**, Reglamento electrotécnico para baja tensión (REBT), ITC-BT-09 «Instalaciones de alumbrado exterior». BOE-A-2002-18099. Texto consolidado, última modificación 03/09/2025. https://www.boe.es/buscar/pdf/2002/BOE-A-2002-18099-consolidado.pdf (texto completo leído: apartados 1, 3, 4, 9 y 10 de la ITC-BT-09).
- **Real Decreto 1890/2008**, Reglamento de eficiencia energética en instalaciones de alumbrado exterior y ITC-EA-01 a EA-07. BOE-A-2008-18634. En vigor (texto consolidado, última modificación 19/10/2022). https://www.boe.es/buscar/pdf/2008/BOE-A-2008-18634-consolidado.pdf (texto completo leído: arts. 2, 3, 8, 12; ITC-EA-04 apartados 2, 3, 5 y 6; ITC-EA-06 apartado 2).
- **Guía técnica de aplicación ITC-BT-09**, Ministerio de Industria, edición jul 2020, revisión 2. Documento no vinculante. https://industria.gob.es/Calidad-Industrial/seguridadindustrial/instalacionesindustriales/baja-tension/Paginas/guia-tecnica-aplicacion.aspx (leída: apartado 7.1, pág. 18, y apartado 9).
- **Documento Básico DB-HE, Ahorro de energía (CTE)**, sección HE 3 y Anejo A (Terminología). https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf y https://www.codigotecnico.org/pdf/Documentos/HE/DccHE.pdf (leídos: tabla 3.1-HE3, apartados 3.3 y 3.4, Anejo A; documento con modificaciones del RD 450/2022).

Vigencia: las tres normas están en vigor a fecha de la comprobación. La ITC-EA-04 y la ITC-BT-09 no tienen cambios posteriores que afecten a estas preguntas.

Búsqueda sin resultados: DALI, regulación 1-10 V, PWM y corte de fase no aparecen en el REBT, en el RD 1890/2008 ni en el DB-HE (búsqueda textual en los tres textos completos). Por eso esas preguntas se eliminaron.

## Resultado de las preguntas originales (20)

| id original | estado | motivo y fuente | destino |
|---|---|---|---|
| q01 | NO VERIFICABLE | Ninguna norma enumera «fuente, luminaria, circuitos y controles» como componentes del sistema. Eliminada. | e10-q01 (nueva) |
| q02 | NO VERIFICABLE | «Alumbrado inteligente» no está definido en las fuentes oficiales. Eliminada. | — |
| q03 | NO VERIFICABLE | No hay listado oficial de luminarias de interior. Eliminada. | — |
| q04 | NO VERIFICABLE | El RD 1890/2008 no lista luminarias de exterior por tipo; excluye las balizas en su art. 2.4. Eliminada. | e10-q04 (nueva) |
| q05 | REFORMULADA | Fuente: ITC-EA-06 apartado 2 (definición de fm). El enunciado ahora pide la definición oficial. | e10-q05 |
| q06 | REFORMULADA | Fuente: RD 1890/2008 art. 3, definición 17. La respuesta original («luz útil que sale al exterior») no es la definición oficial de rendimiento. | e10-q03 |
| q07 | NO VERIFICABLE | Ninguna fuente oficial cita LED como medida de eficiencia. Eliminada. | — |
| q08 | REFORMULADA | Fuente: DB-HE Anejo A (sistema de detección de presencia). | e10-q14 |
| q09 | NO VERIFICABLE | El DB-HE habla de «infrarrojos», no de PIR; no define qué detecta. Eliminada. | — |
| q10 | NO VERIFICABLE | «Atraviesa lo ligero del local» no aparece en fuente oficial. Eliminada. | — |
| q11 | NO VERIFICABLE | La fotocélula solo se cita como dispositivo de accionamiento (ITC-EA-04 apartado 5), sin esa definición. Eliminada. | — |
| q12 | REFORMULADA | Fuente: DB-HE Anejo A (sistema de aprovechamiento de la luz natural). | e10-q16 |
| q13 | REFORMULADA | Fuente: RD 1890/2008 art. 8.2 (relojes astronómicos y ciclos). | e10-q13 |
| q14 | NO VERIFICABLE | DALI no aparece en ninguna fuente oficial consultada. Eliminada. | — |
| q15 | NO VERIFICABLE | 1-10 V no aparece en ninguna fuente oficial consultada. Eliminada. | — |
| q16 | NO VERIFICABLE | PWM no aparece en ninguna fuente oficial consultada. Eliminada. | — |
| q17 | CORREGIDA | Fuente: RD 1890/2008 art. 12.3. Se quita «y difusores», que la norma no cita; la respuesta correcta sigue siendo la limpieza de luminarias. | e10-q08 |
| q18 | CONFIRMADA | Fuente: REBT ITC-BT-09 apartado 1. Misma respuesta; se corrige el nombre («ITC-BT-09» en vez de «Guía-BT-09») y la fuente. | e10-q20 |
| q19 | CONFIRMADA | Fuente: REBT ITC-BT-09 apartado 4 (300 mA y 30 Ω). Misma respuesta; fuente corregida. | e10-q21 |
| q20 | REFORMULADA | Se pregunta solo la clase I o II exigida por el REBT ITC-BT-09 apartado 9; el IP de la guía se distingue en la explicación. | e10-q25 |

## Resultado del banco final (25 preguntas)

| id | estado | fuente oficial (abierta y leída) | qué dice exactamente |
|---|---|---|---|
| e10-q01 | NUEVA | Guía ITC-BT-09 jul 2020 rev. 2, apartado 7.1 | «Una luminaria es un conjunto óptico, mecánico y eléctrico equipado para recibir una o varias lámparas» |
| e10-q02 | NUEVA | RD 1890/2008, ITC-EA-04 apartado 2 | Eficacia «superior a» 65 lm/W para alumbrado vial, específico y ornamental (40 lm/W para vigilancia y señales) |
| e10-q03 | REFORMULADA | RD 1890/2008 art. 3, definición 17 | Rendimiento de la luminaria = flujo total de la luminaria / flujo de la lámpara o lámparas instaladas |
| e10-q04 | NUEVA | RD 1890/2008, ITC-EA-04 tabla 1 | Rendimiento: luminarias ≥ 60 % (resto de alumbrados); proyectores ≥ 55 %; vial funcional ≥ 65 % |
| e10-q05 | REFORMULADA | RD 1890/2008, ITC-EA-06 apartado 2 | fm = iluminancia media en servicio / iluminancia media inicial; «siempre menor que la unidad» |
| e10-q06 | NUEVA | RD 1890/2008, ITC-EA-06 apartado 2 | fm = FDFL · FSL · FDLU (depreciación del flujo de lámparas, supervivencia de lámparas, depreciación de luminaria) |
| e10-q07 | NUEVA | RD 1890/2008, ITC-EA-06 apartado 2 | «1 año equivale a 4.000 h de funcionamiento» |
| e10-q08 | CORREGIDA | RD 1890/2008 art. 12.3 | El plan de mantenimiento comprende reposiciones masivas de lámparas, limpieza de luminarias e inspección y mediciones eléctricas |
| e10-q09 | NUEVA | RD 1890/2008 art. 12.4 | «como mínimo una vez al año» análisis de los consumos anuales |
| e10-q10 | NUEVA | RD 1890/2008, ITC-EA-04 apartado 5 | Con potencia superior a 5 kW: reloj astronómico o sistema de encendido centralizado; la fotocélula sola se admite hasta 5 kW |
| e10-q11 | NUEVA | RD 1890/2008, ITC-EA-04 apartado 6 | Los sistemas de regulación permiten disminuir el flujo «hasta un 50 %» del valor en servicio normal |
| e10-q12 | NUEVA | RD 1890/2008, ITC-EA-04 apartado 6 | Sistemas de regulación: a) balastos serie de doble nivel; b) reguladores-estabilizadores en cabecera; c) balastos electrónicos de potencia regulable |
| e10-q13 | REFORMULADA | RD 1890/2008 art. 8.2 | Relojes astronómicos programados por «ciclos diarios, semanales, mensuales o anuales» |
| e10-q14 | REFORMULADA | DB-HE Anejo A, «Sistema de detección de presencia» | Controla de forma automática el encendido y apagado según la presencia o no de personas en la zona |
| e10-q15 | NUEVA | DB-HE Anejo A, «Sistema de detección de presencia» | Cuatro tipos fundamentales: a) infrarrojos; b) acústicos por ultrasonido; c) por microondas; d) híbrido de los anteriores |
| e10-q16 | REFORMULADA | DB-HE Anejo A, «Sistema de aprovechamiento de la luz natural» | Regula de forma automática el flujo luminoso según el flujo aportado por la luz natural |
| e10-q17 | NUEVA | DB-HE 3.4 | Luminarias a «menos de 5 metros» de una ventana o bajo lucernario, cuando se cumpla T(Aw/A) > 0,11 junto con alguna de las condiciones siguientes (ver PENDIENTE) |
| e10-q18 | NUEVA | DB-HE tabla 3.1-HE3 | VEEI límite: administrativo en general 3,0; aulas y laboratorios 3,5; almacenes y aparcamientos 4,0; hostelería 8,0 |
| e10-q19 | NUEVA | DB-HE Anejo A, «VEEI» | VEEI = 100 · P / (S · Em); se expresa en W/m² por cada 100 lux |
| e10-q20 | CONFIRMADA | REBT ITC-BT-09 apartado 1 | Alumbrado exterior de autopistas, carreteras, calles, plazas, parques, jardines, pasos elevados o subterráneos y caminos |
| e10-q21 | CONFIRMADA | REBT ITC-BT-09 apartado 4 | Diferencial: como máximo 300 mA; puesta a tierra: como máximo 30 Ω. Excepciones: 500 mA con 5 Ω, o 1 A con 1 Ω |
| e10-q22 | NUEVA | REBT ITC-BT-09 apartado 3 | Potencia aparente mínima en VA «1,8 veces la potencia en vatios» de las lámparas o tubos de descarga |
| e10-q23 | NUEVA | REBT ITC-BT-09 apartado 4 | Envolvente del cuadro: «grado de protección mínima IP55 según UNE 20.324 e IK10 según UNE-EN 50.102» |
| e10-q24 | NUEVA | REBT ITC-BT-09 apartado 10 | «Como mínimo un electrodo de puesta a tierra cada 5 soportes de luminarias», y en el primero y último soporte de cada línea |
| e10-q25 | REFORMULADA | REBT ITC-BT-09 apartado 9 (clase); Guía ITC-BT-09 apartado 7.1 (IP) | Luminarias «de Clase I o de Clase II» (REBT); «grado de protección mínimo IP 23» (Guía, no vinculante) |

## Cuenta de estados

Preguntas originales (20):
- CONFIRMADA: 3 (q18, q19, q20)
- CORREGIDA: 1 (q17)
- REFORMULADA: 5 (q05, q06, q08, q12, q13)
- ELIMINADA: 0 (ninguna con estado propio; las no verificables se retiran, ver abajo)
- NO VERIFICABLE: 11 (q01, q02, q03, q04, q07, q09, q10, q11, q14, q15, q16). Todas retiradas del banco.
- Total: 20

Banco final (25):
- CONFIRMADA: 2 (e10-q20, e10-q21); e10-q25 reformulada posteriormente para separar clase e IP.
- CORREGIDA: 1 (e10-q08)
- REFORMULADA: 6 (e10-q03, e10-q05, e10-q13, e10-q14, e10-q16, e10-q25)
- NUEVA (sustitutas verificadas): 16
- Total: 25

## PENDIENTE

- e10-q17: el apartado 3.4 del DB-HE exige además «alguna de las condiciones siguientes» junto con la expresión T(Aw/A) > 0,11. No he podido leer esas condiciones completas en el texto extraído, así que la pregunta solo usa la distancia de 5 m.
- e10-q25: el IP 23 viene de la Guía ITC-BT-09, que es no vinculante. El REBT no fija el grado IP de las luminarias; la clase I o II sí es obligatoria (REBT, ITC-BT-09 apartado 9).
