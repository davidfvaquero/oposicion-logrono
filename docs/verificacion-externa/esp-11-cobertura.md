# Verificación de la cobertura nueva: Específico 11 (preguntas 21–35 y tarjetas 8–11)

Fecha: 23/12/2026. Verificador: perfil `haiku` (tarea t_d6b65c90). Revisa las 15 preguntas nuevas (e11-q21 a e11-q35) y las 4 tarjetas nuevas. Cada pregunta nueva tiene fuente leída en esta pasada o se sustituyó.

## Cómo leí las fuentes

- Solo fuentes públicas. Las fuentes privadas del proyecto no se citan por nombre.
- Lectura completa: no hubo. Varias fuentes solo se pudieron leer en fragmentos (ver «Límites»).
- Un fragmento leído cuenta como fuente leída solo si contiene el dato que la pregunta usa.

## Fuentes y URL

- Real Decreto 106/2008, de pilas y acumuladores: https://www.boe.es/buscar/act.php?id=BOE-A-2008-2387
- REBT, ITC-BT-28, locales de pública concurrencia: https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-28
- Universidad de Córdoba, «Tema 6: Acumuladores»: https://www.uco.es/~iq2sagrl/Fuentes%20energia/TranspTema6.pdf
- Universidad de Valladolid, «Tecnologías de Baterías» (TFG, 2019): https://uvadoc.uva.es/handle/10324/37778
- Ficha divulgativa FD-113, «Seguridad en los locales de carga de baterías de acumuladores eléctricos de plomo-ácido sulfúrico»: https://issl.carm.es/wp-content/uploads/fd-113.pdf
- INSST, NTP 617, locales de carga de baterías de plomo-ácido: https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/18-serie-ntp-numeros-611-a-645-ano-2003/ntp-617-locales-de-carga-de-baterias-de-acumuladores-electricos-de-plomo-acido-sulfurico
- Winercon, «Tipos de SAI: online, interactivo u offline»: https://winercon.es/guias/tipos-de-sai/
- Salicru, manual de usuario del SAI SLC CUBE3+ (edición en inglés; copia en Internet Archive): https://archive.org/details/manualzilla-id-7321451

## Resultado por pregunta

| id | estado | fuente leída | qué dice |
|---|---|---|---|
| e11-q21 | REFORMULADA (fuente cambiada) | Introducción de la NTP 617 (INSST); cifras de celda del trabajo de la Universidad de Córdoba (tema 6) | Los 12 V se obtienen conectando elementos en serie. Celda de plomo-ácido: 2,15 V cargada, 1,98 V descargada. 6 × 2 V = 12 V. La clave 6 se mantiene. |
| e11-q22 | CONFIRMADA (apartado corregido) | Universidad de Córdoba, tema 6, apartado 6.1.1 e) Electrolito | Densidad 1,27–1,30 kg/L con batería cargada; 1,1 kg/L descargada. Concentración 40 % cargada y 16 % descargada. Densidad baja = batería descargada. |
| e11-q23 | SUSTITUIDA | Ficha FD-113 (resumen de la NTP 617) | Suelo impermeable, resistente a ácidos y con pendiente para derrames. Materiales incombustibles. |
| e11-q24 | CORREGIDA (explicación y fuente) | Ficha FD-113 (resumen de la NTP 617) | El gas se genera débilmente al inicio o en reposo, y aumenta hacia el final de la carga, sobre todo con sobrecarga. Se quitó «los gases siguen una hora tras desconectar» (no aparece en la fuente). |
| e11-q25 | CONFIRMADA (fuente cambiada) | Ficha FD-113 (resumen de la NTP 617) | Límite inferior de explosividad del hidrógeno: 4 % en volumen de aire. Superior: 79 %. |
| e11-q26 | SUSTITUIDA | Ficha FD-113 (resumen de la NTP 617), «modo de realizar la carga» | Al terminar la carga: primero el cargador de la red, después los conectores de la batería; los tapones se vuelven a colocar al final. La pregunta anterior (polo negativo a masa) no aparecía en ninguna fuente leída. |
| e11-q27 | CORREGIDA (fuente y explicación) | Glosario del trabajo de la Universidad de Valladolid (siglas) | AGM = «Absorbed Glass Mat», electrolito absorbido en fibra de vidrio. VRLA = batería de plomo-ácido sellada y regulada por válvula. Se quitó lo de «recombinación» (no leído). |
| e11-q28 | CORREGIDA (explicación) | Trabajo de la Universidad de Valladolid, apartado 3.3.2 (SAI o UPS) | Off-line: la red pasa sin filtro a los equipos; la batería entra casi instantáneamente al fallar. Antes decía «filtrado básico» y «pocos milisegundos»: no coincide con la fuente. |
| e11-q29 | CORREGIDA (explicación) | Trabajo de la Universidad de Valladolid, apartado 3.3.2 | Interactivo: AVR integrado (buck/boost), regula fluctuaciones de ±15 % sin que entren las baterías. Se quitó «autotransformador» (no aparece). |
| e11-q30 | CONFIRMADA CON FUENTE SECUNDARIA | Guía comercial Winercon (tabla con clasificación IEC 62040-3: VFD, VI, VFI). Ficha del fabricante SLC CUBE3+ (on-line de doble conversión, VFI) | VFI = tensión y frecuencia de salida independientes; doble conversión. La norma IEC/UNE no se pudo leer (ver «Límites»). |
| e11-q31 | CORREGIDA (fuente y explicación) | Manual de usuario del SAI SLC CUBE3+ (fabricante), apartado de bypass | Si el ondulador no mantiene la tensión por sobrecarga, cortocircuito, límite de corriente o fallo, el bypass alimenta la carga desde la red. Se quitó «transferencia instantánea» (no aparece). El número de apartado no se verificó. |
| e11-q32 | SUSTITUIDA | Manual SLC CUBE3+, apartado de paralelo | Hasta cuatro unidades en paralelo, mismo modelo, sin hardware adicional. La pregunta anterior (bypass de mantenimiento) no se pudo leer. |
| e11-q33 | SUSTITUIDA | Manual SLC CUBE3+, modo Smart ECO | Smart ECO no asegura estabilidad perfecta de frecuencia, tensión ni forma de onda. Viene desactivado de fábrica. La pregunta anterior (final de autonomía) no se pudo leer. |
| e11-q34 | SUSTITUIDA | Manual SLC CUBE3+, funcionamiento con red | Con red presente, el rectificador convierte la entrada en continua y alimenta el inversor y el cargador de baterías. La pregunta anterior (visita anual del pliego) no se pudo leer. |
| e11-q35 | SUSTITUIDA | Manual SLC CUBE3+, modo Smart ECO | La detección de parámetros fuera de margen puede tardar hasta 3 ms. La pregunta anterior (autonomía 5 min al 70 %) no se pudo leer. |

## Tarjetas nuevas (8–11)

| tarjeta | estado | fuente leída | qué dice |
|---|---|---|---|
| Tensión de una celda de plomo-ácido (unos 2 V; 6 celdas = 12 V) | CONFIRMADA | NTP 617, introducción; trabajo de la Universidad de Córdoba, tema 6 | Baterías de 12 V en serie; celda ~2 V. |
| Qué indica una densidad baja del electrolito | CONFIRMADA | Universidad de Córdoba, tema 6, apartado 6.1.1 e) | Densidad baja = batería descargada (16 % de ácido frente a 40 % cargada). |
| Límite inferior de explosividad del hidrógeno (4 %) | CONFIRMADA | Ficha FD-113 | 4 % inferior, 79 % superior. |
| Clasificación EN 62040-3 del SAI de doble conversión (VFI; VI y VFD) | CONFIRMADA CON FUENTE SECUNDARIA | Winercon (tabla); ficha SLC CUBE3+ | VFI = doble conversión. VI = interactivo. VFD = off-line. |

## Opciones (longitud y distractores)

- Revisé las 15 preguntas nuevas: las 4 opciones tienen longitud parecida. En q33 la respuesta correcta no es la más larga.
- No hay distractores de broma. Cada distractor es una afirmación plausible y falsa para el tema (por ejemplo, «el paralelo no está permitido» o «la celda tiene 12 V»).
- Ninguna opción usa «todas» ni «ninguna».

## Límites (lo que no pude leer)

- **NTP 617 (INSST)**: el texto completo no sale por el extractor. Leí la introducción y la ficha FD-113, que es un resumen de la NTP. Las preguntas de hidrógeno y de carga se apoyan en ese resumen.
- **Trabajo de la Universidad de Córdoba (tema 6)**: leí solo fragmentos (electrolito y densidades). La sulfatación y la recombinación no las pude comprobar; se quitaron de las preguntas y de la guía.
- **Trabajo de la Universidad de Valladolid (TFG)**: leí fragmentos (SAI off-line, interactivo, on-line y glosario).
- **Manual del SAI**: el extractor dio solo parte del texto. Leí los párrafos de bypass, rectificador, paralelo y Smart ECO. Los números de apartado no se pudieron comprobar. El manual leído es el del fabricante (Salicru, modelo SLC CUBE3+). No pude confirmar que la copia citada antes como de la Universidad de Alicante sea la misma; por eso la fuente se cita como manual del fabricante.
- **UNE-EN IEC 62040-3**: la norma es de pago y no se pudo leer. VFI se confirma con fuente secundaria (guía comercial y ficha del fabricante). Si se quiere la norma, hace falta acceso a AENOR o un texto público equivalente.
- **Pliego de la UPV/EHU (SAI)**: el enlace del perfil de contratante solo devuelve la página de descarga, no el PDF. Las dos preguntas que usaban ese pliego (q34 y q35) se sustituyeron.
- **Guía del tema**: quité las frases no comprobadas (sulfatación, gases durante una hora, negativo a masa, autonomía 5 min al 70 %). Lo que queda de la guía sobre SAI y baterías viene de las fuentes de esta tabla. Las frases sobre pilas (RD 106/2008) y ITC-BT-28 son de la pasada anterior y no se han vuelto a comprobar en esta revisión.

## Estado global

- Preguntas nuevas (15): 0 eliminadas. 2 CONFIRMADAS (q22, q25), 1 CONFIRMADA CON FUENTE SECUNDARIA (q30), 5 CORREGIDAS (q24, q27, q28, q29, q31), 1 REFORMULADA (q21), 6 SUSTITUIDAS (q23, q26, q32, q33, q34, q35). Total: 15.
- Tarjetas nuevas: 4 de 4 confirmadas (una con fuente secundaria).
- Validador: 0 errores, 3 avisos (temas 6, 9 y 26, fuera de este bloque). Tests: 24 OK. Montaje: 897 preguntas.

## Pendiente

- Los informes antiguos `esp-11.md` y el resumen anterior dicen que el SAI se retiró. Están desfasados y no los he tocado.
- Si David quiere SAI con la norma delante, hace falta acceso a la norma IEC/UNE.
- El apartado exacto del manual y del tema 6 de Córdoba debe comprobarse con el texto completo.
