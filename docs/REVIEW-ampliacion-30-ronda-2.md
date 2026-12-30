# Revisión final 2: ampliación a 30 preguntas por tema

David: casi está. La muestra nueva sale limpia (0 fallos en 60), el pack de `HEAD` es el bueno, las pruebas pasan y no hay datos privados. **No apruebo por dos cosas**: quedan **6 parejas de preguntas que repiten el mismo dato** (pedías 0) y dos preguntas de Específico 30 enseñan un **umbral del RITE antiguo** (400 kW en vez de 70 kW). Además quedan 11 arreglos de la ronda 1 sin hacer, casi todos de cita o de matiz.

Esta revisión es una segunda opinión: la ronda 1 la hizo otro revisor. Solo añado este informe; no he tocado borradores, pack ni app.

## Qué falta para aprobar

1. **Repeticiones (bloquea).** Cada pareja pregunta el mismo dato de la misma norma. En todas, la primera pregunta es nueva y la segunda ya estaba. Hay que sustituir o reorientar la nueva:
   - `e16-n32` / `e21-q11`: caudal de 0,28 m³/s para recuperar energía (RITE IT 1.2.4.5.2). Ya estaba en la ronda 1 y **sigue igual**.
   - `e16-n33` / `e31-q11`: 290 kW para automatización y control (IT 1.2.4.3.5).
   - `e03-q21` / `e11-q15`: la fuente de seguridad entra por debajo del 70 % (ITC-BT-28, 2.2).
   - `e06-q27` / `e04-q17`: mínima tensión al 85 % (ITC-BT-40, 7).
   - `e06-q25` / `e04-q14`: cables de conexión al 125 % (ITC-BT-40, 5). Al corregir `e06-q25` se quitó la ambigüedad, pero ahora repite `e04-q14`.
   - `e17-q25` / `e32-q34` + `e32-q35`: quién confecciona el registro de mantenimiento y los cinco años (RITE art. 27). La nueva junta las dos anteriores.
   - Casi repetidas, a valorar: `e06-q29`/`e04-q20` (50 V para tierras independientes, en ITC distinta), `e27-q29`/`e26-q25` (15 m hasta el extintor, en CTE y en RIPCI) y `e07-q23`/`e02-q30` (mismo párrafo de la ITC-BT-19 visto desde la prohibición y desde lo permitido).
2. **Dato desfasado (importante).** En el RITE vigente (BOE-A-2007-15820 consolidado, IT 1.2.4.4, apartados 3 y 4), el umbral es **más de 70 kW** de potencia útil nominal. `e30-q21` y `e30-q25` preguntan por «más de 400 kW». La clave sigue valiendo, porque 400 es más que 70, pero la explicación, la fuente (`IT 1.2.4.4, apartado 3`) y la tarjeta «¿Qué mide la IT 1.2.4.4 en centrales de más de 400 kW?» afirman que el límite es 400 kW, y eso es falso. Cambiar a 70 kW en los cuatro sitios.
3. **Pendientes de la ronda 1 (tabla de abajo).** Hay que corregir sobre todo `e01-q05`, que describe una tabla del RITE que ya no es la vigente. Hay que corregir también las citas de anexo de `e01-q07`/`e01-q12` y `e01-q15`. El resto son matices.

## Resultado por punto

| # | Comprobación | Resultado |
|---|---|---|
| 1 | Hallazgos de la ronda 1 | 93 revisados: **72 corregidos**, 4 no eran problema, **6 a medias**, **11 sin corregir**. Todas las claves están bien; lo que queda está en citas, explicaciones, distractores y la repetición `e16-n32`/`e21-q11`. |
| 2 | Muestra nueva de 60 altas | **0 fallos** (tolerancia 2) y 3 observaciones menores. **Pasa.** |
| 3a | Posición de la clave por tema | Máximo **30,0 %** en los 40 temas. **Pasa.** |
| 3b | «Correcta más larga» | **37,36 %** global (464/1.242, contando empates); 20,37 % si es la única más larga. **Pasa.** |
| 3c | Pares repetidos | 0 literales, pero **6 repeticiones claras** de dato. **No pasa.** |
| 4 | Pack de `HEAD` = montado | Idéntico byte a byte. **1.242** preguntas y **10** simulacros válidos. **Pasa.** |
| 5 | Privacidad (estado actual) | `git ls-files`: 0 PDF y nada de `fuentes/`. Sin nombres de ficheros privados ni buscadores en el contenido versionado. **Pasa.** |
| 6 | Validador, tests, navegador | 0 errores y 0 avisos; 29 tests OK; `probar_app.py` y `--real` OK en 390×844 y 1280×800. **Pasa.** |

## 1. Hallazgos de la ronda 1

Cada pregunta se ha vuelto a contrastar con la fuente oficial: BOE consolidado, CTE DB-SI, fichas NTP del INSST, pliego IDAE 2009 y guía BT anexo 4. Se ha comparado el texto actual con el de los borradores en `011b68e`, el commit del informe anterior.

Las 16 citadas en la tarea:

| ID | Estado | Nota |
|---|---|---|
| `e17-q25` | Corregida | La mantenedora lo confecciona; al menos cinco años desde cada operación (art. 27.2–3). Ahora repite `e32-q34`/`q35` (ver arriba). |
| `e23-q29` | Corregida | Dice PS, no Pms (art. 8.2.b). |
| `g05-q30` | Corregida | La clave es solo «dictar bandos» (art. 124.5). |
| `e06-q25` | Corregida | Pide mínimo y máximo: 125 % y 1,5 % (ITC-BT-40, 5). Repite `e04-q14`. |
| `e14-q29` | Corregida | «Análisis de control o completo» (anexo II.C.1.d). |
| `g08-q26` | Corregida | Recoge peligro para terceros y la excepción legal (art. 22.1). |
| `e01-q28` | Corregida | Pregunta nueva fiel a la NTP 460; el enlace va a la 460. |
| `e01-q30` | A medias | La clave y el enlace están bien, pero `src` sigue con el epígrafe «Tipos de mantenimiento»; el correcto es «Diseño para facilitar el mantenimiento». |
| `e12-q27` | Corregida | Inspección periódica, seis meses (ITC AEM 1, art. 11.9.a.2.º). Matiz: la explicación cita la DT 5.ª, que se titula «Suspensión temporal de plazos en la Comunidad Valenciana», sin decir que es de esa comunidad. |
| `e14-q22` | Corregida | Separa la declaración inicial (art. 28.7) de la segunda (art. 29). |
| `e16-n35` | A medias | La clave está bien. La explicación sigue sin la condición de «igual configuración de evacuación» para el conducto común (IT 1.3.4.1.3.2.3). |
| `e18-q24` | Corregida | Incluye «aplicaciones combinadas con acumulación centralizada» (§3.3.1). |
| `e18-q30` | Corregida | Pregunta por «una de las medidas». |
| `e21-q23` | Corregida | Acotada a las UNE de compuertas (IT 1.2.4.5.1.2.b). |
| `e22-q30` | Corregida | Depósito «en el exterior» (MI-IP 03, 13.2.2). |
| `e24-q27` | Corregida | Cambio «significativo» o más de un año (anexo III.B.2–3). |

Resto de la tabla y de los temas revisados enteros: **corregidas** `e03-q22`, `e08-q29`, `e09-q27`, `e18-q21`, `e18-q25`–`q29`, `e18-q14`, `e26-q29`, `e27-q22`, `e27-q26`, `e27-q28`, `e29-q08`, `e29-q21`, `e29-q23`, `e29-q25`, `e29-q26`, `e29-q30`, `e14-q21`, `e14-q28`, `e14-q30`, `e01-q22`, `e01-q24`–`q29`, `g01-q28`, `g03-q28`, `g04-q27`, `g04-q30`, `g06-q28`, `g07-q15`, `g07-q20`, `g07-q21`, `g07-q23`, `g07-q25`–`q30`. También desaparecieron siete de las ocho repeticiones (`e09-q27`, `e07-q29`, `e03-q26`, `g04-q21`, `e16-n31`/`e21-q21`, `e16-n29`/`e21-q27` y `e16-n30`/`e30-q21`) y los distractores fáciles de `g08-q29` y `e21-q28`. **No eran problema**, tras leer la norma: `g07-q03`, `e14-q10`, `e27-q20` y `e27-q27`.

Pendientes (claves correctas en todos):

| ID | Estado | Qué falta |
|---|---|---|
| `e16-n32` / `e21-q11` | Sin corregir | Siguen repitiendo los 0,28 m³/s. |
| `e30-q21` | A medias | Ya no repite `e16-n30`, pero dice 400 kW en vez de 70 kW (punto 2). |
| `e01-q05` | Sin corregir | La IT 3.3.1 hace depender la periodicidad del uso del edificio, el tipo de equipo y la potencia. La clave omite el uso y la explicación describe una tabla 3.1 partida solo en ≤70/>70 kW, que no es la vigente. |
| `e01-q07`, `e01-q12` | Sin corregir | Citan el anexo XXIV de la Orden EFD/206/2026 (BOE-A-2026-5872). ECP0837_2 está en el **anexo XXIII**. |
| `e01-q15` | Sin corregir | La fase «documentación y cierre» no aparece en la orden (anexo XXVII, IC3.3 e IC3.7). |
| `e29-q24` | A medias | Sigue el distractor «capa de pintura aislante». `src` debería citar el subepígrafe «Carcasa», no «tensión de vacío». |
| `e14-q09` | Sin corregir | El art. 45 prohíbe **instalar** plomo, no ordena retirar el existente. |
| `e14-q16` | Sin corregir | La explicación debe decir «anexo I, partes A y B, o anexo IV» (art. 22.2.h). |
| `e14-q18` | Sin corregir | La opción debe decir «destinada a» producir agua de consumo, no «que va a tratarse» (art. 2.1.b). |
| `e14-q19` | Sin corregir | Falta el tipo AB y la confirmación de los parámetros químicos (art. 24.a). |
| `e27-q08` | Sin corregir | Falta la nota (2) de la tabla 3.1 (alojamientos de 20 plazas o menos). |
| `e27-q23` | A medias | Falta excluir el itinerario accesible del DB SUA (SI 3, 6.5.a). |
| `g07-q16` | A medias | La explicación dice «capítulo XI» de la Ley 7/1985; es el «Título XI». |

## 2. Muestra nueva

Base de comparación: `bd8de96` (943 IDs). Altas en `HEAD`: 299 en 30 temas (29 con 10 y Específico 8 con 9). Para que la muestra sea reproducible, se hizo en Python: `random.Random(47041716)`; nombres de tema ordenados como cadenas; las altas de cada tema ordenadas por `id`; **se excluyeron las 60 de la muestra de la ronda 1**; y se aplicó `rng.sample(lista, 2)` por tema. En E01, E14, E18, E27, E29 y G07 la ronda 1 ya había revisado todas las altas, así que ahí la muestra coincide con esa revisión.

IDs: `e01-q23`, `e01-q21`, `e12-q30`, `e12-q29`, `e14-q27`, `e14-q21`, `e16-n30`, `e16-n28`, `e17-q29`, `e17-q24`, `e18-q22`, `e18-q27`, `e19-q25`, `e19-q27`, `e20-q37`, `e20-q41`, `e21-q30`, `e21-q24`, `e22-q29`, `e22-q27`, `e23-q30`, `e23-q27`, `e24-q22`, `e24-q29`, `e26-q21`, `e26-q25`, `e27-q26`, `e27-q27`, `e29-q29`, `e29-q27`, `e03-q27`, `e03-q25`, `e30-q26`, `e30-q27`, `e05-q26`, `e05-q25`, `e06-q21`, `e06-q29`, `e07-q23`, `e07-q25`, `e08-q26`, `e08-q22`, `e09-q21`, `e09-q22`, `g01-q23`, `g01-q26`, `g02-q21`, `g02-q24`, `g03-q24`, `g03-q27`, `g04-q29`, `g04-q25`, `g05-q28`, `g05-q27`, `g06-q23`, `g06-q24`, `g07-q29`, `g07-q30`, `g08-q24`, `g08-q23`.

Resultado: **57 OK, 0 fallos, 3 observaciones.**

- `g05-q28`: el secretario general del Pleno solo existe en los municipios de gran población (LBRL art. 122.5). Conviene decirlo en el enunciado.
- `e29-q27`: el apartado de la fuente añade «(detección de fugas)», pero el dato está en «Utilización de botellas» (NTP 495).
- `e27-q27`: en la explicación, «salvo en vivienda» debería decir «excepto en uso Residencial Vivienda» (SI 3, 9.1).

Fuentes abiertas, por número BOE: 1978-31229, 1982-15030, 1985-5392, 1995-24292, 1997-22316, 2001-11881, 2002-18099, 2006-15345, 2007-15820, 2008-18634, 2010-6485, 2011-5834, 2015-10565, 2015-10566, 2015-11719, 2017-6606, 2021-16407, 2022-10297, 2023-628, 2024-7258 y 2026-5872. Además: CTE DB-SI (codigotecnico.org), NTP 316, 460, 494 y 495 (insst.es), pliego IDAE de baja temperatura 2009, guía IDAE de recuperación de energía y guía BT anexo 4 del Ministerio.

## 3. Posición, longitud y repeticiones

- **Equilibrado de la clave.** Entre `ab63e58` y `HEAD` se reordenaron las opciones de 501 preguntas de los borradores. En todas, la opción correcta tiene el mismo texto y las opciones son las mismas, solo reordenadas. No cambió ningún enunciado, explicación, fuente, ID, guía ni tarjeta. Ninguna explicación ni opción remite a una letra («la opción A…»).
- **Posición por tema.** Máximo 30,0 %; global A/B/C/D = 321/316/309/296. Como dato: dentro de las altas, 22 temas siguen con alguna posición por encima del 35 % (por ejemplo, E09 6/1/0/3 y G01 1/6/1/2). La app baraja las opciones y el criterio pedido es por tema, así que no lo cuento como fallo.
- **Más larga.** Global: 37,36 % contando empates. En las altas sube a **42,14 %** (era 37,79 % en la ronda 1), porque las correcciones alargaron las claves. Cumple el criterio global, pero conviene no alargar más.
- **Método de repeticiones.** Primero, duplicados literales tras normalizar mayúsculas, tildes y puntuación: 0. Después, similitud de palabras del enunciado, y del enunciado más la correcta (Jaccard ≥ 0,4 o SequenceMatcher ≥ 0,6), para cada par con al menos una alta: 81 candidatos. Por último, una pasada por cifras compartidas en la correcta: 9 candidatos más. Leí los 90 a mano. El resultado es la lista del primer apartado.

## 4–6. Entrega, privacidad y pruebas

- `git archive HEAD app/packs` en una carpeta temporal y `montar_pack.py --directorio`: `oposicion-fp2.json` e `index.json` son idénticos a los de `HEAD`, y los de `HEAD` son idénticos a los del árbol de trabajo. Árbol limpio antes de este informe.
- Hay 1.242 preguntas en 40 temas; los 30 ampliados tienen 30. Los 10 simulacros los da por válidos el validador (75 IDs, `reserve` coherente).
- Privacidad: se buscaron en todo el contenido de `HEAD`, en el índice y en el árbol de trabajo los 187 nombres de fichero de `fuentes/` (completos, y también sin extensión si la base tenía 10 caracteres o más) y marcas de motores de búsqueda (dominios de los buscadores habituales y rutas de búsqueda). Solo coinciden identificadores BOE oficiales y el nombre de una materia del temario que ya figura en las preguntas; ninguno de los dos identifica archivos. Ninguna ruta versionada está en `fuentes/` y no hay PDF. El historial local no se revisó, como pedía la tarea.
- `python3 herramientas/validar_pack.py app/packs/oposicion-fp2.json`: 0 errores, 0 avisos. `python3 -m unittest herramientas.test_packs`: 29 OK. `python3 herramientas/probar_app.py` y `--real`: OK.

VEREDICTO: NO APROBADO
