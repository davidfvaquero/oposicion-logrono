# Revisión estricta: `herramientas/`

David: revisé los cuatro scripts y sus tests. Los tests actuales pasan y el pack de hoy valida sin errores. Pero encontré huecos reales: el validador deja pasar datos malos. No aprobar todavía.

## Hallazgos

1. 🟠 **Importante — `herramientas/validar_pack.py:43-50`**
   **El validador acepta números que no valen.** `NaN` pasa la comprobación `<= 0`; también se aceptan pesos de dominio no finitos. Lo probé con el pack actual: `exam.questions = NaN` da cero errores. Python deja entrar `NaN` al leer JSON aunque el estándar JSON no lo permite.
   **Arreglo:** rechazar constantes no válidas al leer JSON y exigir números finitos (`math.isfinite`) en examen y pesos; decidir además qué campos deben ser enteros. Añadir tests para `NaN`, infinito y tipos incorrectos.

2. 🟠 **Importante — `herramientas/validar_pack.py:108-124`**
   **Un pack sin simulacros pasa.** `sets: []` no produce error. Dentro de cada simulacro, si falta `questionIds`, el validador también salta su revisión. Así, un archivo puede anunciar cero simulacros y salir con cero errores, aunque este proyecto monta diez y el informe de revisión los presenta como parte del pack.
   **Arreglo:** comprobar las reglas del pack de este proyecto: cantidad esperada de simulacros, campos requeridos y referencias válidas. Si se conserva el formato antiguo basado en `s`, validarlo como un camino explícito y probarlo; no saltar la validación sin comprobarlo.

3. 🟠 **Importante — `herramientas/extraer_texto.py:18-22, 28-35`**
   **La extracción puede dar por bueno un PDF que falló.** `pdftotext` se ejecuta con `check=False` y su código de salida se ignora. Texto parcial de una ejecución fallida puede contarse como extracción correcta. Además, se borra todo la copia local de la fuente (fuera de Git) antes de comprobar que existe y se puede recorrer la copia local de la fuente (fuera de Git); un error de ruta puede dejar el índice vacío y quitar la extracción anterior.
   **Arreglo:** comprobar que la carpeta de PDF existe y que la conversión acabó bien. Generar texto e índice en una carpeta temporal; sustituir la salida anterior solo cuando todo termine correctamente. Informar del PDF fallido sin clasificarlo como escaneado.

4. 🟠 **Importante — `herramientas/test_packs.py:20-60`**
   **Los tests no cubren los huecos del validador.** Hay dos tests: montaje sintético y dos mutaciones (opción repetida e ID desconocido). No prueban números no finitos, simulacros ausentes, campos de simulacro ni otras formas JSON rotas. `probar_app.py` prueba el navegador, no ejecuta el validador.
   **Arreglo:** añadir tests de tabla para cada regla obligatoria del formato y mutaciones negativas; afirmar que cada pack inválido devuelve errores y código de salida distinto de cero. Mantener aparte la prueba de navegador.

5. 🟡 **Menor — `herramientas/montar_pack.py:94-99`**
   **Los dos archivos finales no se guardan como una sola operación.** Si se escribe el pack y falla la escritura del índice, queda un par mezclado (pack nuevo, índice viejo). El comando avisa del fallo, pero los archivos anteriores ya no quedan intactos.
   **Arreglo:** escribir ambos archivos temporales primero y reemplazar los finales solo tras preparar los dos; si una sustitución falla, restaurar el par anterior o dejar un error claro y recuperable.

## Comprobaciones

- `python3 -m unittest herramientas.test_packs -v`: 2 tests pasan.
- `python3 herramientas/validar_pack.py`: pack actual, 0 errores y 0 avisos.
- `python3 herramientas/probar_app.py`: navegador OK en 390×844 y 1280×800.
- Pruebas directas: `NaN` en `exam.questions` y pack sin `questionIds` fueron aceptados; simulacros vacíos también quedan sin una regla que los rechace.

VEREDICTO: NO APROBADO
