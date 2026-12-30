# Verificación externa de la cobertura nueva — Específico 31 (esp-31-cobertura)

Fecha de comprobación: 23-12-2026. Alcance: las 15 preguntas nuevas de autómatas programables (e31-q37 a e31-q51) y las 4 tarjetas nuevas (ciclo, watchdog, 4-20 mA, forzado de E/S). Las 21 preguntas anteriores no se tocan aquí.

## Fuentes abiertas leídas

Son manuales docentes y notas técnicas públicas. No son normativa; el pack las marca como «Fuente técnica (no normativa)».

- Boix, Saigí y Zabaleta, «Automatismos eléctricos programables», Edicions UPC, edición de 1998. Libro de acceso abierto: https://upcommons.upc.edu/handle/2099.3/36355 (texto completo leído, capítulos 5.2.2, 5.2.3, 6.2.5, 8.1, 8.3, 8.8, 9.1, 9.5).
- Universidad Miguel Hernández de Elche, «Autómatas programables», tema 2 (ISA-UMH): https://isa.umh.es/isa/es/temas/plc/doc/Tema2.PDF (leído en el PDF completo; páginas de interfaces de E/S, memorias y arquitectura).
- Universidad de Vigo, «Equipos para la automatización industrial: autómatas programables» (diapositivas del tema 3): https://tv.uvigo.es/uploads/material/Video/1382/ISAD_Tema3_2.pdf (leídas: lenguajes IEC 61131-3).
- INSST, NTP 1117 «Consignación de máquinas» (2018), apartado 3: https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/32-serie-ntp-numeros-1101-a-1135-ano-2018/ntp-1.117-consignacion-de-maquinas
- INSST, NTP 946 «Máquinas: diseño de las partes de los sistemas de mando relativas a la seguridad» (2012), tabla 1 de niveles PL: https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/27-serie-ntp-numeros-926-a-960-ano-2012/nota-tecnica-de-prevencion-ntp-946

Nota: la página de la NTP 946 se pudo leer solo en parte. La tabla 1 (niveles PL a–e y su probabilidad media de fallo peligroso por hora) sí apareció completa. Lo demás de la NTP 946 se leyó por fragmentos.

## Tabla por pregunta

| id | estado | fuente leída (apartado) | qué dice |
|---|---|---|---|
| e31-q37 | CONFIRMADA | Boix et al., cap. 5.2.2 (ciclo de scan) | Paso 1 del ciclo: leer las entradas y guardarlas en la tabla de imágenes de entrada. |
| e31-q38 | CONFIRMADA (explicación corregida) | Boix et al., cap. 8.3 b) | El watchdog comprueba que el ciclo no sobrepasa un tiempo fijado como límite. Se quitó «avisa o lleva a parada», que la fuente no dice. |
| e31-q39 | CONFIRMADA (explicación recortada) | UMH tema 2, interfaces de E/S | Entradas con separación galvánica (optoacopladores). Se quitó la frase de ruido y sobretensiones, que la fuente no recoge en ese punto. |
| e31-q40 | CORREGIDA (enunciado) | UMH tema 2, tipos de salida; Boix et al., cap. 5.2.3 | Salidas estáticas por triac: «a 220 Vca máximo»; el triac sirve solo en alterna. El enunciado decía 230 V, que no cuadra con el dato de la fuente; se quitó. |
| e31-q41 | CONFIRMADA | Boix et al., caps. 5.2.3 y 8.8 | 4-20 mA: el 0 mA solo aparece con avería; una interrupción da menos de 4 mA. La clave (delatar la rotura) es correcta. |
| e31-q42 | CONFIRMADA | Boix et al., cap. 5.2.3 | Hilo trenzado y apantallado para analógicas; pantalla a tierra en el lado del autómata; cortocircuitar las entradas de tensión no usadas. |
| e31-q43 | REFORMULADA (enunciado) | UMH tema 2, memorias de programa | En desarrollo y depuración se usa RAM con batería; después se graba en EPROM o EEPROM (no volátiles). El enunciado decía «puesta en marcha»; se cambió a «desarrollo y depuración», que es lo que dice la fuente. |
| e31-q44 | CONFIRMADA (distractores cambiados) | Vigo, diapositivas IEC 61131-3 | Básicos: LD, FBD, IL. Avanzados: SFC y ST (texto estructurado). La clave es la única con los cinco lenguajes. Se reescribieron los tres distractores que no eran plausibles. |
| e31-q45 | CONFIRMADA (explicación corregida) | Boix et al., cap. 6.2.5 y 8.6–8.7 | GRAFCET: etapas y transiciones. Permite ver qué etapas están activas y cuánto tiempo lleva activa cada una. |
| e31-q46 | CONFIRMADA (explicación corregida) | Boix et al., cap. 9.5 | Forzar = escribir un valor en la tabla de entradas o de salidas, independiente del proceso. Una entrada forzada a 1 no enciende su piloto. Se quitó «conviene retirarlo al terminar», que la fuente no dice. |
| e31-q47 | CONFIRMADA | Boix et al., cap. 9.1 | Programar en modo PROG. Modificar en RUN es posible en algunos equipos, pero «es aconsejable no hacerlo». |
| e31-q48 | CONFIRMADA | Boix et al., cap. 8.1 a) | «Cambiar la pila de un autómata cada año» es el ejemplo exacto de preventivo sistemático. |
| e31-q49 | CORREGIDA (enunciado y clave) | Boix et al., cap. 8.3 k) | La fuente dice que el diagnóstico «puede» dar el tipo de error, la línea y la fecha y hora en que ocurrió. Se cambió «suele» por «puede» y «de la parada» por «en que ocurrió». |
| e31-q50 | CORREGIDA (redacción de la clave) | INSST NTP 1117, apartado 3 | La consignación son cuatro acciones: separación de las fuentes, bloqueo cuando sea necesario, disipación o retención de la energía, y verificación. La clave antes solo decía «disipar»; ahora dice «disipar o retener» y «bloquear si hace falta». Se ajustaron los distractores a la misma longitud. |
| e31-q51 | CONFIRMADA | INSST NTP 946, tabla 1 | Los niveles de prestaciones PL van de la a a la e, con su probabilidad media de fallo peligroso por hora. La clave es correcta. |

## Tarjetas nuevas

| tarjeta | estado | fuente leída | qué dice |
|---|---|---|---|
| Tiempo de ciclo | CONFIRMADA | Boix et al., caps. 5.2.2 y 8.3 e) | Duración de un ciclo completo: entradas, programa y salidas. El watchdog no es ese tiempo. |
| Watchdog | CORREGIDA | Boix et al., cap. 8.3 b) | Vigila que el ciclo no sobrepase un tiempo máximo fijado como límite. Se quitó «avisa o lleva a parada», que la fuente no dice. |
| 4-20 mA | CONFIRMADA | Boix et al., caps. 5.2.3 y 8.8 | Cero vivo: menos de 4 mA indica rotura o captador averiado. |
| Forzado de E/S | CORREGIDA | Boix et al., cap. 9.5 | Obliga a una entrada o salida a un estado fijo, independiente del proceso. Una entrada forzada a 1 no enciende el piloto. Se quitó «se retira al acabar la prueba», que la fuente no dice. |

## Guía del tema (tres frases corregidas)

- «Los módulos llevan optoacopladores» pasó a «Muchos módulos llevan optoacopladores». La fuente habla de equipos con separación galvánica, no de todos los módulos.
- «buffer del módulo» pasó a «pilotos luminosos de las tarjetas de E/S». El buffer no aparece en la fuente.
- La consignación de la guía sigue la misma redacción que la pregunta e31-q50.

## Cuenta por estado (15 preguntas nuevas + 4 tarjetas)

- CONFIRMADA sin cambio de clave: e31-q37, q41, q42, q47, q48, q51 (6). Tarjeta: Tiempo de ciclo y 4-20 mA (2).
- CONFIRMADA con explicación o distractores corregidos: e31-q38, q39, q44, q45, q46 (5).
- CORREGIDA (enunciado, clave o redacción): e31-q40, q49, q50 (3). Tarjetas: Watchdog y Forzado de E/S (2).
- REFORMULADA: e31-q43 (1).
- ELIMINADA: ninguna. Ninguna pregunta quedó sin fuente leída.

Clave: en las 15 preguntas, la clave es la opción correcta en todos los casos después de las correcciones. Las 4 opciones de cada pregunta tienen longitud parecida (la correcta nunca es la única mucho más larga). Ninguna opción es de broma.

## Comprobaciones

- `python3 herramientas/montar_pack.py` en una carpeta temporal con los borradores: correcto, con avisos solo en Esp. 6, 9 y 26.
- `python3 herramientas/validar_pack.py` sobre ese pack: 0 errores; 3 avisos (los mismos de antes).
- `python3 -m unittest herramientas.test_packs`: 24 tests OK.
- El pack versionado (`app/packs/oposicion-fp2.json`, `index.json`) no se volvió a escribir en el repo. Tiene cambios sin confirmar de otras tareas (esp-11 y otros), así que hay que volver a montarlo cuando esos cambios estén confirmados.
