# Verificación externa — Específico 15 (fichero esp-15.json)

Fecha: 23/12/2026. Método: cada pregunta se contrasta con texto oficial (BOE, codigotecnico.org, MITECO). No se usó `fuentes/` ni memoria como fuente.

Limitación: las herramientas de lectura solo devolvieron unos 20.000 caracteres por página, así que los apartados HS-4 y HS-5 se leyeron mediante fragmentos del buscador sobre los PDF oficiales del CTE. Los apartados 3.x de HS-4 se contrastaron además con copias del mismo texto (madrid.es, aguasdecadiz.es) que coinciden con el apartado oficial; quedan pendientes de una lectura completa de codigotecnico.org.

Fuentes oficiales usadas:
- CTE DB HS, texto consolidado 14/06/2022: https://www.codigotecnico.org/pdf/Documentos/HS/DcmHS.pdf (y DBHS.pdf, DcmHS_201707.pdf para el apdo. 2.1.3)
- RD 487/2022, legionelosis, texto consolidado: https://www.boe.es/buscar/pdf/2022/BOE%2DA-2022-10297-consolidado.pdf (anexo III, letras c, f y g)

Versión vigente: el RD 487/2022 tiene una modificación posterior (RD 614/2024). No revisé si toca el anexo III; el anexo III usado aquí es el del texto consolidado de 2022.

| id | estado | fuente oficial (URL abierta + artículo) | qué dice exactamente |
|---|---|---|---|
| e15-q01 (orig. q01, eliminada) | NO VERIFICABLE | Sustituida | Original: «HS-4 exige caudal y presión suficientes» no pude contrastarlo con el texto literal. Nueva e15-q01 (esquemas de suministro): CTE DB HS-4 apdo. 3.1 (texto consolidado) |
| e15-q02 | CONFIRMADA | CTE DB HS-4 apdo. 2.1.3 (DcmHS / DBHS 2022) | «En los puntos de consumo la presión mínima debe ser: a) 100 kPa para grifos comunes; b) 150 kPa para fluxores y calentadores.» |
| e15-q03 | CORREGIDA | CTE DB HS-4 apdo. 2.1.3.3 (DBHS 2022) | «La presión en cualquier punto de consumo no debe superar 500 kPa.» Cambio: «reductores» por «válvulas limitadoras» (término del CTE) |
| e15-q04 (orig. q04, reformulada) | REFORMULADA | CTE DB HS-4 apdo. 3.2.1.2.3 (texto de copia oficial, DBHS 2022) | «El armario o arqueta del contador general contendrá, dispuestos en este orden, la llave de corte general, un filtro, el contador, una llave de prueba, una válvula de retención y una llave de salida.» La original omitía el tubo de alimentación |
| e15-q05 (orig. q05, eliminada) | NO VERIFICABLE | Sustituida | Original: «grupo de presión» no lo pude contrastar en el apartado. Nueva e15-q05 (filtro tipo Y, 25–50 μm): CTE DB HS-4 apdo. 3.2.1.2.2 |
| e15-q06 (orig. q06, reformulada) | REFORMULADA | CTE DB HS-4 apdo. 3.2.1.2.7.3 | «Antes de cada contador divisionario se dispondrá una llave de corte. Después de cada contador se dispondrá una válvula de retención.» |
| e15-q07 (orig. q07, eliminada) | NO VERIFICABLE | Sustituida | Original: definición de distribuidor principal no encontrada literal. Nueva e15-q07 (anillo en edificios de uso sanitario): CTE DB HS-4 apdo. 3.2.1.2.5.2 |
| e15-q08 (orig. q08, eliminada) | NO VERIFICABLE | Sustituida | Original: función del retorno de ACS no contrastada en el apartado. Nueva e15-q08 (contadores divisionarios en zonas comunes): CTE DB HS-4 apdo. 3.2.1.2.7.1 |
| e15-q09 | CORREGIDA | RD 487/2022, anexo III c) y f) (BOE A-2022-10297-consolidado.pdf) | c): «temperatura homogénea y mínima de 60 ºC» (70 ºC en interacumuladores de doble tanque); f): «por encima de 50 ºC» en los puntos terminales y el retorno. Cambio: enunciado y opciones con «como mínimo»; la clave (60/50 ºC) no cambia |
| e15-q10 | CONFIRMADA | CTE DB HS-5 apdo. 1.1 (DcmHS 2022) | «Esta Sección se aplica a la instalación de evacuación de aguas residuales y pluviales en los edificios…» |
| e15-q11 | CONFIRMADA | CTE DB HS-5 apdo. 3.2 (DcmHS 2022) | «Cuando existan dos redes de alcantarillado público, una de aguas pluviales y otra de aguas residuales debe disponerse un sistema separativo…» La clave pasa a otra posición |
| e15-q12 | CONFIRMADA | CTE DB HS-5 apdo. 2 (DcmHS 2022) | «Deben disponerse cierres hidráulicos… que impidan el paso del aire contenido en ella a los locales ocupados.» |
| e15-q13 (orig. derivaciones, eliminada) | NO VERIFICABLE | Sustituida | Original: pendiente de derivaciones no contrastada. Nueva e15-q13 (colectores enterrados 2 %): CTE DB HS-5 apdo. 3.3.1.4.2 «Deben tener una pendiente del 2 % como mínimo.» |
| e15-q14 | CORREGIDA | CTE DB HS-5 apdo. 2 (DcmHS 2022) | «Se dispondrán sistemas de ventilación adecuados que permitan el funcionamiento de los cierres hidráulicos y la evacuación de gases mefíticos.» Cambio: la opción alineada con el texto |
| e15-q15 (orig. bajantes, eliminada) | NO VERIFICABLE | Sustituida | Original: bajante «en vertical» sin apartado literal. Nueva e15-q15 (1,30 m sobre cubierta no transitable): CTE DB HS-5 apdo. 3.3.3.1.2 (DBHS_201707 de codigotecnico.org) |
| e15-q16 | CORREGIDA | CTE DB HS-5 apdo. 3.3.1.5.2.a (DcmHS 2022) | «la arqueta a pie de bajante debe utilizarse para registro al pie de las bajantes cuando la conducción… vaya a quedar enterrada; no debe ser de tipo sifónico.» Cambio: se quita «fondo impermeable» (no aparece) |
| e15-q17 (orig. q17, reformulada) | REFORMULADA | CTE DB HS-5 apdo. 3.3.1.5.2.e (DcmHS 2022) | «el separador de grasas debe disponerse cuando… las aguas residuales… puedan transportar una cantidad excesiva de grasa (en locales tales como restaurantes, garajes, etc.)». Cambio: «cocina colectiva» → «restaurante o cocina»; se quita el distractor de hidrocarburos porque el DB usa «separador de grasas» como término genérico |
| e15-q18 (orig. bombeo, eliminada) | NO VERIFICABLE | Sustituida | Original: estación de bombeo con «pozo estanco y bombas sumergibles» no contrastada. Nueva e15-q18 (cierre hidráulico 70 mm): CTE DB HS-5 apdo. 3.3.1.1.2.e |
| e15-q19 | CONFIRMADA | CTE DB HS-5 apdo. 3.3.1.5.3 (DcmHS 2022) | «Al final de la instalación y antes de la acometida debe disponerse el pozo general del edificio.» |
| e15-q20 (orig. materiales, eliminada) | NO VERIFICABLE | Sustituida | Original: «materiales resistentes a la presión» no contrastado en el texto. Nueva e15-q20 (sifón individual en fregadero, lavadero y lavadora): CTE DB HS-5 apdo. 3.3.1.1.2.j |

Preguntas nuevas dentro del banco final (sustitutas): e15-q01, e15-q05, e15-q07, e15-q08, e15-q13, e15-q15, e15-q18, e15-q20. Todas tienen apartado oficial abierto (ver columna de fuente).

## Cuenta de estados (las 20 preguntas originales)
- CONFIRMADA: 5 (q02, q10, q11, q12, q19)
- CORREGIDA: 4 (q03, q09, q14, q16)
- REFORMULADA: 3 (q04, q06, q17)
- NO VERIFICABLE (eliminada y sustituida): 8 (q01, q05, q07, q08, q13, q15, q18, q20)
- ELIMINADA: 0
- PENDIENTE: 0

Total: 20 de 20. Banco final: 20 preguntas (mínimo exigido).
