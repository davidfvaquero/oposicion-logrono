# Informe para David

## Qué hay

La app funciona en local y está publicada en
<https://davidfvaquero.github.io/oposicion-logrono/>. Tiene 897 preguntas en 40
temas (20 en cada uno, salvo los ampliados: Específico 2 con 35, 4 con 35, 8 con
21, 10 con 25, 11 con 35, 28 con 35, 31 con 36 y 32 con 35), 40 apuntes, 230
tarjetas y 10 simulacros. Cada
simulacro tiene 75 preguntas: 19 de la parte general y 56 de la específica. De
las 70 evaluables, 18 son generales y 52 específicas; las 5 de reserva son 1
general y 4 específicas. Dura 80 minutos, los errores no restan y el progreso se
guarda en el navegador.

Los 40 bloques ya corresponden al temario de las bases, incluidos los siete que
trataban otro tema (Específicos 15 a 20 y el 22). Los cuatro bloques del
encargo (Específicos 17 a 20: mantenimiento térmico según la IT.3 del RITE,
solar térmica, legionelosis y aire climatizado) están escritos con fuentes
oficiales: RITE, CTE DB HE-4, RD 487/2022, UNE-EN ISO 7730 y UNE-EN ISO 16890.
Cada bloque lleva su guía y sus tarjetas; el Específico 2, ampliado con material
nuevo, lleva 35 preguntas, una guía más larga con tablas y 8 tarjetas.

Los cinco temas que se habían quedado sin cubrir su epígrafe (Específicos 4, 11,
28, 31 y 32) se han repuesto con 15 preguntas nuevas cada uno, con fuentes
técnicas abiertas y no normativas (manuales y material docente, NTP del INSST y
guías técnicas), y así se marca en la fuente de cada pregunta.

La app son tres archivos (`index.html`, `app.css` y `app.js`), sin build ni
dependencias, y solo carga recursos propios. Probamos el pack real en Chromium,
en móvil (390 × 844) y escritorio (1280 × 800), sin errores de consola ni
peticiones externas. También se comprobó con Chromium que el foco no se pierde
al responder, que la hoja de respuestas anuncia su estado y que el diálogo
atrapa el foco y lo devuelve.

El plan de estudio ya está incluido: 20 semanas para los 40 temas, dos temas
por semana, repaso y simulacro de control cada cuatro semanas y cinco puntos
de control. No tiene fechas escritas: se reparten solas a partir de la fecha de
examen que fijes en Inicio, y mientras no la fijes el plan no muestra días. Las
tareas se marcan y puedes añadir las tuyas.

El validador pasa con 0 errores y 0 avisos: los dos que quedaban (la opción
correcta era la más larga en Esp. 6 y Esp. 26) se han corregido alargando un
distractor. El Esp. 9, que estaba al 50 %, se ha bajado al 30 % igualando el
largo de las opciones. Está explicado en
[Pendientes](PENDIENTES.md). La revisión manual por temas está en
[`verificacion/`](verificacion/) y la verificación externa —ocho segundas pasadas
sobre los 40 temas— en
[`verificacion-externa/RESUMEN.md`](verificacion-externa/RESUMEN.md); el muestreo
no garantiza cada respuesta ni la vigencia de todas las normas.

## Cómo abrirla

Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory app
```

Abre <http://127.0.0.1:8000/>. No abras el HTML con doble clic. Si retocas un
borrador, vuelve a ejecutar `python3 herramientas/montar_pack.py` y
`python3 herramientas/validar_pack.py` antes de recargar.

## Qué falta y qué publicar

La revisión final del contenido (23-12-2026) dio un veredicto de **no aprobado**
primero por cinco motivos y, en la ronda 2, por uno solo: la cobertura de cinco
temas, la falta de un resumen único de la verificación externa, documentos
desfasados, sesgos de forma, detalles menores y el estado de publicación. Todos
están cerrados: hay `verificacion-externa/RESUMEN.md`, los cinco temas tienen sus
15 preguntas nuevas, los documentos dicen las cifras del pack y el estado real de
publicación, el Esp. 9 ya no tiene la correcta más larga, el validador no da
avisos y las fuentes nuevas llevan su URL.

Queda pendiente, antes de dar el material por cerrado:

1. Cotejar las fuentes antiguas o secundarias de otros bloques (ascensores,
   autoprotección, fotovoltaica y contabilidad de consumos).
2. El diálogo «Pegar progreso» que restaure una copia de seguridad.
3. Pasar OCR a los dos PDF escaneados del material privado.

Consulta [Pendientes](PENDIENTES.md).

Cuando se resuelvan, republica la app. El sitio ya existe y sirve la app en
<https://davidfvaquero.github.io/oposicion-logrono/>: ahora mismo tiene la versión
de 800 preguntas publicada el 22-12-2026, y esta tanda de trabajo (897 preguntas)
está pendiente de subir. Lo que hay que publicar es `app/index.html`,
`app/app.css`, `app/app.js`, `app/packs/index.json` y
`app/packs/oposicion-fp2.json`, manteniendo las rutas `index.html` y `packs/` en
el sitio. No subas el repositorio completo, PDF, textos originales, borradores ni
notas internas de revisión. La rama `main` del repositorio sigue en la versión
inicial; lo publicado va por la rama del sitio, no por `main`.
