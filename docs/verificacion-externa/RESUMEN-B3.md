# Segunda pasada B3 — Específico 15, 16, 18, 19 y 20

Verificador: `sonnet` (segunda pasada; la primera la hizo `luna`). Fecha: 23/12/2026.
Cada pregunta del banco actual se contrastó con texto oficial descargado y leído entero en esta pasada, sin usar `fuentes/` ni sitios no oficiales.

## Fuentes oficiales abiertas

- RITE, RD 1027/2007, texto consolidado BOE-A-2007-15820 (API de datos abiertos del BOE, última versión de cada bloque).
- RD 487/2022 (legionelosis), texto consolidado BOE A-2022-10297, con la modificación del RD 614/2024.
- CTE DB HS (Salubridad), texto consolidado 14/06/2022: https://www.codigotecnico.org/pdf/Documentos/HS/DcmHS.pdf (apartados HS-4 y HS-5 leídos completos).
- CTE DB HE con comentarios, 14/06/2022: https://www.codigotecnico.org/pdf/Documentos/HE/DccHE.pdf (HE-4, apdos. 1 y 3.1).
- MITECO, Guía técnica de diseño de centrales de calor eficientes (documento reconocido del RITE), apdos. 4.2, 6.10 y 8.1.3.1.
- IDAE, Pliego de Condiciones Técnicas de Instalaciones de Baja Temperatura (2009), leído completo (apdos. 1.3.2.2, 3.5.5, 3.6, 3.8, 3.9; anexos II.3, VII).
- IDAE, Guía Técnica de Energía Solar Térmica ASIT (Guías IDAE 022): apdos. 3.1.1–3.1.3, tabla de captadores y 5.2.2.
- IDAE, Guía técnica «Ahorro y recuperación de energía en instalaciones de climatización», cap. 3 (diagramas psicrométricos con humedad específica en g/kg a.s.).
- INSST: página «Ambiente térmico» (información básica), NTP 779 y Enciclopedia OIT cap. 42 «Calor y frío».

Nota: el texto de los DB del CTE en codigotecnico.org es un consolidado «sin valor jurídico» publicado por el propio ministerio; la base legal son el RD 314/2006 y sus modificaciones (RD 732/2019, RD 450/2022).

## Cuentas

Banco: 5 temas × 20 = **100 preguntas**. Estado según los informes de `luna` (de las preguntas que están hoy en el banco):

| tema | CONFIRMADA | CORREGIDA | REFORMULADA | NO VERIFICABLE → sustituida / NUEVA | total |
|---|---|---|---|---|---|
| Esp. 15 | 5 | 4 | 3 | 8 | 20 |
| Esp. 16 | 8 | 6 | 0 | 6 | 20 |
| Esp. 18 | 17 | 2 | 1 | 0 | 20 |
| Esp. 19 | 15 | 4 | 1 | 0 | 20 |
| Esp. 20 | 5 | 1 | 1 | 13 | 20 |
| **Total** | **50** | **17** | **6** | **27** | **100** |

Además `luna` retiró 27 preguntas originales (8 en Esp. 15, 6 en Esp. 16, 13 en Esp. 20) por no tener fuente oficial abierta; ninguna sigue en el banco.

- **Segunda pasada comprobadas: 100 de 100** (exigido: todas las no confirmadas, 50, más el 25 % de las confirmadas con mínimo 5 por tema = 25; se hicieron las 50 confirmadas enteras y las 50 restantes).
- **Preguntas eliminadas por mí: 0.**
- **Claves de respuesta incorrectas: 0 de 100.** Todas las opciones correctas coinciden con el texto oficial; los distractores son falsos según la fuente.
- **Tasa de error en CONFIRMADAS: 0 / 50 en clave o dato (0 %).** Imprecisiones menores de redacción en confirmadas: 2 / 50 (4 %): `e15-q10` (una opción añadía «hasta el punto de vertido», que el DB no dice) y `e16-q03` (la explicación decía que «calor latente» no estaba en la guía; sí está, apdo. 4.2.3). Ningún tema tuvo más de 1, así que no hizo falta reverificar un tema entero (aunque de hecho se reverificaron todos).

## Cambios que hice (4 textos)

| pregunta | cambio |
|---|---|
| e15-q10 | Opción correcta: «La evacuación de aguas residuales y pluviales de los edificios» (texto del HS-5, apdo. 1.1). |
| e16-q03 | Explicación con cita literal de la guía MITECO apdo. 4.2.3 (aprovechar el calor latente de vaporización). |
| e16-q04 | Explicación con apdos. 4.2 / 4.2.3 / 6.10 de la guía MITECO. |
| e16-n22 | Explicación con las excepciones del RITE IT 1.2.4.1.2.1.3 (calentadores en zona exterior, aparatos B3x). |

## Desacuerdos con luna y cómo se resolvieron

1. `e16-q03`: luna dijo que «calor latente» era física general, no estaba en la guía. Está en el apdo. 4.2.3 de la guía MITECO. Clave igual; explicación mejorada.
2. `e18-q18` (HE-4, SCOPdhw): el informe de luna dice «superior a 2,5»; el texto oficial dice «igual o superior a 2,5» y «igual o superior a 1,15». El banco actual ya dice «igual o superior»: correcto.
3. `e15-q10` y `e16-n22`: imprecisiones menores (arriba), corregidas.
4. Informes desfasados: el banco de Esp. 18, 19 y 20 que había en el árbol de trabajo (cambios sin commit de la pasada anterior de redacción) difiere de lo que describen los informes de luna. Ejemplos: Esp. 20 `e20-q22` a `q25` ya no son las preguntas del INSST (actividad, humedad, anemómetro, radiante) sino de psicrometría con la Enciclopedia OIT y la guía IDAE; Esp. 18 `e18-q04`, `q05`, `q09`, `q14` y `q20` tienen otra redacción o cita; Esp. 19 `e19-q07`, `q13`, `q14`, `q17`, `q19`, `q20` tienen enunciados más precisos. Verifiqué el banco **actual**, no los informes: todo correcto. Los informes de luna no se reescribieron; usar este resumen como estado real.

Sin desacuerdos de fondo en ninguna otra pregunta: los datos numéricos (kPa, μm, mm, kW, ºC, %, dm³/s, ppm, clases de filtro, plazos, frecuencias de muestreo) coinciden con la fuente.

## Observaciones para la revisión final

- `montar_pack.py` ahora mismo se niega a escribir el pack por errores de **otros** temas que se están editando (Esp. 9 y Esp. 29 en el árbol de trabajo en este momento; en el commit actual también Esp. 1). Los cinco temas de B3 montan sin errores ni avisos. `validar_pack.py` sobre el pack existente: 0 errores; `python3 -m unittest herramientas.test_packs`: 24/24 OK. Hay que volver a montar al final, cuando todas las tarjetas hayan terminado.
- Esp. 20: la correcta es la opción más larga en 9/20 (45 %). No es un fallo de contenido; si se quiere bajar, acortar la opción correcta de esas preguntas.
- Límites: ninguna pregunta depende de normas UNE de pago. Esp. 18 y Esp. 20 usan la guía ASIT y la guía IDAE de climatización como fuente oficial (publicaciones del IDAE).
