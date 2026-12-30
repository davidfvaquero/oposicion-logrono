# Revisión estricta de documentación

David: revisión de `docs/`, `.gitignore`, historial y privacidad. No cambié otros archivos. En el historial revisado no vi PDF ni archivos de la copia local de la fuente (fuera de Git) versionados. Sí vi estos problemas:

1. 🔴 **Privacidad: se revelan rutas y nombres de fuentes privadas.** `docs/PENDIENTES.md:3-12` nombra dos PDF privados y muestra sus rutas internas. También hay rutas a la copia local de la fuente (fuera de Git) en `docs/verificacion/tema-26.md:3` y `docs/verificacion/tema-33.md:3`, entre otros informes. **Arreglo:** quita rutas y nombres privados de los documentos versionados; deja solo el estado del trabajo y guarda el detalle en notas locales excluidas de Git.

2. 🟠 **Hay copias extensas de documentos externos.** `docs/bases-bor-2026-12-14.txt:1-591` contiene el texto completo de las bases; `docs/temario-anexo.txt:1` contiene el anexo entero en una sola línea. Aunque sean textos oficiales, son copias largas y no hacen falta dentro del repositorio público. **Arreglo:** conserva el enlace y la referencia de publicación; sustituye el texto copiado por un resumen propio y breve.

3. 🟠 **La protección de Git no bloquea PDF ni capturas.** `.gitignore:1-3` ignora la copia local de la fuente (fuera de Git), pero no archivos PDF ni imágenes de capturas. Ahora no encontré esos archivos versionados ni en el historial revisado. **Arreglo:** añade reglas para PDF y capturas; antes de cada commit, revisa los archivos preparados y el historial.

4. 🟠 **Varios informes no dejan prueba suficiente para repetir la revisión.** Por ejemplo, `docs/verificacion/tema-13.md:3-6` dice que se revisaron 20 preguntas, pero no identifica cuáles, qué fuente exacta se comprobó ni qué criterio se aplicó. **Arreglo:** por cada bloque, anota los identificadores revisados, la referencia pública concreta y los cambios o dudas; no afirmes una revisión completa si no queda rastro comprobable.

5. 🟡 **No hay README en la raíz.** No existe `README` ni `README.md`; el informe de uso está en `docs/INFORME.md`. **Arreglo:** añade un README breve que enlace al informe y diga cómo abrir la app y dónde están los pendientes.

VEREDICTO: NO APROBADO
