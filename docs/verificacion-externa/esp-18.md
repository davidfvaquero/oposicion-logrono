# Verificación externa — Específico 18 (esp-18)

Fuentes oficiales usadas (todas de organismos públicos; no se usó `fuentes/` ni resúmenes):

- IDAE, Pliego de Condiciones Técnicas de Instalaciones de Baja Temperatura (PET-REV, enero 2009): https://www.idae.es/uploads/documentos/documentos_5654_ST_Pliego_de_Condiciones_Tecnicas_Baja_Temperatura_09_082ee24a.pdf (abierto; apdos. 1.x, 2.1 y 3.9 leídos en el extractor; apdos. 3.x y anexo VII leídos en fragmentos del mismo PDF).
- IDAE, Guía Técnica de Energía Solar Térmica (ASIT, Guías IDAE 022): https://idae.es/sites/default/files/documentos/publicaciones_idae/guiasolartermica_idae-asit_v3.0_20210111_nipo.pdf (fragmentos del PDF oficial: captadores, tubos de vacío, orientación, piscinas).
- IDAE, Impacto de la energía solar térmica en la calificación energética de edificios, apdo. 3.2.1: https://idae.es/sites/default/files/documentos/publicaciones_idae/estudios_004_impacto_solar_termica_en_cee_v2.pdf (fragmento).
- Real Decreto 732/2019 (CTE DB HE-4): https://www.boe.es/buscar/doc.php?id=BOE-A-2019-18528 (fragmentos del texto; la versión del DB-HE de 14/06/2022 en https://www.codigotecnico.org/pdf/Documentos/HE/DccHE.pdf repite el 70 %/60 % y el ámbito de 100 l/d).
- Real Decreto 1027/2007 (RITE), texto consolidado (última modificación 02/08/2022): https://boe.es/buscar/pdf/2007/BOE-A-2007-15820-consolidado.pdf (abierto en parte; IT 3.4.3 e IT 1.2.4.4 en fragmentos del mismo PDF; art. 24 leído).
- Real Decreto 487/2022 (legionelosis), texto consolidado: https://www.boe.es/buscar/act.php?id=BOE%2DA-2022-10297 (abierto en parte); anexo III, apdo. 7.c según Real Decreto 614/2024: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-13422 (fragmento).

Límite de la verificación: el extractor devuelve unos 20.000 caracteres por documento, así que los PDF largos (PCT, RITE, DB-HE) se leyeron por fragmentos de búsqueda. Donde solo hay fragmento, se indica.

Vigencia (diciembre de 2026): RITE texto consolidado de 02/08/2022; RD 487/2022 con la modificación del RD 614/2024; HE-4 según RD 732/2019 y DB-HE de 2022.

| id | estado | fuente oficial (URL abierta + artículo) | qué dice exactamente |
|---|---|---|---|
| e18-q01 | CONFIRMADA | PCT-BT 2009, apdo. 1.1 | «instalaciones solares térmicas para calentamiento de líquido». Solar térmica = calor, no electricidad. |
| e18-q02 | CONFIRMADA | PCT-BT 2009, anexo II, II.3 | Captador: «Dispositivo diseñado para absorber la radiación solar y transmitir la energía térmica así producida a un fluido de trabajo». |
| e18-q03 | CONFIRMADA | Guía ASIT, cap. 3.1.1; PCT anexo II.3 | Captador plano: cubierta transparente, absorbedor, aislamiento y carcasa. |
| e18-q04 | CORREGIDA (opciones 0 y 3) | Guía ASIT, cap. 3.1.2 y tabla 6 | «El vacío reduce las pérdidas térmicas, tanto de convección como de conducción». Tabla 6: relación apertura/bruta >0,9 en planos y <0,6 en tubos. Se redactó la correcta como «Reducen las pérdidas térmicas gracias al vacío…» y se sustituyó el distractor «más baratos». Distractor nuevo: «mayor relación apertura/bruta» (falso según tabla). Distractor «no necesitan vaso de expansión»: falso (PCT 3.5.4, todo circuito cerrado lleva expansión). |
| e18-q05 | CONFIRMADA (cita ajustada) | Guía ASIT, cap. 10 (piscinas); estudio IDAE, apdo. 3.2.1 | Captadores no vidriados: «su aplicación principal consiste en la climatización de piscinas descubiertas», no suelen superar 40 ºC. |
| e18-q06 | CONFIRMADA (cita ajustada) | PCT-BT 2009, apdo. 3.6 | «Depósitos situados por encima de la batería de captadores favorecen la circulación natural». Se corrigió el punto final del distractor 2 (solo puntuación). |
| e18-q07 | CONFIRMADA | PCT-BT 2009, apdo. 2.1 y 3.9 | Clasificación por principio de circulación: termosifón (natural) o forzada (bomba) con control diferencial. |
| e18-q08 | CONFIRMADA | PCT-BT 2009, apdo. 1.3.2.2 | «Mezclas anticongelantes… cuyo punto de congelación sea inferior a 0 °C». Protección contra heladas. |
| e18-q09 | CONFIRMADA | PCT-BT 2009, anexo VII, VII.3 | «Cuando el acumulador lleve incorporada una superficie de intercambio térmico entre el fluido primario y el agua sanitaria… se denominará interacumulador». |
| e18-q10 | CONFIRMADA | PCT-BT 2009, apdo. 3.5.4 y anexo VII.8 | Vaso cerrado: volumen «capaz de absorber la expansión completa del fluido» al calentarse. |
| e18-q11 | CONFIRMADA | PCT-BT 2009, apdo. 3.5.5 | Purga «en los puntos altos de la salida de baterías de captadores y… donde pueda quedar aire acumulado». |
| e18-q12 | CONFIRMADA (cita ajustada) | PCT-BT 2009, anexo VII, VII.7 | Válvulas de seguridad: «capaces de derivar la potencia máxima del captador… incluso en forma de vapor». |
| e18-q13 | CONFIRMADA | PCT-BT 2009, apdo. 3.9 | Control diferencial captadores–acumulación: bombas paradas con diferencia menor de 2 ºC y en marcha con mayor de 7 ºC (Guía ASIT, cap. 6.7.1, mismo criterio). |
| e18-q14 | CONFIRMADA | Guía ASIT, apartado de orientación e inclinación | «la mejor orientación… es el Sur geográfico»; desviaciones de ±45º no afectan significativamente; uso anual constante: inclinación = latitud. |
| e18-q15 | CONFIRMADA | PCT-BT 2009, apdo. 3.8 | «Para asegurar la continuidad en el abastecimiento de la demanda térmica… deben disponer de un sistema de energía auxiliar». |
| e18-q16 | CONFIRMADA (cita ajustada) | RD 732/2019, CTE DB HE-4, apdo. 3.1.1 | «cubrirá al menos el 70 % de la demanda energética anual para ACS… Esta contribución mínima podrá reducirse al 60 % cuando la demanda de ACS sea inferior a 5000 l/d». |
| e18-q17 | CORREGIDA (opción correcta) | RD 732/2019, CTE DB HE-4, apdo. 1 a) | «edificios de nueva construcción con una demanda de ACS superior a 100 l/d, calculada de acuerdo al Anejo F». Se cambió «Desde 100 litros» por «superior a 100 litros». El distractor «50 litros» corresponde al umbral de la versión anterior del DB-HE (2018), ya no vigente. |
| e18-q18 | CONFIRMADA (cita ajustada) | RD 732/2019, CTE DB HE-4, apdo. 3.1, punto 4 | SCOPdhw «superior a 2,5» si es eléctrica y «superior a 1,15» si es térmica, con ACS «no inferior a 45 ºC». |
| e18-q19 | REFORMULADA | RD 1027/2007 (RITE), IT 3.4.3 texto consolidado; IT 1.2.4.4 | El texto consolidado ya no tiene el umbral de 20 m². IT 3.4.3: «seguimiento periódico del consumo de agua caliente sanitaria y de las necesidades… y de la contribución renovable… Una vez al año… verificación del cumplimiento… HE 4». El enunciado nuevo parte de la instalación con medida de energía suministrada (IT 1.2.4.4: más de 14 kW). Distractores: medida por captador (no exigida; IT 1.2.4.4 habla de la energía suministrada), certificado en «registro de la propiedad» (falso: art. 24, lo registra el órgano autonómico), sustitución de fluido por temporada (no aparece en IT 3.4.3). |
| e18-q20 | CONFIRMADA (cita ajustada) | RD 487/2022, anexo III, parte A, apdo. 7.c (RD 614/2024) | «Asegurará, en toda el agua almacenada en los acumuladores de agua caliente finales… una temperatura homogénea y mínima de 60 ºC». |

## Cuenta por estado

- CONFIRMADA: 17 (e18-q01, q02, q03, q05, q06, q07, q08, q09, q10, q11, q12, q13, q14, q15, q16, q18, q20)
- CORREGIDA: 2 (e18-q04, q17)
- REFORMULADA: 1 (e18-q19)
- ELIMINADA: 0
- NO VERIFICABLE: 0
- PENDIENTE: 0

Total: 20 preguntas. Mínimo de 20 buenas alcanzado; sin margen de reserva.

## Notas

- Índices de respuesta tras revisar: 5 por cada opción (0, 1, 2, 3).
- Guía y cues actualizados: la línea de la IT 3.4.3 ya no dice «apertura mayor de 20 m²».
- Distractores falsos «por lo que dice la fuente sobre la función del elemento» (no por cita literal): e18-q01 (opciones 1 y 3), e18-q05 (opción 0), e18-q07 (opciones 0, 1 y 3). Si David quiere cita literal de cada distractor, se revisa en una segunda pasada.
- Validación del pack: ver resumen de la tarea.
