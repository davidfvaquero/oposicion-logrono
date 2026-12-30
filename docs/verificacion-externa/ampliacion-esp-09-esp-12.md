# Verificación externa: Específico 9 y 12

Cotejo de las diez preguntas nuevas de cada tema y de sus tarjetas nuevas. Se abrió legislación consolidada del BOE vigente consultada en diciembre de 2026. El RD 1890/2008 muestra actualización publicada el 19/10/2022; el RD 355/2024 muestra modificación publicada el 10/04/2025. En cada pregunta se revisó la correspondencia de clave, alternativas, no repetición y longitud razonablemente pareja. Las tarjetas nuevas resumen datos comprobados en las filas indicadas.

| id | estado | fuente oficial leída | qué dice |
|---|---|---|---|
| e09-q21 | Confirmada | RD 486/2010, art. 2.a) | Radiación óptica: de 100 nm a 1 mm. |
| e09-q22 | Confirmada | RD 486/2010, art. 2.a).1.º | UVA: de 315 a 400 nm. |
| e09-q23 | Corregida | RD 1890/2008, ITC EA-02, 2.1.1, tabla 1 | Tipo B: velocidad estrictamente mayor de 30 y hasta 60 km/h. Cambié clave de «entre 30 y 60» a «más de 30 y hasta 60», y afiné explicación y guía: 30 exactos quedan fuera de B. |
| e09-q24 | Confirmada | RD 1890/2008, ITC EA-03, tabla 2 | FHSinst máximo E1: 1 % (E2 5 %, E3 15 %, E4 25 %). |
| e09-q25 | Confirmada | RD 1890/2008, ITC EA-03, 1.2 | En E1 se usan lámparas de vapor de sodio; si no es posible, se filtran longitudes inferiores a 440 nm. |
| e09-q26 | Confirmada | RD 1890/2008, ITC EA-03, tabla 3 | Iluminancia vertical máxima en E3: 10 lux. |
| e09-q27 | Confirmada | RD 1890/2008, ITC EA-04, 2 | Eficacia superior a 65 lm/W para alumbrado vial, específico y ornamental. |
| e09-q28 | Confirmada | RD 1890/2008, ITC EA-04, 5 | Por encima de 5 kW, reloj astronómico o encendido centralizado; hasta 5 kW también puede usarse fotocélula. |
| e09-q29 | Confirmada | RD 1890/2008, ITC EA-07, 2.3 | Luxómetro con corrección del coseno hasta 85°. |
| e09-q30 | Confirmada | RD 1890/2008, ITC EA-07, 2.4 | Diferencia máxima del 10 % entre valores medios medidos y valores del proyecto. |
| e12-q21 | Confirmada | RD 355/2024, ITC AEM 1, art. 2.a) | Ascensor: inclinación sobre horizontal superior a 15°. |
| e12-q22 | Confirmada | RD 355/2024, ITC AEM 1, art. 2.af) | Avería incluye interrupción que requiere intervención conservadora, salvo fallo eléctrico; también reparación que deja aparato fuera de servicio más de 12 h. |
| e12-q23 | Confirmada | RD 355/2024, ITC AEM 1, art. 4.7 | Parada superior a tres meses exige revisión de mantenimiento con alcance de revisión anual definida en UNE 58720. |
| e12-q24 | Confirmada | RD 355/2024, ITC AEM 1, art. 7.6 | Aviso fidedigno al titular con antelación mínima de tres meses. |
| e12-q25 | Confirmada | RD 355/2024, ITC AEM 1, art. 7.4 | Garantía de dos años para corregir deficiencias atribuibles a mala ejecución. |
| e12-q26 | Confirmada | RD 355/2024, ITC AEM 1, art. 11.3 | Inspección inicial por organismo de control habilitado distinto del que intervino en evaluación de conformidad. |
| e12-q27 | Confirmada | RD 355/2024, ITC AEM 1, art. 11.9.a).2.º | Defectos leves: subsanar como máximo en seis meses desde detección. |
| e12-q28 | Confirmada | RD 355/2024, ITC AEM 1, art. 11.10 | Certificados en 15 días desde inspección, excepto régimen de defectos muy graves. |
| e12-q29 | Confirmada | RD 355/2024, ITC AEM 1, anexo VII.8.j) | Barandilla si el espacio entre borde del techo y pared del hueco supera 30 cm. |
| e12-q30 | Confirmada | RD 355/2024, ITC AEM 1, anexo VII.8.b) | Faldón hasta máximo de 75 cm, compatible con profundidad del foso. |

## Tarjetas nuevas

- Específico 9: intervalo de radiación óptica y máximo FHSinst E1, respaldados por RD 486/2010, art. 2.a), y RD 1890/2008, ITC EA-03, tabla 2.
- Específico 12: plazo de seis meses para defectos leves y revisión tras más de tres meses parado, respaldados por RD 355/2024, ITC AEM 1, arts. 11.9.a).2.º y 4.7.

## Estado final

Una pregunta corregida en el propio borrador; 19 confirmadas. Montaje completo: 1122 preguntas. Validador del pack montado: 0 errores, 0 avisos. Pruebas: `python3 -m unittest herramientas.test_packs`, 25 OK.
