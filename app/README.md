# Oposición Técnico Especialista FP II · Logroño

La app son tres archivos estáticos: `index.html`, `app.css` y `app.js`, sin
build ni dependencias. El HTML solo carga la hoja y el script; la CSP permite
solo recursos propios (`script-src 'self'`) y estilos en línea para las barras
de progreso.

Desde la raíz del proyecto, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1 --directory app` y abre `http://localhost:8000/`. No abras `index.html` con doble clic: el navegador necesita HTTP para leer los datos.

La app carga `packs/index.json` y `packs/oposicion-fp2.json` con rutas relativas. El montador genera ambos archivos. Todavía no se mostrará contenido si faltan. Para probar el pack montado, ejecuta `python3 herramientas/probar_app.py --real` desde la raíz, con Playwright y Chromium instalados. Sin `--real`, la prueba usa datos sintéticos.

El progreso y la fecha que elijas se guardan en este navegador. Los simulacros completos duran 80 minutos: solo puntúan las primeras 70 preguntas; las 5 últimas son de reserva. No se descuentan puntos por errores ni por dejar preguntas en blanco. La práctica y el examen a medida son independientes de los simulacros completos.

El plan de estudio viene en `plan` dentro del pack: veinte semanas con dos temas cada una, repaso y simulacro cada cuatro semanas. No guarda fechas; la app las calcula con la fecha de examen editable (la semana 20 termina ese día) y, si no hay fecha, muestra las semanas sin días. Las tareas se marcan en el progreso del navegador y se pueden añadir tareas propias.

En cada simulacro se usan los IDs de `sets[].questionIds` en el orden del archivo para distinguir las preguntas ordinarias de las de reserva. Si no está esa lista, se usa el campo `s` de cada pregunta. Una misma pregunta puede estar en varios simulacros sin aparecer duplicada en el banco.
