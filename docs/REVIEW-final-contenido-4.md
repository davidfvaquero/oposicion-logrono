# Revisión final de contenido, ronda 4

David: el pack local abre y pasa las pruebas, pero no recoge todo lo revisado. El montaje desde los borradores falla. Quedan referencias privadas en texto versionado. No publiqué ni cambié la app.

## Qué falla

1. **El montaje no se reproduce.** Copié los 40 borradores a un directorio temporal y ejecuté `python3 herramientas/montar_pack.py --directorio <temporal>`. Falló: `e25-q34` apunta a `2.7.1.b`, que no está en `sources`. Tampoco es la cita correcta: el BOE atribuye el **establecimiento** del Registro Estatal a la Dirección General en **2.3.4.b**. El 2.7.1 habla del registro en general y no contiene esa letra. El pack montado todavía cita 2.3.4.b. Conviene preguntar quién «establece» el Registro, no quién «mantiene» el Registro. No registrar la cita errónea para hacer pasar el montaje.
2. **El pack montado va por detrás de los borradores.** Comparé los cinco informes, sus commits y los registros finales. En el pack faltan los cambios de contenido o explicación de `e02-q04`, `e02-q18`, `e02-q30`, `e04-q20`, `e06-q07` y `e25-q36`, además de cambios de cita. En `e10-q25` el informe dice que se reformuló la pregunta, pero el commit solo cambió `src`: el enunciado aún pide a la vez grado IP y clase. El REBT (ITC-BT-09 §9) fija clase I o II; el IP23 de esa pregunta viene de la Guía BT-09 §7.1, no de ese apartado reglamentario. Separar las dos cosas y ajustar el informe a lo que se cambie de verdad.
3. **La regla de nombres privados no pasa.** Confirmé nombres literales de archivos locales en `herramientas/extraer_texto.py` (líneas 5, 98 y 114) y nombres de subcarpetas en `docs/REVIEW-datos.md` (41, 43 y 112). No los copio aquí. Además, hay coincidencias literales de nombres de archivo dentro de URLs públicas en las citas de `e04-q22` y `e04-q25` (pack y borrador) y en tres informes anteriores: `esp-04-cobertura.md:13`, `esp-10.md:9` y `esp-30.md:7`, en `docs/verificacion-externa/`. No son rutas locales, pero contienen los mismos nombres; si la regla es literal, usar páginas oficiales de referencia sin esos nombres en la URL.

## Informes y contraste con fuentes oficiales

Están los cuatro informes REBT y el del Específico 25. Los informes REBT enumeran 35, 21, 31 y 42 preguntas, en ese orden por nombre de informe. Los cambios de `e02-q04`, `e02-q18` y `e06-q07` están en sus commits; `e10-q25` y `e25-q34` tienen los problemas indicados arriba. El informe del Específico 25 enumera 16 preguntas (`e25-q21` a `e25-q36`), no 15, y tres tarjetas nuevas. El ajuste de la explicación de `e25-q36` está en el borrador, no en el pack montado. La NTP 361 del INSST respalda la función de dirigir la extinción en el punto de la emergencia e informar al jefe de emergencia; es orientación técnica, no norma.

Muestra reproducible, semilla `1066999`: dos preguntas por informe REBT y siete del tramo nuevo del Específico 25. En el pack local cotejé enunciado, cuatro opciones, clave, explicación y apartado. Las 15 claves de esta muestra están respaldadas; eso no resuelve los fallos de integración ni los hallazgos adicionales.

| Pregunta | Fuente oficial | Qué confirma |
|---|---|---|
| `e02-q17` | REBT, ITC-BT-25 §2.3.1 | C1 a C5. La explicación abrevia C5: también incluye bases auxiliares de cocina. |
| `e02-q06` | REBT, art. 18.1.d | La instaladora emite el certificado tras terminar y verificar la instalación. |
| `e03-q06` | REBT, ITC-BT-28 §1 | Más de 100 personas en los demás locales, aparte de los supuestos BD2, BD3 y BD4. |
| `e01-q17` | RD 842/2002, artículo único | Ese real decreto aprueba el REBT y sus instrucciones. |
| `e06-q05` | REBT, ITC-BT-40 §2.c | Una generadora interconectada trabaja normalmente en paralelo con la red pública. |
| `e06-q06` | REBT, ITC-BT-40 §4.3 | El autoconsumo sin excedentes requiere un sistema que evite el vertido. |
| `e10-q23` | REBT, ITC-BT-09 §4 | Envolvente del cuadro: IP55 e IK10 como mínimo. |
| `e11-q15` | REBT, ITC-BT-28 §2.2 | Fuente propia: fallo del suministro o caída por debajo del 70 % nominal. |
| `e25-q24` | Orden INT/1068/2026, anexo II, cap. 4 | Planos de recorridos de evacuación y áreas de confinamiento; también de compartimentación. |
| `e25-q26` | Misma orden, anexo II, §6.1 | Clasificación por tipo de riesgo, gravedad y ocupación y medios humanos. |
| `e25-q29` | Misma orden, anexo II, §8.3 | Formación específica para actuar con personas de alta vulnerabilidad. |
| `e25-q27` | Misma orden, anexo II, §6.2.b | Identificar quién avisa y el centro de coordinación de atención de emergencias. |
| `e25-q28` | Misma orden, anexo II, cap. 7 | Integración con planes de ámbito superior. |
| `e25-q22` | Misma orden, anexo II, cap. 2 | Actividad y medio físico, con plano de situación y planos de plantas. |
| `e25-q25` | Misma orden, anexo II, cap. 5 | Mantenimiento preventivo y registro de inspecciones. |

Con la misma semilla sorteé 15 referencias distintas de esos informes y abrí sus textos oficiales. Todas respondieron HTTP 200 y localicé el apartado. Comparten URL cuando son apartados del mismo texto: [REBT consolidado](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099), ITC-BT-18 §§3.1 y 10; BT-19 §§2.9 y 2.2.2; BT-21 §1.2.1; BT-23 §3.2; BT-09 §9; BT-22; BT-40 §1; BT-28 §§2.2 y 2.3; BT-17 §1.3. [Orden INT/1068/2026](https://www.boe.es/diario_boe/txt.php?id=BOE%2DA-2026-21144), anexo II, caps. 2 y 5. [NTP 361 del INSST](https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/10-serie-ntp-numeros-331-a-365-ano-1995/ntp-361-planes-de-emergencia-en-lugares-de-publica-concurrencia). Abrí también la [guía del Ministerio](https://industria.gob.es/Calidad-Industrial/seguridadindustrial/instalacionesindustriales/baja-tension/Paginas/guia-tecnica-aplicacion.aspx) para separar el valor IP de la exigencia reglamentaria en `e10-q25`.

## Privacidad y pruebas

- Crucé el texto local del Plan (148 páginas, 20 con OCR) con el pack, `app/` y `docs/`, en disco y en el índice. Busqué dirección, personas, teléfonos, aforos y nombre del edificio. No confirmé datos concretos del Plan en esas rutas. El cotejo textual no descarta errores de OCR o datos parafraseados. No encontré URLs de buscadores ni PDFs en `git ls-files`. Los nombres de archivos y subcarpetas sí incumplen, como se indica arriba.
- Pack local montado: **913 preguntas** con IDs únicos. Los **40 temas** tienen al menos **20**. Los **10 simulacros** tienen **75 IDs válidos y únicos por simulacro**: 18 generales y 52 específicas puntuables, más 1 general y 4 específicas de reserva. El pack de `HEAD` al iniciar tenía 897 preguntas y no incluía las 16 nuevas de Esp. 25; las 913 estaban en el árbol de trabajo.
- Correcta como única opción más larga: **175/913 (19,17 %)**. Incluyendo empates en longitud: **316/913 (34,61 %)**. Los dos conteos cumplen el tope del 40 %.
- `python3 herramientas/validar_pack.py`: **0 errores, 0 avisos** sobre el pack que ya estaba montado. `python3 -m unittest herramientas.test_packs`: **24/24 OK**. `python3 herramientas/probar_app.py`: **OK en 390×844 y 1280×800**, también con `--real`. Pruebas locales, no del sitio publicado.

Para volver a revisar: corregir las citas y los informes, quitar las referencias privadas y montar de nuevo. Validar y probar el pack recién generado, no el anterior.

VEREDICTO: NO APROBADO
