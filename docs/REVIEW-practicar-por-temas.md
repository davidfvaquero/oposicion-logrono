# Revisión: Practicar por temas

David, revisé la app local en Chromium. Revisé móvil (390×844) y escritorio (1280×800).

| Comprobación | Resultado | Nota |
|---|---|---|
| Selector Tema, temas según Parte y número real de preguntas | ✅ OK | En «Parte general» aparecen sus temas; los números coinciden con el filtro real del pack. El selector filtra por tema. `topics` tiene 40 entradas y los conteos coinciden con las preguntas del pack. |
| General 1, sesión de 10 preguntas y título | 🟡 Parcial | El título dice «General 1». Los 10 ID guardados empiezan por `g01`, así que son del tema correcto. Pero la pregunta no muestra «Tema:» mientras se responde: ese rótulo solo aparece tras comprobar la respuesta. No pude verificar el rótulo de las 10 preguntas durante la sesión como pide la prueba. |
| Específico 2 y Específico 32, sesiones de 10 | 🟡 No comprobado completo | La lógica filtra por tema, pero no completé ambas sesiones ni verifiqué sus 10 rótulos visibles. |
| Cambiar Parte reinicia Tema | 🟡 No comprobado en navegador | El código pone Tema en «Todos los temas» al cambiar Parte; falta una prueba de interacción terminada. |
| «Por temas», 40 temas, progreso y botón Practicar | ✅ OK | La lista muestra 40 filas; sus botones miden 44 px. Probé el botón de General 1: abrió una sesión cuyo título y 10 ID son de General 1. |
| Sin scroll horizontal, botones de 44 px o más, consola limpia, cero peticiones externas | ✅ OK | No vi desbordamiento horizontal en móvil ni escritorio. Botones clave de sesión y lista: 44 px. No aparecieron errores de consola; recursos externos registrados: 0. |
| Progreso y sesiones guardadas de la versión publicada | 🟡 No comprobado | El navegador de prueba empezó sin datos de la versión publicada. La sesión actual se guarda en `localStorage`, pero no se aportó una copia de ese almacenamiento anterior para comprobar compatibilidad y continuidad del progreso. |
| Validador, tests y pruebas de app | ✅ OK | `validar_pack.py`: 0 errores y 0 avisos. `unittest herramientas.test_packs`: 25 tests OK. `probar_app.py` y `probar_app.py --real`: OK en 390×844 y 1280×800. |

**Bloqueo importante:** falta el rótulo «Tema:» mientras se responde; además, no se verificó la carga de datos reales guardados por la versión publicada ni se completaron las sesiones de Específico 2 y 32.

VEREDICTO: NO APROBADO
