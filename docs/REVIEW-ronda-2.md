# Ronda 2 · Informe para David

VEREDICTO: NO APROBADO

Revisado el estado local `989dc34` frente a `docs/REVIEW-final.md`. El tema de contadores ya sirve para estudiar. La longitud ya no regala el examen. No hace falta rehacer el banco entero: quedan preguntas concretas que admiten otra lectura, huecos del temario y el cambio de nombres.

## Qué se cierra y qué queda

| Hallazgo anterior | Estado y prueba |
|---|---|
| Específico 30 y su informe | **Cerrado el desvío de tema.** Las 20 preguntas, la guía y las cinco tarjetas tratan de contadores, registro y rendimientos REAc/REA/Ke, no de cuentas financieras. El informe cita la *Guía técnica de contabilización de consumos* del IDAE y separa sus apartados. La guía es de 2007; sus factores no se certifican como vigentes. Véase la ambigüedad de q06 abajo. |
| Longitud | **Cerrado con el criterio del validador:** correcta estrictamente más larga en 70/800 (8,75 %; límite global 40 %). Máximo: General 7, 5/20 (25 %; límite por tema 35 %). Sin el borrador de ejemplo. Si se incluyen empates son 200/800 y el máximo sube a 12/20; en un empate la longitud no identifica una sola respuesta. |
| Distractores de broma | **Parcial.** De 106 preguntas con dos falsas que empiezan por «Solo», «Nunca» o «Nada» queda una (`e30-q15`), con alternativas técnicas. `g08-q16` ya no dicta la respuesta. Pero en `e32-q07` aún se descarta sin saber nada «Juegos y aplicaciones de entretenimiento…»; en `tema-40.json:327`, «Jugar a videojuegos…». Cambiar el comienzo de la frase no arregla el contenido. No quedan enunciados idénticos en los 800. |
| Cobertura · Específico 2 | **Parcial.** Hay cuadro, circuitos, canalización, sobreintensidades, contactos y puesta a tierra. En las 20 preguntas no hay un caso de puesta en servicio ni de documentación. El anexo sí los pide. |
| Cobertura · Específico 10 | **Cerrado.** q01–07: componentes, interior/exterior y eficiencia; q08–16: sensores y regulación; q17–20: conservación y alumbrado exterior. |
| Cobertura · Específico 11 | **Parcial.** q01–13 cubren tipos y construcción de pilas y baterías; q14–20, cargas, componentes y control de un SAI. No se pregunta cómo diagnosticar una avería de batería ni cómo mantenerla; el test de un modelo de SAI no sustituye esos epígrafes del anexo. |
| Cobertura · Específico 13 | **Parcial.** Las nueve exigencias ya aparecen una por una en q12–20. Se pregunta qué riesgo cubre cada una, no cómo aplicar un requisito del DB-SUA. No confundir la Parte I, art. 12, con el desarrollo del Documento Básico. |
| Formato y nombres | **Formato cerrado; nombres abiertos.** Los 40 borradores tienen `sources`, `questions`, `guide`, `cues`. Siguen llamándose `tema-01` a `tema-40`: el Específico 2 sigue en `tema-10`. Renombrar y adaptar el montador en el mismo cambio, manteniendo los IDs del pack. |
| Privacidad | **Cerrado en `docs/verificacion`.** Sin coincidencias con los nombres completos del inventario privado local; las tres menciones a documentos `.txt` son al resumen público del anexo. **Fuera de esa carpeta sigue pendiente:** `docs/REVIEW-final.md:55` y `docs/REVIEW-datos.md:40,55` conservan nombres privados. No se reproducen aquí. |
| `PENDIENTES.md` | **Parcial.** Ya enumera los siete bloques, no da por resuelta la cobertura y reconoce el cambio de nombres. Añadir los huecos concretos de los Específicos 2 y 11 y separar los distractores absurdos de la métrica de prefijos. |

## Claves: muestra dirigida de 40, no de 800

Letras en el orden de opciones guardado, A–D. Cada fila da, en el mismo orden, los IDs, las letras y los hechos contrastados con texto local. No se observó un índice desplazado por el barajado; eso **no** convierte en inequívocas las 40 preguntas.

| IDs | Letras | Contraste |
|---|---|---|
| `g07` q01,02,03,04,16 | B A D A C | Ley 39/2015; sometimiento a la ley y al Derecho; iniciación; impulso de oficio; legalidad y tipicidad. Contrastadas con los apartados de procedimiento y potestad sancionadora del material local. Referencias primarias: Constitución art. 103.1; Ley 39/2015 arts. 54 y 71.1; Ley 40/2015 arts. 25 y 27. Para q04 el resumen local apoya la regla, no reproduce literalmente el artículo. |
| `g08` q01,02,03,04,16 | A D D C A | Ley 31/1995 de Prevención de Riesgos Laborales: objeto (art. 2), evitar riesgos (15.1.a), comité desde 50 trabajadores y composición paritaria (38.2), combatir riesgos en origen (15.1.c). |
| `e02` q01–05 | C C B B B | RD 842/2002; REBT art. 2.1 (1.000 V CA y 1.500 V CC); ITC-BT-19 §2.2.2 (vivienda, resto de instalaciones y sección del neutro). Reservas en q03–04 abajo. |
| `e10` q01–05 | A A B C D | *Sistemas de alumbrado interior y exterior*: introducción, alumbrado inteligente, tabla de tecnologías interior/exterior e indicadores de eficiencia. Componentes; control por sensores; paneles y luminarias lineales; proyectores y balizas; pérdida de luz. q01 da la mejor lista, no una lista completa: faltan protecciones. |
| `e11` q01–05 | B B A C D | *referencia privada retirada*, clasificación, funcionamiento de la celda, tipos comercializados y acumuladores Ni-Cd: recarga; agrupación de celdas; electrodos y electrolito; zinc-carbono/alcalinas; construcción descrita para Ni-Cd. |
| `e13` q01–05 | B D C A D | Código Técnico de la Edificación, Parte I: objeto y requisitos (art. 1), RD 314/2006 de 17 de marzo (norma aprobatoria, no art. 1), dos partes (art. 3), documentos reconocidos sin carácter reglamentario (art. 4). |
| `e30` q01–05 | C A D B D | *Guía técnica de contabilización de consumos* (IDAE), §§1–2.3 y tabla 1: recomendación por encima de 70 kW; eficiencia estacional; volumen para ACS; 30–90 °C; corrector por encima de 55 mbar relativos. |
| `e30` q06–10 | D A C B A | Misma guía, §§2.3–2.5: condiciones normales en presión relativa; homologación nacional del contador de gasóleo según la guía de 2007; filtro antes del contador; clases 1 y 2; medida semiindirecta por encima de 80 A trifásica o 60 A monofásica. |

## Problemas nuevos que requieren arreglo

- 🟠 **Dos lecturas válidas de una presión:** `e30-q06` ofrece C (1.013 mbar) y D (0 mbar), ambas a 0 °C. D corresponde a la presión **relativa** de la guía; C expresa prácticamente la misma condición en presión **absoluta**. El enunciado no fija la referencia. Pedir presión relativa explícitamente y revisar las cuatro opciones.
- 🟠 **Límite eléctrico mal formulado:** en `e02-q03` se pregunta qué máximo se admite y B admite el 3 %. ITC-BT-19 §2.2.2 exige **menos del 3 %**. En q04 el enunciado generaliza a todo lo que no sea vivienda: falta excluir el caso industrial alimentado directamente en alta tensión con transformador propio (4,5 % y 6,5 %). Corregir el alcance antes de puntuar ambas.
- 🟠 **La referencia no prueba la respuesta:** `g07-q16` remite al procedimiento de la Ley 39/2015 para una regla de legalidad y tipicidad de la Ley 40/2015 (arts. 25 y 27). Corregir `src`; también precisar `g07-q02` y `e13-q03` según la tabla.
- 🟠 **Prueba real intermitente:** `python3 herramientas/probar_app.py --real` pasó en móvil, pero en escritorio esperaba «Nivel 1: 1» tras recargar y encontró «Nivel 1: 2» (`herramientas/probar_app.py:227`). La segunda ejecución pasó en ambos tamaños. Revisar el estado inicial y qué tarjeta cambia; un reintento verde no prueba la causa ni demuestra un fallo de usuario.

**Pruebas reproducidas:** `python3 herramientas/montar_pack.py`: 800 preguntas, 10 simulacros, sin diferencia en los archivos versionados. `python3 herramientas/validar_pack.py`: 40 temas de 20, 0 errores y 0 avisos. `python3 -m unittest herramientas.test_packs`: 20 pruebas correctas. `python3 herramientas/probar_app.py`: pasó en móvil y escritorio. El resultado con `--real` figura arriba. No se modificaron preguntas, fuentes ni herramientas.

## Actualización (tercera ronda, 22-12-2026)

Los cuatro problemas 🟠 de este informe están corregidos: `e30-q06` pide la
presión relativa; `e02-q03` y `e02-q04` ajustan el 3 % y el alcance industrial;
`g07-q16` cita la Ley 40/2015 (arts. 25 y 27) y `g07-q02` la Constitución
(art. 103.1); `e13-q03` cita el RD 314/2006. La prueba `--real` pasó tres veces
seguidas en móvil y escritorio tras corregir la clave de progreso de las
tarjetas (pistas repetidas compartían nivel). También se cerraron los huecos de
cobertura de los Específicos 2, 11 y 13, se sustituyeron los distractores de
broma de `e32-q07` y `e32-q17`, se renombraron los borradores y se quitaron los
nombres privados que quedaban en `REVIEW-final.md` y `REVIEW-datos.md`.
