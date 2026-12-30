# Revisión final 4: ampliación a 30 preguntas por tema (última ronda)

David: **apruebo**. Todo lo que faltaba en la ronda 3 está corregido y lo he comprobado con la norma oficial abierta hoy. Las pruebas, el pack y la privacidad siguen en verde. La muestra nueva de 20 preguntas tiene **0 fallos**.

Solo añado este informe. No he tocado borradores, pack, app ni otros documentos.

## Fuente usada para el RITE

Página consolidada del BOE del RITE (BOE-A-2007-15820), con «Última actualización publicada el 02/08/2022». Lo que dice hoy la redacción vigente:

| Precepto vigente | Dice |
|---|---|
| IT 1.2.4.4, apartados 3 y 4 | centrales y refrigeración de potencia útil nominal **mayor que 70 kW**. En esta IT no aparece 400 kW. |
| IT 1.2.4.5.2, apartado 1 | caudal de aire expulsado **superior a 0,28 m³/s** |
| IT 1.2.4.1.2.3 | gas: regulación **siempre modulante**; líquidos hasta 70 kW: una o dos marchas si se justifica |
| Tabla 2.4.1.1 | **no existe** en el texto vigente |
| IT 1.2.4.1.2.4, apartado 1 | el ACS se dimensiona con la sección HE4 (y otras del DB HE sobre demanda de ACS), la HS 4 y la UNE-EN 12831-3 |
| IT 1.3.4.1.2.2, letra d) | puertas de sala de máquinas con cerradura de fácil apertura desde el interior, aunque estén cerradas con llave desde fuera |
| IT 3.3, apartado 1 | periodicidades de la tabla 3.1 «según el uso del edificio, el tipo de aparatos y la potencia nominal» |
| IT 3.3, tras la tabla 3.2 | más de 70 kW sin «Manual de uso y mantenimiento»: lo elabora la empresa mantenedora y lo entrega al titular |

## Puntos de «Qué falta para aprobar» de la ronda 3

| # | Punto | Resultado |
|---|---|---|
| 1 | `e21-q11` | Clave «Caudal superior a 0,28 m³/s». La explicación, el apartado de la fuente, la guía y las dos tarjetas dicen 0,28 m³/s. En Específico 21 ya no queda 0,5 m³/s; el único «0,5 m³/s» del pack es un distractor de `e31-q11`, que es correcto. **Pasa.** |
| 2 | `e16-n33`, guía y tarjeta de Específico 16 | `e16-n33` es nueva: IT 1.2.4.1.2.4 (HE4, HS4 y UNE-EN 12831-3). Coincide con la norma y no repite otra pregunta. La guía dice «en gas, siempre modulante…» y la tarjeta pregunta por los quemadores de gas («Siempre modulante»). En todo el pack no queda «tabla 2.4.1.1» ni «tres marchas». **Pasa.** |
| 3 | `e30-q21` y `e30-q25` | Dicen 70 kW en los dos enunciados y las dos explicaciones. También en el apartado de la fuente, en la frase de la guía y en la tarjeta. La trampa nueva («El umbral 70 kW sí vale para esta medida: el error es creer que solo se exige por encima de 400 kW») es cierta. Claves sin cambiar y correctas. **Pasa.** |
| 4 | Sustitutas `e16-n32`, `e04-q17`, `e04-q14`, `e11-q15` | Las cuatro son correctas y ya no repiten (detalle abajo). **Pasa.** |
| 5a | `e01-q05` | La clave es «Del uso del edificio, del tipo de aparatos y de la potencia nominal», igual que la IT 3.3, apartado 1, vigente. La explicación describe la tabla 3.1 por uso (viviendas o restantes usos), equipo y potencia. **Pasa.** |
| 5b | `e01-q30` | La fuente es ahora la parte «Diseño para facilitar el mantenimiento» de la NTP 460. Allí está el dato: accesibilidad para intervenir, información del estado y registro y análisis de defectos. Los distractores contradicen esa misma parte (ajustes precisos, herramientas no normalizadas). **Pasa.** |
| 5c | `e29-q24` | Ya no está el distractor de la pintura aislante. El nuevo («doble aislamiento de la carcasa en lugar de la toma de tierra») es creíble y es falso según la NTP 494. Esta dice: carcasa a tierra con interruptor diferencial. **Pasa.** |
| — | `e17-q27` (menor) | La explicación dice «IT 3.3». La norma lo confirma: más de 70 kW sin manual, lo elabora y entrega la mantenedora. **Pasa.** |
| — | `docs/verificacion-externa/ronda-3-cierre.md` | Corrige los cuatro errores de la ronda 3: 70 kW, 0,28 m³/s, la IT 1.2.4.3.5 existe con 290 kW y la tabla 2.4.1.1 ya no existe. No nombra ficheros privados ni buscadores. **Pasa.** |

### Detalle del punto 4: sustitutas

| Pregunta | Fuente comprobada | ¿Correcta? | ¿Repite? |
|---|---|---|---|
| `e16-n32` | RITE, IT 1.3.4.1.2.2, letra d) | Sí. El distractor de la permeabilidad es falso porque la letra b) excluye las puertas en contacto directo con el exterior. | No |
| `e04-q17` | RD 244/2019 (BOE-A-2019-5089, actualización 27/11/2026), art. 4.8 | Sí: «cualquier persona física o jurídica sin que sea necesario que forme parte del autoconsumo». | No |
| `e04-q14` | RD 244/2019, art. 4.2.c | Sí: «solo podrá existir una instalación de generación que deberá estar conectada a la red interior del consumidor principal». | No |
| `e11-q15` | RD 106/2008 (BOE-A-2008-2387), art. 17.1 | Sí. El distractor del profesional independiente es falso: lo admite el apartado 2 solo como excepción, y el apartado 3 exige instrucciones. | No |

Método de similitud (el mismo de las rondas 2 y 3). Comparé cada pregunta de la ronda 4 (las 12 tocadas) con las demás de su tema. Usé Jaccard ≥ 0,4 o SequenceMatcher ≥ 0,6 sobre el enunciado, y sobre el enunciado más la correcta. También busqué cifras compartidas en la correcta. Salieron 10 candidatos y los leí todos. Ninguno repite. Solo comparten la forma («Según la NTP 460…», «Según el RD 244/2019…») o preguntan apartados distintos. Por ejemplo, `e30-q21` pregunta el apartado 3 y `e30-q25` el apartado 4. Además busqué en los 40 temas «gestor de autoconsumo», «excedentes compartidos», extracción de pilas, puertas de sala de máquinas y HE4/HS4/12831. Solo aparecen en las preguntas nuevas.

## Lo que ya pasaba (repetido)

| Comprobación | Resultado |
|---|---|
| Posición de la clave por tema | Máximo **30,0 %** (General 4). Ningún tema pasa del 35 %. Global A/B/C/D = 321/317/309/295. **Pasa.** |
| «Correcta más larga» | **37,12 %** global (461/1.242, con empates); 20,45 % si es la única más larga. **Pasa.** |
| Pack de `HEAD` = montado | Saqué `app/packs` de `HEAD` con `git archive` y lo monté con `montar_pack.py --directorio`. `oposicion-fp2.json` e `index.json` son idénticos byte a byte a los de `HEAD` y a los del árbol de trabajo. **1.242** preguntas y **10** simulacros. **Pasa.** |
| Privacidad (estado actual) | 0 ficheros versionados en `fuentes/` y 0 PDF. Busqué en todo `HEAD` los nombres de fichero de `fuentes/`: completos, y sin extensión si la base tiene 10 caracteres o más. Solo coinciden 4 identificadores BOE oficiales, que no identifican archivos. No hay marcas de buscadores. El historial no se revisó. **Pasa.** |
| Validador | `validar_pack.py`: 0 errores y 0 avisos. **Pasa.** |
| Tests | `python3 -m unittest herramientas.test_packs`: 29 OK. **Pasa.** |
| Navegador | `probar_app.py` y `probar_app.py --real`: OK en 390×844 y 1280×800. **Pasa.** |

## Muestra nueva de 20

Pool: preguntas que cambiaron de contenido entre `011b68e` y `HEAD` (265; no cuenta el orden de las opciones). Quité las que ya se citaron en los informes de las rondas 1, 2 y 3 y las 12 de esta ronda. Quedan 96. Saqué 20 con `random.Random(20261229).sample(sorted(pool), 20)`.

IDs: `e03-q24`, `e06-q22`, `e06-q30`, `e08-q27`, `e12-q28`, `e14-q23`, `e14-q24`, `e16-n36`, `e21-q29`, `e24-q28`, `e26-q11`, `e29-q22`, `g01-q22`, `g02-q23`, `g03-q29`, `g04-q23`, `g05-q26`, `g06-q21`, `g06-q22`, `g07-q04`.

Resultado: **20 OK, 0 fallos** (tolerancia 1). Abrí cada una en su fuente: ITC-BT-28 3.1.2 e ITC-BT-40 4.3, 4.3.1 y 9 (BOE-A-2002-18099); RD 355/2024, ITC AEM 1, art. 11.9.c y 11.10 (BOE-A-2024-7258); RD 3/2023, anexo I, partes A y B (BOE-A-2023-628); RITE IT 1.3.4.2.7; RD 614/2001, anexo III.B.1 (BOE-A-2001-11881); RD 513/2017, art. 22.2 (BOE-A-2017-6606); CE arts. 6 y 62 (BOE-A-1978-31229); Estatuto de La Rioja, art. 23.2 (BOE-A-1982-15030); LBRL arts. 11.2, 92 bis.1, 104 y 121.1 (BOE-A-1985-5392); Ley 39/2015, art. 71.1 (BOE-A-2015-10565). Además: NTP 494 (insst.es), guía IDAE de la bomba de calor (idae.es) y guía BT anexo 4, apartado 2.6 (Ministerio).

## Menores (no bloquean)

- `e01-q05`: la explicación dice «se amplía a 2 años». La norma dice «se puede incrementar hasta 2 años», y solo si están garantizadas la seguridad y la eficiencia.
- `e12-q28`: el nombre de la fuente dice «artículo 11 Inspección inicial y plazos». El título del artículo es «Inspecciones». El dato (15 días, apartado 10) está bien.
- `e26-q11`: el nombre de la fuente escribe «BOE A-2017-6606» sin guion.

VEREDICTO: APROBADO
