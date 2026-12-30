# Ronda 3 · Informe para David

VEREDICTO: NO APROBADO

Revisado `c790204` frente a `700c760`. La app pasa las pruebas con un perfil nuevo. No conserva los niveles de tarjetas de un perfil anterior. Además, dos preguntas nuevas enseñan mal las medidas de accesibilidad.

## Los cuatro avisos naranjas de ronda 2

| Hallazgo | Estado | Qué comprobé |
|---|---|---|
| Presión del gas (`e30-q06`) | Cerrado | Pide presión **relativa**. Solo D responde con 0 mbar relativos y 0 °C. C da presión absoluta. |
| Caída de tensión (`e02-q03/q04`) | Cerrado | En vivienda la clave dice **inferior al 3 %**. La segunda pregunta limita el caso a suministro desde la red de baja tensión; ya no incluye el transformador industrial propio. Concuerda con la [ITC-BT-19, § 2.2.2](https://www.boe.es/buscar/doc.php?id=BOE-A-2002-18099). |
| Referencias (`g07-q16`, `g07-q02`, `e13-q03`) | Cerrado | El campo `src` apunta respectivamente a la Ley 40/2015, arts. 25 y 27; la Constitución, art. 103.1; y el RD 314/2006 que aprueba el CTE. |
| Nivel de tarjeta contado dos veces | Cerrado para tarjetas nuevas | La clave ya distingue la respuesta además de la pista. Tres ejecuciones seguidas con el pack real pasaron en ambos tamaños. El cambio introduce otro fallo al actualizar. |

## Tres avisos naranjas nuevos

1. 🟠 **La actualización deja de leer los niveles guardados.** Antes de `a4401b9`, la app guardaba el nivel bajo `bloque|pista`. Ahora busca `tema o bloque|pista|respuesta` y, si no lo encuentra, muestra nivel 0 (`app/app.js:1432,1443`). La carga conserva el diccionario antiguo sin convertir sus claves (`app/app.js:261-264`). Los datos siguen guardados, pero incluso una tarjeta sin pista repetida vuelve a contar como nueva. **Prueba de cierre:** marcar una tarjeta única en la versión anterior; actualizar sin borrar el almacenamiento; comprobar que conserva su nivel. Para pistas antiguas ambiguas, no copiar un acierto a dos tarjetas.
2. 🟠 **Puerta: ninguna opción da el mínimo correcto para la medición que describe** (`e13-q09`, `app/packs/borradores/esp-13.json`). La clave dice 0,80 m **en el ángulo de máxima apertura**. Son dos medidas distintas: 0,80 m en el marco; con la hoja abierta al máximo, el paso libre puede quedar en 0,78 m. Una puerta que cumple ambos mínimos aparece como incorrecta según la explicación. Preguntar por una sola medida y ajustar clave y explicación.
3. 🟠 **Pasillo: falta el uso del edificio** (`e13-q07`, mismo archivo). Presenta 1,20 m como mínimo general con una sola salvedad. En zonas comunes de uso Residencial Vivienda se admite 1,10 m incluso sin estrechamiento. Si se pregunta por 1,20 m, excluir ese caso. Para el estrechamiento de 1,00 m, indicar que su longitud no supera 0,50 m y que queda al menos a 0,65 m de huecos de paso o cambios de dirección.

Fuente de ambos casos: [CTE DB-SUA, anejo A, «Itinerario accesible», filas «Pasillos y pasos» y «Puertas»](https://www.codigotecnico.org/pdf/Documentos/SUA/DBSUA.pdf). Al corregirlos, actualizar también `docs/verificacion/tema-21.md` y regenerar el pack. Los nuevos casos del Específico 13 sí tratan el DB-SUA; lo pendiente es que las respuestas sean correctas.

## Controles reproducidos

- Montaje en directorio temporal: 800 preguntas y 10 simulacros. El pack y su índice son idénticos, byte por byte, a los de `app/packs`. El montador lee los 8 borradores `gen-NN` y los 32 `esp-NN`.
- `python3 herramientas/validar_pack.py`: 40 temas de 20 preguntas; **0 errores, 0 avisos**. `python3 -m unittest herramientas.test_packs`: **20 pruebas pasaron**. Esto verifica la estructura, no las medidas del CTE.
- `python3 herramientas/probar_app.py`: pasó. Con `--real`: tres veces seguidas, en móvil (390 × 844) y escritorio (1280 × 800). Comprueba recarga en la misma versión, no actualización desde la anterior.
- Privacidad: `git ls-files -- ':(icase)*.pdf' 'fuentes/**'` devolvió **0 rutas**; `git check-ignore fuentes/` confirma la exclusión. No se publicó nada.
- Cambios secundarios: `e02-q06/q16` ya preguntan por certificado y documentación previa; `e11-q08/q12`, por bornes sulfatados y mantenimiento del electrolito. En `e32-q07/q17` ya no figuran juegos ni redes sociales como alternativas.

Revisión dirigida a los cambios. No es una certificación de las 800 respuestas. No se modificaron la app, las preguntas ni las herramientas.
