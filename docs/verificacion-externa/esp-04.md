# Verificación externa — Específico 4 (esp-04)

Fuentes oficiales usadas (abiertas hoy):
- Real Decreto 244/2019, autoconsumo de energía eléctrica, texto consolidado BOE, última actualización 27/11/2026: https://www.boe.es/buscar/act.php?id=BOE-A-2019-5089 (BOE-A-2019-5089). Artículos 3.d, 3.h, 3.k, 4.1.a y 4.2.a.
- Real Decreto 1699/2011, conexión a red de instalaciones de pequeña potencia, texto consolidado BOE, última actualización 27/11/2026: https://www.boe.es/buscar/act.php?id=BOE-A-2011-19242 (BOE-A-2011-19242). Artículos 2.1, 9.1, 12.2, 12.3 y 12.4.
- Real Decreto 842/2002 (REBT), ITC-BT-40 y ITC-BT-18, texto consolidado BOE: https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099. Aviso: la página indica «Última actualización publicada el 03/09/2025».

Motivo del cambio: el borrador anterior usaba como fuente un manual profesional (COIT) que no es fuente oficial. Sus preguntas de tecnología fotovoltaica (célula, eficiencia, orientación, mantenimiento) no pude respaldarlas con norma oficial. Por eso se sustituyeron por preguntas sobre autoconsumo, conexión a red y puesta a tierra que sí están en el BOE. Los ids se conservan.

| id | estado | fuente oficial (URL abierta + artículo) | qué dice exactamente |
|---|---|---|---|
| e04-q01 | NO VERIFICABLE → sustituida (antes: efecto fotovoltaico de la célula, manual) | BOE-A-2019-5089, RD 244/2019 art. 4.1.a | «En estas modalidades se deberá instalar un mecanismo antivertido que impida la inyección de energía excedentaria a la red». |
| e04-q02 | NO VERIFICABLE → sustituida (antes: tensión y corriente de célula, manual) | BOE-A-2019-5089, art. 3.d | Instalación aislada: «no existe en ningún momento capacidad física de conexión eléctrica con la red». Las desconectadas con interruptor no son aisladas. |
| e04-q03 | NO VERIFICABLE → sustituida (antes: familias de células, manual) | BOE-A-2019-5089, art. 3.h | «En el caso de instalaciones fotovoltaicas, la potencia instalada será la potencia máxima del inversor o… la suma de las potencias máximas de los inversores». |
| e04-q04 | NO VERIFICABLE → sustituida (antes: eficiencia de células, manual) | BOE-A-2019-5089, art. 4.2.a.ii | La modalidad con excedentes acogida a compensación exige que «la potencia total de las instalaciones de producción asociadas no sea superior a 100 kW». |
| e04-q05 | NO VERIFICABLE → sustituida (antes: asociación en serie, manual) | BOE-A-2011-19242, RD 1699/2011 art. 2.1 | Ámbito: potencia no superior a 100 kW, en líneas de tensión no superior a 1 kV. |
| e04-q06 | NO VERIFICABLE → sustituida (antes: diodo de paso, manual) | BOE-A-2011-19242, art. 9.1 | Conexión abreviada: «instalaciones de potencia no superior a 10 kW». |
| e04-q07 | NO VERIFICABLE → sustituida (antes: fusibles y diodos de bloqueo, manual) | BOE-A-2011-19242, art. 12.2 | «Si la potencia nominal… es superior a 15 kW, la conexión… será trifásica». |
| e04-q08 | NO VERIFICABLE → sustituida (antes: función del inversor, manual) | BOE-A-2011-19242, art. 12.4 | Factor de potencia «superior a 0,98 cuando la instalación trabaje a potencias superiores al 25 por ciento». Hay excepciones del Reglamento (UE) 2016/631, que la pregunta no contempla. |
| e04-q09 | REFORMULADA (antes: protección antiisla, sin fuente oficial) | BOE-A-2002-18099, ITC-BT-40 apt. 4.3 | Los dispositivos deben «impedir el funcionamiento en isla de dicha red de distribución» y limitar la inyección de corriente continua y las sobretensiones. |
| e04-q10 | NO VERIFICABLE → sustituida (antes: condiciones STC, sin fuente oficial) | BOE-A-2002-18099, ITC-BT-40 apt. 8.2.2 | En asistidas, con red de neutro a tierra, «el esquema de puesta a tierra será el TT». |
| e04-q11 | NO VERIFICABLE → sustituida (antes: pérdida de potencia por temperatura, manual) | BOE-A-2002-18099, ITC-BT-40 apt. 4.2 | Solo pueden hacer transferencia de carga sin corte «los generadores de potencia superior a 100 kVA». |
| e04-q12 | NO VERIFICABLE → sustituida (antes: orientación óptima, manual) | BOE-A-2002-18099, ITC-BT-40 apt. 4.2 | «No se podrá mantener la interconexión más de 5 segundos». |
| e04-q13 | NO VERIFICABLE → sustituida (antes: sombras parciales, manual) | BOE-A-2002-18099, ITC-BT-40 apt. 4.3.4 | Con generadores asíncronos, «el factor de potencia de la instalación no será inferior a 0,86 a la potencia nominal». |
| e04-q14 | NO VERIFICABLE → sustituida (antes: limpieza de módulos, manual) | BOE-A-2002-18099, ITC-BT-40 apt. 5 | Cables para «una intensidad no inferior al 125% de la máxima intensidad del generador». |
| e04-q15 | NO VERIFICABLE → sustituida (antes: inversor menos fiable, manual) | BOE-A-2002-18099, ITC-BT-40 apt. 4.3 | Diferencial tipo A «de 30 mA en instalaciones de viviendas». |
| e04-q16 | NO VERIFICABLE → sustituida (antes: elementos críticos en aisladas, manual) | BOE-A-2002-18099, ITC-BT-40 apt. 4.3 | Generadores sin excedentes «de potencia instalada superior a 800 VA» van por circuito independiente y dedicado. |
| e04-q17 | NO VERIFICABLE → sustituida (antes: contador bidireccional, manual) | BOE-A-2002-18099, ITC-BT-40 apt. 7 | Mínima tensión: actúa en menos de 0,5 s «cuando la tensión llegue al 85% de su valor asignado». |
| e04-q18 | REFORMULADA (antes: ITC-BT-18 fija la puesta a tierra; tenía dos respuestas correctas porque la ITC-BT-40 también la regula) | BOE-A-2002-18099, ITC-BT-40 apt. 8 | «Las centrales de instalaciones generadoras deberán estar provistas de sistemas de puesta a tierra…». La ITC-BT-18 es la norma general. |
| e04-q19 | NO VERIFICABLE → sustituida (antes: apagón sin respaldo, manual) | BOE-A-2011-19242, RD 1699/2011 art. 12.3 | La contribución de los generadores a la variación de tensión «no debe ser superior al 2,5 por ciento de la tensión nominal». |
| e04-q20 | NO VERIFICABLE → sustituida (antes: dos tipos de instalación, manual) | BOE-A-2002-18099, ITC-BT-18 apt. 10 | Toma de tierra independiente si, circulando la máxima corriente de defecto por una, «la otra no alcance… una tensión superior a 50 V». |

## Cuenta por estado

- CONFIRMADA: 0
- CORREGIDA: 0
- REFORMULADA: 2 (e04-q09, q18)
- ELIMINADA: 0
- NO VERIFICABLE (sustituida por pregunta nueva verificada): 18 (e04-q01 a q08, q10 a q17, q19, q20)
- PENDIENTE: 0

Total: 20 preguntas en el tema. Es el mínimo exigido.

## Pendiente y limitaciones

- El contenido técnico de fotovoltaica (célula, eficiencia, mantenimiento, orientación) ya no está en el tema. Para recuperarlo hace falta una fuente oficial, por ejemplo los pliegos del IDAE. No lo busqué todavía.
- El banco de este tema queda justo en el mínimo de 20 preguntas. Conviene ampliarlo.
- El texto consolidado del RD 244/2019 incluye el Real Decreto 1063/2026, de 26 de noviembre. Ese real decreto cambia el artículo 3 (letras g, j y nuevas cc, dd, ee). Los artículos 3.d, 3.h, 3.k, 4.1.a y 4.2.a usados aquí no cambian en ese texto.
- Reparto de claves: 5 / 5 / 5 / 5.
