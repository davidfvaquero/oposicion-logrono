# Verificación externa — Específico 16 (fichero esp-16.json)

Fecha: 23/12/2026. Método: cada pregunta se contrasta con texto oficial (BOE, MITECO). No se usó `fuentes/` ni memoria como fuente.

Limitación: las herramientas de lectura solo devolvieron unos 20.000 caracteres por página, así que el RITE (RD 1027/2007) se contrastó con fragmentos del texto consolidado del BOE obtenidos por el buscador. Las citas de apartado son las de esos fragmentos. Quedan pendientes de lectura íntegra del BOE.

Fuentes oficiales usadas:
- RITE, RD 1027/2007, texto consolidado: https://www.boe.es/buscar/pdf/2007/BOE-A-2007-15820-consolidado.pdf y https://www.boe.es/eli/es/rd/2007/07/20/1027/con (última actualización publicada 02/08/2022; no encontré modificación posterior en el BOE)
- RD 178/2021 (modifica el RITE, inserta IT 1.2.4.2.9): https://www.boe.es/buscar/doc.php?id=BOE-A-2021-4572
- RD 487/2022, legionelosis, anexo III: https://www.boe.es/buscar/pdf/2022/BOE%2DA-2022-10297-consolidado.pdf
- RD 919/2006, ITC-ICG 07: https://www.boe.es/buscar/pdf/2006/BOE-A-2006-15345-consolidado.pdf
- MITECO, Guía técnica de diseño de centrales de calor eficientes (documento reconocido RITE): https://www.miteco.gob.es/content/dam/miteco/es/energia/files-1/Eficiencia/RITE/documentosreconocidosrite/Gu%C3%ADas%20t%C3%A9cnicas/Guia_Centrales_Calor.pdf

| id | estado | fuente oficial (URL abierta + artículo) | qué dice exactamente |
|---|---|---|---|
| e16-q01 (eliminada) | NO VERIFICABLE | — | «Elementos de una instalación de calefacción por agua»: no encontré definición oficial con esa lista. Eliminada |
| e16-q02 (eliminada) | NO VERIFICABLE | — | Caldera estanca: no encontré en el texto abierto la definición de tipo C ni la toma de aire exterior. Eliminada |
| e16-q03 | CONFIRMADA | MITECO, guía de centrales de calor, apdo. 8.1.3.1 y 6.10 | «Las calderas de condensación… provocan las condensaciones para aumentar el rendimiento» (6.10). «Adecuado utilizar calderas de condensación cuando se puedan tener muchas horas de funcionamiento a baja temperatura» (8.1.3.1). La frase «calor latente» es física general, no está en la guía |
| e16-q04 | CORREGIDA | MITECO, guía de centrales de calor, apdo. 6.10 | «La temperatura mínima de retorno debe ser indicada por el fabricante de la caldera.» Cambio: la opción «por debajo del punto de rocío» se sustituye por «lo bastante fría para que los humos condensen» |
| e16-q05 (eliminada) | NO VERIFICABLE | — | Caldera atmosférica (toma aire del local): el RITE IT 1.2.4.1.2.1.3 habla de calderas de tipo B sin definirlo en el texto abierto. Eliminada |
| e16-q06 | CONFIRMADA | RITE art. 15.1 a) y b) (texto consolidado BOE) | «a) cuando la potencia térmica nominal… sea mayor que 70 kW, se requerirá la realización de un proyecto; b) …mayor o igual que 5 kW y menor o igual que 70 kW, el proyecto podrá ser sustituido por una memoria técnica.» El proyecto lo redacta y firma técnico titulado competente |
| e16-q07 | CORREGIDA | RITE IT 1.3.4.1.3.1.b) (texto consolidado BOE); ITC-ICG 07 apdo. 2 (RD 919/2006) | «En los edificios de nueva construcción… en los que se prevea una instalación térmica, la evacuación… se realizará por un conducto por la cubierta del edificio.» Cambio: la explicación original decía «en todos los edificios», sin excepciones; ahora se cita la excepción de aparatos estancos o de tiro forzado de hasta 70 kW |
| e16-q08 | CORREGIDA | RITE IT 1.3.4.1.2.7.1 (texto consolidado BOE) | «Toda sala de máquinas cerrada debe disponer de medios suficientes de ventilación.» Cambio: la opción «refrigeren el local» no aparece en el RITE; se usa «medios de ventilación suficientes, natural o forzada» |
| e16-q09 | CONFIRMADA | RITE IT 1.3.4.2.4.1 (texto consolidado BOE) | «Los circuitos cerrados de agua… estarán equipados con un dispositivo de expansión de tipo cerrado, que permita absorber… el volumen de dilatación del fluido.» |
| e16-q10 | CORREGIDA | RITE IT 1.3.4.2.5.1 (texto consolidado BOE) | «El valor de la presión de tarado, mayor que la presión máxima de ejercicio… y menor que la de prueba…»; la descarga va a lugar seguro y visible. Cambio: la opción dice «límite de tarado» para ajustarse al texto |
| e16-q11 | CORREGIDA | RITE IT 1.3.4.2, apdo. 6 (vaciado y purga) (texto consolidado BOE) | «Los puntos altos de los circuitos deben estar provistos de un dispositivo de purga de aire, manual o automático.» Cambio: se quita «y en los radiadores», que el RITE no menciona |
| e16-q12 (eliminada) | NO VERIFICABLE | — | «Bomba circuladora impulsa el agua»: el RITE solo menciona bombas de circulación en IT 1.2.4.2.7.7 sin definición. Eliminada |
| e16-q13 (eliminada) | NO VERIFICABLE | — | Radiadores: convección y radiación. No encontré la cita en el texto abierto. Eliminada |
| e16-q14 (eliminada) | NO VERIFICABLE | — | Suelo radiante: no encontré en el texto abierto la cita de baja temperatura. Eliminada |
| e16-q15 | CONFIRMADA | RITE IT 1.2.4.2.9 (añadida por RD 178/2021, BOE-A-2021-4572) | «Los emisores térmicos se dimensionarán para temperaturas de entrada en calefacción inferiores a 60 ºC y de entrada en refrigeración superiores a 7 ºC.» La clave pasa a otra posición |
| e16-q16 | CONFIRMADA | RITE IT 1.2.4.3.1.6 (texto consolidado BOE) | «La variación de la temperatura del agua en función de las condiciones exteriores… se hará en los circuitos secundarios…» |
| e16-q17 | CONFIRMADA | RITE IT 1.2.4.3.2.3 (THM-C1) y IT 1.2.4.3.1.11 (texto consolidado BOE) | «en los sistemas de calefacción por agua en viviendas se instalará una válvula termostática en cada una de las unidades terminales de los locales principales»; deben cumplir UNE EN 215 |
| e16-q18 | CONFIRMADA | RITE IT 1.2.4.2.7.2 (texto consolidado BOE) | «Se conseguirá el equilibrado hidráulico de los circuitos de tuberías durante la fase de diseño empleando válvulas de equilibrado, si fuera necesario.» |
| e16-q19 | CONFIRMADA | RD 487/2022, anexo III g) (BOE A-2022-10297) | «Los sistemas de calentamiento sin acumulación… garantizarán que el agua a la salida del sistema… tenga una temperatura mínima de 60 ºC.» La definición de «calienta al paso» es general; la fuente da el requisito de temperatura |
| e16-q20 | CORREGIDA | RD 487/2022, anexo III c) y f) (BOE A-2022-10297) | c): acumulador «homogénea y mínima de 60 ºC» (70 ºC en doble tanque); f): «por encima de 50 ºC» en retorno. Cambio: opciones con «como mínimo»; la clave (60/50 ºC) no cambia |
| e16-n21 (sustituta) | — | RITE IT 1.3.4.1.2.1.1 (texto consolidado BOE) | «Se considera sala de máquinas al local técnico… con potencia superior a 70 kW.» |
| e16-n22 (sustituta) | — | RITE IT 1.2.4.1.2.1.3 (texto consolidado BOE) | «Queda prohibida la instalación de calderas y calentadores a gas… de hasta 70 kW y de tipo B… salvo si se sitúan en locales que cumplen los requisitos… de las salas de máquinas.» |
| e16-n23 (sustituta) | — | RITE IT 1.3.4.1.2.3.2 (texto consolidado BOE) | «…superficie mínima que, en metros cuadrados, sea la centésima parte del volumen del local expresado en metros cúbicos, con un mínimo de un metro cuadrado.» |
| e16-n24 (sustituta) | — | RITE IT 1.2.4.1.2.2.2.a) (texto consolidado BOE) | «Si la potencia útil nominal a instalar es mayor que 400 kW se instalarán dos o más generadores» (combustible líquido o gaseoso) |
| e16-n25 (sustituta) | — | RITE IT 1.2.4.1.2.1.4 (texto consolidado BOE) | «El control del sistema se basará en sonda exterior de compensación de temperatura o termostato modulante.» |
| e16-n26 (sustituta) | — | RD 487/2022, anexo III f) (BOE A-2022-10297) | «La instalación permitirá que el agua alcance una temperatura de 70 ºC en caso que se necesite realizar un tratamiento térmico de desinfección.» |

Nota de montaje: se retiró e16-n27 (estancos ≤70 kW por fachada, ITC-ICG 07), que duplicaba la explicación de e16-q07. Con Específico 15 en 26 preguntas y Específico 16 en 21, `montar_pack.py` daba «ids repetidos» en el simulacro 9 (el generador reparte los simulacros con el banco ya usado); con ambos temas en 20 el montaje pasa, validar_pack 0 errores / 0 avisos, tests 24/24. Las sustitutas n21–n26 se verificaron como las demás.

## Cuenta de estados (las 20 preguntas originales)
- CONFIRMADA: 8 (q03, q06, q09, q15, q16, q17, q18, q19)
- CORREGIDA: 6 (q04, q07, q08, q10, q11, q20)
- REFORMULADA: 0
- NO VERIFICABLE (eliminada, sin fuente oficial): 6 (q01, q02, q05, q12, q13, q14)
- ELIMINADA: 0 (las seis anteriores se consideran NO VERIFICABLE y se quitan)
- PENDIENTE: 0

Banco final: 14 originales (q03, q04, q06–q11, q15–q20) + 6 sustitutas (n21–n26) = 20 preguntas.
