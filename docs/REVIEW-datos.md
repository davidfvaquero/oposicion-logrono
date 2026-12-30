# Revisión estricta de datos: banco de preguntas FP II

- **Qué se revisa:** `app/packs/oposicion-fp2.json` (800 preguntas, 10 simulacros, 40 guías, 200 tarjetas) y `app/packs/borradores/` (41 ficheros).
- **Contra qué:** el texto privado de la copia local de la fuente (fuera de Git) y el resumen del anexo de las bases (`docs/bases-bor-2026-12-14.txt` y `docs/temario-anexo.txt`).
- **Revisor:** perfil opus, 22-12-2026. Solo lectura: no se ha modificado ningún dato.
- **Método:**
  - Recuentos automáticos sobre el JSON: temas, índices, longitudes, duplicados, simulacros y forma de los borradores.
  - Muestra aleatoria de **60 preguntas** con `random.Random(20261222).sample(questions, 60)`. Cada pregunta se ha comparado a mano con la frase de la fuente.
  - Los números de línea son de `app/packs/oposicion-fp2.json`, salvo que se indique otro fichero. Cada línea es la del campo `"id"` de la pregunta.

## Resumen en sencillo

La base técnica funciona: el pack es idéntico a los borradores, no hay ids rotos y en la muestra de 60 **ninguna clave de respuesta es falsa**. Hay tres problemas graves:

1. **Siete de los 32 temas específicos no tratan lo que piden las bases.** Seis son copia de otros temas y uno trata de contabilidad en lugar de contadores de energía. Afectan a 140 preguntas y a una media de 12 preguntas por simulacro.
2. **La respuesta correcta es la opción más larga en el 81 % de las preguntas.** Quien elija siempre la más larga aprueba los simulacros sin estudiar.
3. **Muchas preguntas se aciertan solo porque las opciones falsas son absurdas.** Ejemplos: «Tener un familiar bombero» o «Solo un camión».

## Hallazgos

### 1. 🔴 Los específicos 15 a 20 no cubren su tema oficial: repiten los temas 23 a 28

- **Dónde:**
  - `app/packs/borradores/tema-23.json` a `tema-28.json`, línea 4 (`name`) o bloque `sources`.
  - En el pack: preguntas `e15-q01` (l. 9179), `e16-q01` (l. 9519), `e17-q01` (l. 9859), `e18-q01` (l. 10199), `e19-q01` (l. 10539) y `e20-q01` (l. 10879), y sus guías y tarjetas.
- **Qué pasa:**

| Bloque | Bases (anexo) | Contenido actual | Lo mismo que |
| --- | --- | --- | --- |
| Específico 15 | Suministro y evacuación de agua, HS-4/HS-5 | RD 809/2021, equipos a presión | Esp. 23 |
| Específico 16 | Calefacción y ACS: calderas, circuitos, salas de máquinas | RD 614/2001, riesgo eléctrico | Esp. 24 |
| Específico 17 | Mantenimiento de calefacción y climatización, RITE IT.3 | RD 524/2023 y autoprotección | Esp. 25 |
| Específico 18 | Solar térmica | RD 513/2017, protección contra incendios | Esp. 26 |
| Específico 19 | RD 487/2022, legionelosis | CTE DB-SI | Esp. 27 |
| Específico 20 | Aire climatizado: confort, psicrometría, filtros | Mecánica y cerrajería | Esp. 28 |

- **Consecuencias:**
  - 120 preguntas preparan temas que ya están en otros bloques, y seis temas oficiales no tienen ni una pregunta.
  - Cada simulacro mete entre 7 y 18 de sus 75 preguntas de estos bloques o del bloque 30 (hallazgo 2).
  - Las fuentes correctas **sí existen** en la copia local del temario (fuera de Git): entre los documentos de los temas 17, 19 y 20 están el RD 487/2022 y la IT.3 del RITE.
  - `docs/PENDIENTES.md` solo menciona 17-20, no 15-16, y llama «Calderas de vapor» al tema 17. Según las bases, el 17 es el mantenimiento con RITE IT.3.
- **Arreglo:**
  1. Rehacer las preguntas, la guía y las tarjetas de los bloques 15-20 con las carpetas la documentación de los bloques correspondientes.
  2. Borrar las preguntas que repiten los temas 23-28. Aprovechar solo las que no estén repetidas.
  3. Corregir la tabla de `docs/PENDIENTES.md`.
  4. Volver a generar los simulacros.

### 2. 🔴 El específico 30 trata de contabilidad, no de contadores de energía

- **Dónde:** `app/packs/borradores/tema-38.json`, l. 4 y siguientes. En el pack, `e30-q01` … `e30-q20` (l. 14279 y siguientes) y la guía `e30-guia` (l. 15560).
- **Qué pasa:**
  - Las bases piden: «Contabilización de consumos. Equipos de medida. Contadores eléctricos, de agua, gas, energía térmica… REAC, REA, coeficiente de emisiones (KE). Registro de consumo».
  - Las 20 preguntas tratan de cuentas del Plan General Contable: 600 compras, 681/2819 amortización, IVA soportado o abono a proveedores.
  - Muchas citan como fuente el «RD 1514/2007 (PGC)», que no está en la copia local de la fuente (fuera de Git).
  - La fuente correcta sí está y no se ha usado: la guía técnica de contabilización de consumos del IDAE (2007), con unas 300 menciones de contadores y rendimientos.
- **Arreglo:** rehacer el bloque 30 entero, guía y tarjetas incluidas, con ese documento del IDAE. Quitar las referencias al PGC.

### 3. 🔴 La respuesta correcta es la opción más larga en 645 de 800 preguntas (80,6 %)

- **Dónde:** todo el pack. Los peores bloques son Esp. 6 y 25 (20/20), Esp. 10, 11, 16, 17, 24, 28 y 30 (19/20) y Esp. 14 (18/20).
- **Qué pasa:**
  - Si las opciones fueran neutras, la correcta sería la más larga en un 25 % de los casos.
  - La regla «elige la más larga» saca un 80 % en cualquier simulacro, y el aprobado está en el 50 %. La nota de práctica deja de medir lo que sabe David y le da una confianza falsa.
  - Barajar las opciones en la app no lo arregla.
- **Arreglo:**
  1. Igualar la longitud de las cuatro opciones: alargar las falsas con datos creíbles o recortar la correcta.
  2. Añadir a `herramientas/validar_pack.py` un aviso por bloque si la correcta es la más larga en más del 35 % de las preguntas.

### 4. 🟠 Opciones falsas absurdas o de relleno que regalan la respuesta

- **Dónde:** 224 preguntas (28 %) tienen dos o más opciones falsas que empiezan por «Solo…», «Nunca» o «Nada». En la muestra, 17 de 60 tienen opciones de broma. Ejemplos:
  - `e18-q06` (l. 10284): «Solo un camión», «Tener un familiar bombero».
  - `e18-q16` (l. 10454): «El color de los camiones de bomberos».
  - `e25-q19` (l. 12885): «Solo bonita», «Solo cara».
  - `e31-q13` (l. 14823): «Solo el carné de conducir».
  - `e32-q07` (l. 15061): «Solo juegos».
  - `e19-q13` (l. 10743): «Su precio», «Su color».
  - `g01-q12` (l. 1886).
  - `e17-q08` (l. 9978): trastero, oficina de dos personas o garaje de una plaza.
- **Enunciados que contienen la respuesta:**
  - `g08-q16` (l. 4334): el enunciado repite «combatir los riesgos en su origen».
  - `g07-q01` (l. 3739): la opción correcta repite el título que da el enunciado.
- **Bloques más afectados:** Esp. 10 (15), 11 (14), 6, 28 y 32 (13), 17 (10).
- **Arreglo:** cambiar las opciones falsas por datos reales parecidos: otra cifra, otro artículo, otro órgano o la lista con un elemento cambiado. Los revisores de la muestra proponen alternativas concretas para cada caso. Pedir al validador un aviso si hay más de una opción que empiece por «Solo».

### 5. 🟠 Cobertura parcial: varios bloques solo tocan una parte de su tema

- **Específico 2** (`tema-10.json`; `e02-q01` … `q20`, desde l. 4759): las 20 preguntas son de la ITC-BT-18. No hay ninguna sobre cuadro general de mando, circuitos, canalizaciones, protecciones contra sobreintensidades o contactos indirectos, ni sobre el resto del REBT, todo ello pedido en las bases.
- **Específico 10** (`tema-18.json`): solo trata el ámbito de la Guía-BT-09. Hay preguntas sobre la edición, el ministerio que la publica o la directiva de acceso de operadoras (`e10-q05` a `q08`, `q10`, `q15`). Falta el alumbrado interior, la eficiencia energética, los sensores y reguladores y el mantenimiento.
- **Específico 11** (`tema-19.json`): solo trata la ficha comercial de un SAI de JEMA Energy. Por ejemplo, `e11-q11` (l. 7989): «¿Cuántas alarmas guarda el histórico del SAI descrito por JEMA?». No hay preguntas sobre pilas, acumuladores, carga o averías.
- **Específico 13** (`tema-21.json`): solo unas 8 de 20 preguntas son del DB-SUA. El resto trata del CTE en general, HE 0, HS 4 o SI 3, que no pide este tema.
- **Datos de folletos comerciales:** por ejemplo, `e31-q03` (l. 14653), sobre el «ahorro potencial que se cita» en un folleto de EULEN.
- **Arreglo:** repartir las 20 preguntas de cada bloque entre los epígrafes del anexo y sustituir los datos sacados de folletos por contenido normativo o técnico general.

### 6. 🟠 Preguntas mal construidas o ambiguas (5 de 60 en la muestra, unas 65 en todo el banco)

En la muestra hay 1 mal construida, 1 ambigua y 3 cuya clave está incompleta o es imprecisa. En la tabla final, esas 3 figuran como M.

- `e14-q16` (l. 9094): pregunta «¿qué tipos?», pero tres opciones son «Uno.», «Dos.» y «Tres.». Solo una opción responde a lo que se pregunta.
- `g06-q08` (l. 3518): «situación administrativa de servicio» no es un término del EBEP. Puede leerse como «servicio activo» (art. 86), y entonces la clave no encaja. Es ambigua.
- `e26-q04` (l. 12970): a la opción correcta le falta el fabricante, que el art. 9.2.a del RD 513/2017 también admite. El distractor «Solo el fabricante» es verdad en parte.
- `e01-q01` (l. 4419): pregunta «el fin», pero la clave da las actividades. La fuente (Tema 1, l. 11-14) dice que el fin es «garantizar su correcto funcionamiento, seguridad y eficiencia».
- `g02-q17` (l. 2311): «propone las leyes» es inexacto (son proyectos de ley). Además, lo de los Presupuestos no está en las fuentes del tema 2.
- **Arreglo:** reescribir estas cinco preguntas. Revisar de la misma forma el resto de bloques, empezando por los que tienen más preguntas cortas terminadas en dos puntos.

### 7. 🟠 Dos numeraciones de «tema» y cuatro formatos distintos de borrador

Esta es la causa estructural del hallazgo 1.

- **Dónde:** `app/packs/borradores/*.json` y `herramientas/montar_pack.py:31`, que monta `tema-{i:02}.json`.
- **Qué pasa:**
  - `tema-23.json` es el «Específico 15», pero la carpeta de fuentes del bloque correspondiente es equipos a presión. Lo mismo pasa del 24 al 28. Con dos numeraciones distintas bajo la misma palabra, se rellenó cada borrador con la carpeta del mismo número.
  - Los borradores tienen cuatro formatos distintos:
    - `tema-01`…`08`: cabecera `gen-NN`.
    - `tema-09`…`19`: cabecera `especifico-NN`, con `name` duplicado tipo «Especifico 2 - Especifico 2» y bloques `domains`, `sets` y `exam` que nadie usa.
    - `tema-23`…`25`: `id: tema-23` y también `sets` y `exam` muertos.
    - `tema-20`…`22` y `26`…`40`: sin cabecera.
- **Arreglo:**
  1. Renombrar a `gen-01…08.json` y `esp-01…32.json` para que coincidan con el anexo y con las carpetas de la copia local de la fuente (fuera de Git).
  2. Un solo formato: `sources`, `questions`, `guide` y `cues`.
  3. Borrar `domains`, `sets` y `exam` de los borradores.
  4. Guardar el título oficial de cada bloque en un único sitio, que el validador compare con el anexo.

### 8. 🟡 Preguntas duplicadas

- **Duplicados exactos:**
  - `g04-q06` (l. 2804) = `g05-q13` (l. 3246).
  - `g04-q08` (l. 2838) = `g05-q01` (l. 3059).
  - `e20-q01` (l. 10879) = `e28-q01` (l. 13599).
- **Casi iguales en el mismo bloque:** `g04-q16`/`g05-q12` (moción de censura), `e02-q10`/`q11`, `e02-q12`/`q13`, `e15-q10`/`q11` y `e20-q11`/`e28-q12`.
- Además, los bloques 15-20 repiten por tema los bloques 23-28 (hallazgo 1).
- **Arreglo:** dejar una sola pregunta de cada par exacto y sustituir la otra. Añadir al validador una comprobación de enunciados iguales una vez normalizado el texto.

### 9. 🟡 La posición de la respuesta correcta sigue un patrón

- **Dónde:** todo el pack.
- **Qué pasa:**
  - En 25 de los 40 bloques la clave sigue la serie `0,1,2,3,0,1,2,3…`. En Esp. 18-20 sigue `00000 11111 22222 33333`.
  - El validador da por bueno el reparto porque solo cuenta 5/5/5/5 por bloque.
  - La app baraja las opciones al preguntar (`app/index.html:377`), así que en práctica y simulacro no se nota. Sí se ve en el explorador del banco (`index.html:670`) y en cualquier exportación.
- **Arreglo:** barajar las opciones con una semilla fija al montar el pack (`montar_pack.py`). Hacer que el validador rechace series periódicas.

### 10. 🟡 En las 70 preguntas que puntúan, la parte general no siempre es el 25 %

- **Dónde:** `sets`, l. 28-859. Simulacro 1 en l. 30, 8 en l. 611 y 10 en l. 777.
- **Qué pasa:**
  - Los 10 simulacros cumplen 19 GEN + 56 ESP en total.
  - Las bases (l. 332-333) dicen que el 75/25 se aplica a «las cuestiones iniciales», es decir, a las 70 primeras: 17 o 18 de parte general.
  - En la práctica, los simulacros 1, 2, 3 y 10 tienen 19 GEN entre las 70 (27 %) y el 8 tiene 16 (23 %). Los simulacros 4 a 9 ponen entre 1 y 3 preguntas GEN en la reserva.
  - 30 preguntas GEN se repiten entre simulacros. Es inevitable: 10 × 19 son 190 y solo hay 160.
- **Arreglo:** fijar 18 GEN + 52 ESP en las 70 evaluables y 1 GEN + 4 ESP en la reserva. Así se mantiene el 19 + 56 pedido. Comprobarlo en el validador.

### 11. 🟡 El campo `src` cita mal la fuente (6 de 60, un 10 %) y la app lo enseña

La app muestra «Fuente: …» (`app/index.html:674`), así que el error llega a David.

- `e25-q19` (l. 12885): cita el art. 20, pero el dato está en el art. 18.1 del RD 524/2023.
- `e26-q19` (l. 13225): cita el «preámbulo y la disposición derogatoria», pero el dato está en los arts. 4 y 5.
- `e01-q07` (l. 4521), `e01-q20` (l. 4742) y `e01-q01` (l. 4419): citan el «apartado 1.1». Los datos están en el 3.1, el 2.1 y el apartado 1, respectivamente.
- `e30-q11` (l. 14449): cita el PGC, que no está en la copia local de la fuente (fuera de Git).
- **Arreglo:** corregir esas seis citas y revisar el campo `src` de los bloques Esp. 1, 25 y 26.

### 12. 🟡 Explicaciones pobres o inexactas

- **Once explicaciones de menos de 40 caracteres que no explican nada.** Por ejemplo:
  - `e05-q03`: «Referencia: BOE-A-2011-10457.»
  - `e06-q07` y `e10-q07`: «Edición: …».
- **Explicaciones tautológicas o erróneas:**
  - `e06-q15` (l. 6357): tautológica.
  - `e01-q07` (l. 4521): dice que las otras opciones son «organizativas», pero son administrativas (apartado 3.3).
  - `e28-q16` (l. 13854): responde a un distractor que ya no está entre las opciones.
- **Arreglo:** cada explicación debe decir por qué la correcta lo es, con su artículo o apartado.

### 13. 🟡 Erratas y estilo desigual

- **Erratas:** `e17-q09` (l. 9995) pone «evacuation» en vez de «evacuación». `e18-q16` (l. 10454) pone «extintos» en vez de «extintores».
- **Estilo:** 236 enunciados acaban en «:» sin signos de interrogación, mezclados con preguntas «¿…?». Algunos enunciados no dicen de qué norma hablan, por ejemplo «¿Qué protege este Real Decreto?» en `e24-q01` (l. 12239).
- **Arreglo:** pasar un corrector y usar siempre el formato «¿…?» nombrando la norma.

### 14. 🟡 109 preguntas se apoyan en resúmenes de buscadores con IA

- **Dónde:** bloques Esp. 4, 5, 8, 9, 29, 30 y 32, entre otros (`src` que citan resúmenes de buscadores con IA).
- **Qué pasa:** ya figura en `docs/PENDIENTES.md`. En la muestra no salió ninguna clave falsa por esta causa, pero un resumen de IA no es una fuente fiable para un examen.
- **Arreglo:** contrastar con la norma o el manual original antes de publicar.

### 15. 🟡 La plantilla de ejemplo usa ids reales

- **Dónde:** `app/packs/borradores/tema-00.ejemplo.json`, l. 6-7: `g03-q01` y `g03-q02`.
- **Qué pasa:** ahora no se monta, pero si un día se monta, chocará con preguntas reales.
- **Arreglo:** usar ids `ej-q01` y `ej-q02`.

## Lo que está bien

- El pack es idéntico a los borradores: 800 de 800 ids y 0 diferencias.
- Hay 40 bloques (8 GEN y 32 ESP) con 20 preguntas cada uno. Todas tienen 4 opciones, 1 sola correcta y un `src` presente en `sources`.
- En cada bloque, cada posición es la correcta 5 veces.
- Los 10 simulacros tienen 75 ids existentes, sin repetir ninguno dentro del mismo simulacro, y 19 GEN + 56 ESP. Juntos usan los 40 temas.
- **Muestra de 60:** 0 claves falsas. En 27 preguntas todo está bien. En 31 hay fallos menores: distractores, `src` o estilo. 1 está mal construida (`e14-q16`) y 1 es ambigua (`g06-q08`). Cifras, fechas y artículos coinciden con la fuente en las 60.

## Detalle de la muestra (semilla 20261222)

OK = correcta y sin fallos; M = clave correcta con fallo menor (opciones falsas, `src`, estilo); E = mal construida; A = ambigua.

| id (línea) | v. | id (línea) | v. | id (línea) | v. |
| --- | --- | --- | --- | --- | --- |
| e18-q06 (10284) | M | e02-q15 (4997) | OK | g05-q16 (3280) | OK |
| e19-q10 (10692) | OK | e04-q01 (5439) | OK | e17-q09 (9995) | M |
| e19-q13 (10743) | M | e20-q19 (11185) | M | g08-q16 (4334) | M |
| e25-q19 (12885) | M | e12-q14 (8380) | OK | g05-q23 (3348) | OK |
| e26-q19 (13225) | M | e01-q09 (4555) | OK | e10-q09 (7615) | M |
| e24-q01 (12239) | M | e32-q13 (15163) | M | e01-q07 (4521) | M |
| e26-q14 (13140) | M | e17-q12 (10046) | M | e04-q17 (5711) | OK |
| e28-q16 (13854) | M | g05-q21 (3314) | OK | g03-q07 (2481) | OK |
| e14-q20 (9162) | OK | g06-q02 (3416) | OK | e04-q16 (5694) | OK |
| e24-q10 (12392) | OK | e01-q20 (4742) | M | g07-q01 (3739) | M |
| e30-q11 (14449) | M | e01-q01 (4419) | M | e26-q12 (13106) | OK |
| e31-q13 (14823) | M | e26-q04 (12970) | M | e17-q08 (9978) | M |
| e31-q06 (14704) | OK | e09-q07 (7241) | M | e06-q15 (6357) | M |
| e31-q02 (14636) | OK | g06-q08 (3518) | A | g04-q16 (2974) | OK |
| e25-q06 (12664) | M | g02-q11 (2209) | OK | e21-q20 (11542) | OK |
| e32-q07 (15061) | M | g01-q05 (1767) | OK | g02-q17 (2311) | M |
| g01-q12 (1886) | M | e18-q16 (10454) | M | g06-q13 (3603) | M |
| e22-q02 (11576) | OK | g07-q03 (3773) | OK | g05-q03 (3093) | OK |
| e21-q12 (11406) | OK | e19-q04 (10590) | M | e17-q02 (9876) | OK |
| e14-q16 (9094) | E | e28-q17 (13871) | M | e04-q14 (5660) | OK |

**Total:** 3 🔴 críticos, 4 🟠 importantes y 8 🟡 menores.

VEREDICTO: NO APROBADO
