# Ronda 4 · Informe para David

VEREDICTO: APROBADO

Los tres hallazgos de la ronda 3 quedan cerrados. No encontré fallos rojos ni naranjas nuevos en los cambios de `6d064bd` a `122e694`.

| Hallazgo | Estado | Qué comprobé |
|---|---|---|
| Niveles de tarjetas | Cerrado | Probé la app en Chromium con el pack real. La prueba guarda dos claves antiguas `bloque\|pista` en el almacenamiento del navegador y recarga sin borrarlo. Con una pista única de nivel 2, la app mostró **una** tarjeta de nivel 2. Con una pista repetida de nivel 3, mostró **cero** de nivel 3: no regaló el acierto a dos tarjetas. Contrasté el formato con `19882f0`; la prueba prepara el dato antiguo, no usa la interfaz antigua. Si ya hay un nivel con la clave nueva, el código lo respeta. |
| Puerta (`e13-q09`) | Cerrado | Pregunta solo por el marco. La respuesta correcta da **0,80 m** como mínimo. La explicación distingue el paso libre con la hoja abierta al máximo: **0,78 m** como mínimo. |
| Pasillo (`e13-q07`) | Cerrado | El enunciado excluye Residencial Vivienda. La respuesta da **1,20 m** y admite **1,00 m** en un estrechamiento de hasta **0,50 m** de largo. La explicación precisa la separación mínima de **0,65 m** a huecos de paso o cambios de dirección y la excepción de **1,10 m** en zonas comunes de Residencial Vivienda. |

Referencia de las dos preguntas: [CTE DB-SUA, anejo A, «Itinerario accesible»](https://www.codigotecnico.org/pdf/Documentos/SUA/DBSUA.pdf), filas «Puertas» y «Pasillos y pasos». `docs/verificacion/tema-21.md` recoge ambas correcciones.

**Controles ejecutados**

- `montar_pack.py --directorio` en una copia temporal: 800 preguntas y 10 simulacros. Pack e índice idénticos a los de la app, byte por byte.
- `python3 herramientas/validar_pack.py`: 0 errores, 0 avisos. `python3 -m unittest herramientas.test_packs`: 20 pruebas pasaron.
- `python3 herramientas/probar_app.py`, con y sin `--real`: pasó en móvil (390 × 844) y escritorio (1280 × 800).
- `git ls-files -- ':(icase)*.pdf' 'fuentes/**'`: 0 rutas. `git check-ignore fuentes/`: carpeta ignorada.
