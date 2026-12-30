# Pendientes

Estado tras la tercera ronda de revisión (22-12-2026), la verificación externa
(23-12-2026) y el cierre de la revisión final. Lo que queda abajo sigue sin
resolver y **no** impide montar ni validar el pack, pero sí condiciona
publicarlo.

## 0. Dónde está el banco hoy

- **897 preguntas** en 40 temas y **10 simulacros** válidos. El pack montado
  (`app/packs/oposicion-fp2.json`) y el índice dicen lo mismo.
- Todos los temas tienen 20 preguntas o más. Pasan de 20: Esp. 2 (35), Esp. 4
  (35), Esp. 8 (21), Esp. 10 (25), Esp. 11 (35), Esp. 28 (35), Esp. 31 (36) y
  Esp. 32 (35).
- **230 tarjetas** y 40 guías.
- Validador: **0 errores y 0 avisos** (los dos avisos de longitud del Esp. 6 y
  del Esp. 26 se corrigieron; ver §2).
- La verificación externa está resumida en un solo documento:
  [`verificacion-externa/RESUMEN.md`](verificacion-externa/RESUMEN.md).

## 1. Cobertura del temario: resuelta; quedan fuentes por cotejar

Siete bloques trataban un tema distinto del que piden las bases. Los siete ya
están reescritos (el Específico 30, en la ronda anterior):

| Bloque | Tema oficial | Estado |
| --- | --- | --- |
| 23 (Específico 15) | Suministro y evacuación de aguas; CTE HS-4 y HS-5 | 20 preguntas, guía y 5 tarjetas |
| 24 (Específico 16) | Calefacción y ACS: calderas, circuitos, salas de máquinas | 20 preguntas, guía y 5 tarjetas |
| 25 (Específico 17) | Mantenimiento de calefacción, climatización y ACS; IT.3 del RITE | 20 preguntas, guía y 5 tarjetas |
| 26 (Específico 18) | Instalaciones solares térmicas | 20 preguntas, guía y 5 tarjetas |
| 27 (Específico 19) | RD 487/2022 de legionelosis | 20 preguntas, guía y 5 tarjetas |
| 28 (Específico 20) | Aire climatizado: confort, psicrometría y filtración | 20 preguntas, guía y 5 tarjetas |
| 38 (Específico 30) | Contabilización de consumos: contadores, REAC, REA, KE y registro | 20 preguntas, guía y 5 tarjetas; ya no hay contabilidad financiera |

La cobertura de los epígrafes del anexo queda cubierta. En la verificación
externa se vio que cinco temas (Esp. 4, 11, 28, 31 y 32) se habían quedado con
preguntas correctas pero de otro epígrafe, y se repusieron **75 preguntas
nuevas** (15 por tema) con fuentes técnicas abiertas y no normativas: manuales y
material docente universitario, NTP del INSST y guías técnicas. Cada una lo dice
en su `src` («Fuente técnica (no normativa)») y tiene su informe de cobertura en
`verificacion-externa/`. Son 897 preguntas y 10 simulacros sin IDs repetidos.

| Bloque | Tema oficial | Estado real |
| --- | --- | --- |
| 10 (Específico 2) | Instalaciones eléctricas de interior; REBT e ITC-BT-18 | Reescrito: REBT, caídas de tensión, canalizaciones, protecciones, cuadro de mando, esquema TT y puesta en tierra; incluye certificado de instalación y documentación previa (art. 18 del REBT). Ampliado a 35 preguntas con el cuadro general, ICP/IGA/PCS, circuitos, montaje, puesta en servicio e ITC-BT-18 |
| 18 (Específico 10) | Alumbrado interior y exterior: tipos, eficiencia, sensores y mantenimiento | Reescrito: componentes, luminarias, eficiencia, sensores, regulación, mantenimiento y Guía-BT-09 |
| 19 (Específico 11) | Acumuladores, baterías, pilas y SAI | Reescrito: pilas, tipos y marcado (RD 106/2008), servicios de seguridad (ITC-BT-28) y, con fuentes técnicas no normativas, baterías de plomo, VRLA/AGM, ion-litio y SAI. 35 preguntas |
| 21 (Específico 13) | CTE DB SU (seguridad de utilización y accesibilidad) | Reescrito: Parte I del CTE, exigencias SUA 1–9 y dos casos de aplicación del DB-SUA (anchura de pasillo y de puerta en itinerario accesible) |

Los bloques 31–36 conservan los Específicos 23–28, que ya estaban bien. El
montaje produce 897 preguntas y 10 simulacros sin IDs repetidos.

Fuentes usadas en los bloques nuevos:

- **15, 16:** CTE DB HS-4 y HS-5, RITE (art. 15, preámbulo e IT 1.2.4.2.9) y RD
  487/2022, contrastados con el estudio de suministro de agua y la guía de
  calefacción del material local.
- **17:** RITE, IT 3 completa (mantenimiento, gestión energética, instrucciones
  y limitación de temperaturas), del texto consolidado del BOE.
- **18:** CTE DB HE-4 vigente (RD 732/2019: 70 % y 60 %, umbral de 100 l/d,
  SCOP de bombas de calor), RITE IT 3.3 y 3.4.3 y el pliego del IDAE para los
  componentes. El resumen local de solar térmica era una síntesis de IA, así
  que no se usó como fuente normativa.
- **19:** RD 487/2022 del BOE, artículos 1–15 y anexos I, III, V y IX.
- **20:** RITE IT 1.1.4.1.2 (tabla 1.4.1.1), UNE-EN ISO 7730, UNE-EN ISO
  16890 y psicrometría estándar (ASHRAE Fundamentals). La página local de aire
  acondicionado era una síntesis de IA y no se usó para datos concretos.
- **38 (Específico 30):** *Guía técnica de contabilización de consumos* (IDAE,
  2007; redactada por ATECYR), apartados 1, 2.1–2.6, 3.1–3.4, 4.1 y 4.2 y
  tablas 1, 2, 6 y 7. Es la única fuente de las claves; se ha retirado todo lo
  que había de contabilidad financiera.

## 2. Avisos de forma: ya no queda ninguno

El validador da **0 errores y 0 avisos** con el pack montado. Los dos avisos de
longitud (la respuesta correcta era la opción más larga en **8 de 20** preguntas
del Esp. 6 y del Esp. 26, con el umbral en el 35 %) se han bajado a **6 de 20**
en cada tema alargando un distractor, sin tocar ninguna clave. El Esp. 9 estaba
en 10 de 20 (50 %) y se ha bajado a 6 de 20 (30 %) igualando el largo de las
opciones, sin cambiar ninguna clave. El
reparto de la posición de la clave ya está por debajo del 35 % en los 40 temas
(se reordenaron opciones, recalculando la clave, en Gen. 2, Esp. 6, Esp. 11,
Esp. 13, Esp. 15 y Esp. 16). No hay ningún bloque con distractores «Solo…»,
«Nunca» o «Nada» por encima del umbral (queda 1 pregunta en todo el banco con
dos de esos distractores).

No queda ningún aviso de longitud pendiente.

La numeración y el formato de borradores ya están unificados:

- **Nombres:** los 40 borradores se llaman `gen-01` a `gen-08` (parte general)
  y `esp-01` a `esp-32` (específica). `montar_pack.py` y sus pruebas usan esos
  nombres; los IDs del pack no cambian.
- **Distractores absurdos:** no se miden solo por el prefijo «Solo», «Nunca» o
  «Nada». Se revisó el contenido y se sustituyeron los de broma de `e32-q07`
  («Juegos y aplicaciones de entretenimiento…») y `e32-q17` («Jugar a
  videojuegos…»). Queda un caso con dos de esos prefijos (`e30-q15`), con
  alternativas técnicas plausibles.
- **Límites de guía y tarjetas:** el validador admite guías de 8 a 20 líneas y
  un mínimo de 5 tarjetas por tema (antes exigía 15 líneas y 5 tarjetas
  exactas). El cambio permite ampliar un tema sin recortar los apuntes; hay
  pruebas en `herramientas/test_packs.py`.

## 3. PDF escaneados sin texto (necesitan OCR)

Dos PDF del material privado son imágenes sin capa de texto: `pdftotext`
devuelve vacío y no se ha generado `.txt`. Se quedan fuera hasta pasarles un
OCR (por ejemplo `ocrmypdf`). Comprobar con:

```sh
python3 herramientas/extraer_texto.py
```

El script no borra la extracción anterior si algún PDF falla; informa del
fallo y del escaneado por separado. Cuando se obtenga texto por OCR, revisarlo
a mano antes de usarlo.

## 4. Fuentes antiguas o por comprobar

- **Protección contra incendios:** la copia local del RD 513/2017 es la
  publicación original, no el texto consolidado. Falta revisar el resto.
- **Ascensores y autoprotección:** no estudiar como vigentes el RD 88/2013 ni
  la Norma Básica de Autoprotección del RD 393/2007. Comprobar derogaciones y
  régimen transitorio en el RD 355/2024 y el RD 524/2023.
- **Fotovoltaica:** hay material de 2007. Cotejar con normativa y criterios
  actuales.
- **Contabilización de consumos:** el tema 30 ya está escrito con la *Guía
  técnica de contabilización de consumos* del IDAE (2007). Sus valores de Ke y
  de emisiones son de ese año: si se publica, cotejarlos con los factores
  vigentes.
- **Resúmenes y fichas comerciales:** contrastar con fuentes primarias lo que
  aún dependa de resúmenes web o de IA (bloques 12, 29, 30, 39 y 40). Revisar
  en el BOE consolidado lo que quede fuera de la muestra de Constitución,
  Defensor del Pueblo, Estatuto y Leyes 39/2015 y 40/2015.

## 5. Material nuevo del Específico 2: lo que manda el REBT

El material añadido para el cuadro general de mando y protección es una captura
de buscador: sirve de apoyo, no es norma. Se ha cotejado con el REBT y sus
instrucciones y, donde discrepan, se ha seguido el Reglamento:

- **Caída de tensión.** El material dice «3 % alumbrado y 5 % demás usos en
  viviendas». La ITC-BT-19 (2.2.2) fija menos del 3 % para cualquier circuito
  interior de vivienda; el 3 % y el 5 % son para otras instalaciones interiores
  o receptoras.
- **ICP.** El material sostiene que con contadores telegestionados no se
  instala en el cuadro. La ITC-BT-17 mantiene la caja precintable e
  independiente para el ICP; que el contador asuma la función de control es una
  práctica de telegestión, no una excepción reglamentaria.
- **Protector de sobretensiones.** El material lo presenta como obligatorio en
  la mayoría de los casos. La ITC-BT-23 solo lo exige en situación controlada
  (línea aérea) o cuando se justifica; con red subterránea en su totalidad basta
  la resistencia a impulsos de los equipos.
- **Resistencia de tierra.** El valor de «20 a 37 Ω» es orientativo de guías
  prácticas. El REBT exige que ninguna masa supere 24 V en local conductor ni
  50 V en los demás casos (ITC-BT-18, 9), condición que con un diferencial de
  30 mA admite resistencias mucho mayores; no se pregunta como cifra
  reglamentaria.
- **Verificaciones.** El material las atribuye a la ITC-BT-19. Las
  verificaciones e inspecciones previas son de la ITC-BT-05; la ITC-BT-19 solo
  fija la resistencia de aislamiento mínima (0,5 MΩ con 500 V en instalaciones
  de hasta 500 V).
- **Cifras de guía.** El anillo de cimentación de 35 mm² y la separación entre
  picas de dos veces su longitud vienen de guías técnicas, no de la ITC-BT-18:
  no se usan como cifras de examen.

El tema queda con 35 preguntas (15 nuevas), una guía de 19 líneas con tabla de
elementos del cuadro y de circuitos, y 8 tarjetas.

## 6. App

- **Índice de la guía en pantalla estrecha: resuelto.** La regla que lo ocultaba
  en móvil estaba escrita antes que la que le da `display:flex`, así que seguía
  visible y tapaba el texto de la guía al bajar. Ahora se oculta y su papel lo
  hace el desplegable de secciones; `probar_app.py` comprueba en las dos
  anchuras que no se solapan.
- **Plan de estudio: resuelto.** El pack trae un plan de 20 semanas con los 40
  temas (dos por semana), repaso y simulacro cada cuatro semanas y cinco puntos
  de control. No lleva fechas escritas: la app reparte las semanas a partir de
  la fecha de examen editable y, mientras no haya fecha, las muestra sin días.
  Las tareas se marcan y se pueden añadir tareas propias.
- **«Copiar mi progreso» no tiene todavía un «Pegar progreso»** que lo
  restaure. La normalización de datos ya existe; falta el diálogo de importación.
- **Tarjetas:** el progreso se guarda con una clave que incluye tema, pista y
  respuesta, porque hay pistas repetidas con distinta respuesta. El progreso
  guardado con la clave antigua (solo parte y pista) no se conserva.

## Cómo comprobar el estado

```sh
python3 herramientas/montar_pack.py         # 897 preguntas, 10 simulacros y plan de 20 semanas
python3 herramientas/validar_pack.py        # 0 errores y 0 avisos
python3 -m unittest herramientas.test_packs -v
python3 herramientas/probar_app.py          # datos sintéticos
python3 herramientas/probar_app.py --real   # pack montado
```
