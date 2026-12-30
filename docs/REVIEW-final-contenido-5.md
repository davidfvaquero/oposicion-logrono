# Revisión final de contenido, ronda 5

David: repetí las comprobaciones sobre `adf13f5`. El montaje ya funciona, el pack recoge las correcciones y las pruebas pasan. No cambié la app ni publiqué nada.

## Montaje y contenido

Copié los 40 borradores a un directorio temporal. `python3 herramientas/montar_pack.py --directorio <tmp>` salió con código 0. `cmp` contra los archivos de `HEAD` dio 0 para `app/packs/oposicion-fp2.json` y `app/packs/index.json`: ambos son idénticos byte a byte.

- `e25-q34`: ahora pregunta «¿Quién establece el Registro Estatal de Planes de Autoprotección?». La clave es la Dirección General de Protección Civil y Emergencias. Abrí el [BOE de la Orden INT/1068/2026](https://www.boe.es/diario_boe/txt.php?id=BOE%2DA-2026-21144). El anexo de la directriz, apartado 2.3.4, letra b), atribuye a esa Dirección General «Establecer el Registro Estatal de Planes de Autoprotección». La letra b figura en la explicación y en la ficha que resuelve `src`. El 2.7.1 trata el registro en general; no es la cita de esa atribución.
- `e10-q25`: ahora solo pregunta la clase. La [ITC-BT-09, §9 del REBT](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-9) dice: «Las luminarias serán de Clase I o de Clase II». Comprobé también el IP 23 en la [Guía BT-09 del Ministerio](https://industria.gob.es/Calidad-Industrial/seguridadindustrial/instalacionesindustriales/baja-tension/Paginas/guia-tecnica-aplicacion.aspx), §7.1, página 18 del PDF. Es una guía no vinculante. El IP queda en la explicación, no en la respuesta reglamentaria. Los informes de Esp. 10 reflejan el cambio.

Los seis registros del pack coinciden completos con sus borradores y contienen estos cambios frente a `d098aac`:

| ID | Cambio que ya está en el pack |
|---|---|
| `e02-q04` | Caída de tensión de la regla general: menos del 3 % en alumbrado y del 5 % en otros usos. |
| `e02-q18` | Se pregunta la dotación mínima: un diferencial por cada cinco circuitos instalados. |
| `e02-q30` | La explicación cita la regla de conexiones y la excepción de la ITC-BT-21, §3.1. |
| `e04-q20` | La explicación precisa el criterio de 50 V con la máxima corriente de defecto. |
| `e06-q07` | La opción y la explicación precisan que el autogenerador produce para necesidades propias de forma subsidiaria. |
| `e25-q36` | La explicación distingue la función del jefe de intervención y aclara que la [NTP 361 del INSST](https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/10-serie-ntp-numeros-331-a-365-ano-1995/ntp-361-planes-de-emergencia-en-lugares-de-publica-concurrencia) es orientación técnica, no norma. |

Los cuatro informes REBT siguen enumerando 35, 21, 31 y 42 preguntas. El de Esp. 25 enumera 16 (`e25-q21` a `e25-q36`) y las tres tarjetas nuevas están en el pack. Los 15 ítems de la muestra de ronda 4 conservan las mismas preguntas, opciones, claves y explicaciones; seis cambian de texto en `src` sin cambiar el apartado citado.

## Privacidad

- Crucé rutas y contenido de los 181 archivos de `git ls-files` con 85 raíces distintas de al menos 8 caracteres y 168 nombres completos de `fuentes/pdf` y `fuentes/txt`. Búsqueda literal: **0 coincidencias** en `HEAD`, en el índice y en disco. Las referencias señaladas en ronda 4 ya no aparecen en los lugares indicados; tampoco en las URL de las dos preguntas de Esp. 4.
- Busqué 22 nombres y dominios de buscadores: **0 coincidencias de nombres o URL de búsqueda**. La búsqueda adicional por subcadena dio dos resultados en `ejemplo/index.html` (líneas 7 y 9): son peticiones al servicio de tipografías, no al buscador.
- `git ls-files`: **0 PDF**. Este resultado es para la versión actual. La búsqueda literal todavía da 41 pares raíz–archivo en el commit anterior `3b46245`. No limpié el historial ni comprobé un despliegue. Esta búsqueda no detecta datos del Plan que estén parafraseados.

## Pruebas y volumen

| Comprobación | Resultado |
|---|---|
| `python3 herramientas/validar_pack.py` | 0 errores y 0 avisos, tanto en el pack versionado como en el temporal. |
| `python3 -m unittest herramientas.test_packs` | 24/24 OK. |
| `python3 herramientas/probar_app.py` | OK en 390×844 y 1280×800. |
| `python3 herramientas/probar_app.py --real` | OK en ambos tamaños. También pasó con `--real --packs <tmp>`. |

Conté 913 preguntas con ID único. Los 40 temas tienen entre 20 y 36 preguntas. En cada uno de los 10 simulacros hay 75 IDs válidos, sin repetir dentro del simulacro: 18 generales y 52 específicas puntuables, más 1 general y 4 específicas de reserva. La respuesta correcta es la única opción más larga en 175 de 913 (19,17 %); contando empates, 317 de 913 (34,72 %). Ambos valores están por debajo del 40 %.

VEREDICTO: APROBADO
