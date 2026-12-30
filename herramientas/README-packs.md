# Preparar y comprobar los packs

Cada borrador `app/packs/borradores/tema-XX.json` sigue la plantilla
`tema-00.ejemplo.json`. Es solo una muestra incompleta: no se incluye en el
montaje y no alcanza los mínimos de un tema real. Los borradores no llevan
cabecera: solo `sources`, `questions`, `guide` y `cues`; la cabecera del pack
la construye `montar_pack.py`. Los archivos 01–08 son
General 1–8; los archivos 09–40 son Especifico 1–32. Cambia `t`, `d` y los
identificadores de preguntas y guía para cada tema; usa, por ejemplo,
`g03-q07` o `e14-q07`. Los IDs deben ser únicos en todo el banco.

Cada pregunta tiene cuatro textos en `o`, un único índice en `a` (lista de un
número entre 0 y 3) y una referencia `src`. Añade esa referencia como clave en
`sources`, con su nombre de documento y apartado o página; si dos borradores
usan la misma clave, su definición debe ser idéntica. No añadas rutas privadas,
PDF ni enlaces privados. Cada guía y tarjeta también lleva `t` y `d` para
poder verificar el tema; cada guía necesita 8–20 líneas y cada tema al menos
5 tarjetas (el Específico 2 lleva 8, porque amplía el tema con material nuevo).

```sh
python3 herramientas/montar_pack.py
python3 herramientas/validar_pack.py
python3 -m unittest herramientas.test_packs -v
```

El montador exige los 40 borradores y al menos 20 preguntas por tema; si hay
fallos no escribe los archivos de salida, y los dos archivos finales se
sustituyen juntos (si falla uno, se restaura el anterior). Los avisos de
longitud y reparto de respuestas no bloquean el montaje. Produce 10 simulacros
reproducibles: 18 preguntas generales y 52 específicas evaluables, más 1
general y 4 específicas de reserva. `sets[].questionIds` contiene los IDs
ordenados; los últimos `exam.reserve` son preguntas de reserva. Un mismo ID
puede aparecer en varios simulacros, pero cada pregunta figura una sola vez en
el banco.

El montador añade también `plan`: 20 semanas con dos temas cada una, dos
tareas por tema (estudiarlo y practicar sus 20 preguntas) y repaso con
simulacro cada cuatro semanas. El plan no lleva fechas; la app las reparte a
partir de la fecha de examen editable y, sin fecha, no muestra días.

El formato del pack es `oposicion-pack/1` y `exam` debe incluir `reserve`
(entero, menor que `questions`). El validador rechaza `NaN` e `Infinity`,
simulacros vacíos, `questionIds` ausentes o con un número de IDs distinto de
`exam.questions`, IDs desconocidos y campos de examen no enteros. Además
avisa, agrupado por bloque, cuando la respuesta correcta es casi siempre la
opción más larga o cuando hay dos o más distractores «Solo/Nunca/Nada», y
lista los enunciados repetidos: son señales de preguntas que se aciertan sin
estudiar.
Para probar en otra carpeta, usa `montar_pack.py --directorio RUTA`: debe
contener el subdirectorio `borradores/`. El validador también admite como
argumento la ruta a un pack terminado.
