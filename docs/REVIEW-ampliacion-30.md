# Revisión final: ampliación a 30 preguntas por tema

David: la app pasa las pruebas y el pack local tiene el volumen pedido. No aprobar: hay claves incorrectas o ambiguas, posiciones desequilibradas y un pack versionado que no incluye la ampliación completa.

## Qué bloquea

1. **Contenido.** Corregir primero `e17-q25` (quién conserva el registro y plazo mínimo), `e23-q29` (confunde PS y Pms), `g05-q30` (la excepción de delegación son los bandos), `e06-q25` (hay dos valores admisibles con el enunciado actual), `e14-q29` y `g08-q26` (la clave deja fuera supuestos de la norma). La tabla recoge otras citas y redacciones que también requieren ajuste.
2. **Posiciones.** 25 de 30 temas pasan del 35 % en alguna posición entre sus altas. En Específico 1, las diez claves son A. Que la app baraje las opciones no arregla el banco bruto.
3. **Repetición.** Ocho pares vuelven a preguntar lo mismo, aunque cambie la redacción. Hay distractores demasiado fáciles de descartar.
4. **Entrega versionada.** Antes de este informe, `HEAD` (`922f6c9`) e índice Git: 1.202 preguntas, por debajo de 1.230. Respecto al pack local faltan 40 IDs de E21/E22/E29/E30 y difieren 21 preguntas compartidas. Regenerar y versionar los dos artefactos cuando estén hechas las correcciones; no los incluyo en este commit.
5. **Privacidad histórica e informes.** El estado actual está limpio según el barrido; el historial no. David debe decidir el tratamiento del historial. Los 15 informes existen, pero no son prueba de que todas las claves y citas sean correctas. En particular, el ajuste declarado en `e14-q21` no se ve en Git y el informe de E01 no refleja los enlaces erróneos a la NTP 316.

## Volumen y pruebas

- Pack del árbol de trabajo: **1.242** preguntas en **40** temas. Mínimo **25**; los **30 ampliados tienen 30**. `topics` coincide con el recuento por tema. El índice de packs declara 1.242.
- **10 simulacros** validados: cada uno tiene 75 IDs distintos. El montador, ejecutado con una copia temporal de los borradores, produjo `oposicion-fp2.json` e `index.json` idénticos byte a byte a los archivos locales, no a los de `HEAD`.
- `python3 herramientas/validar_pack.py app/packs/oposicion-fp2.json`: **0 errores; 0 avisos**.
- `python3 -m unittest herramientas.test_packs`: **25 OK**.
- `python3 herramientas/probar_app.py` y `python3 herramientas/probar_app.py --real`: **OK en 390×844 y 1280×800**, navegación, progreso, simulacros y peticiones. El modo real probó el pack local de 1.242, no el antiguo de `HEAD`.

## Muestra independiente: 60 altas

Base `bd8de96`: 943 IDs. Diferencia de IDs con el pack local: 299 altas en 30 temas. Específico 8 aporta nueve (ya tenía 21); el resto aporta diez. Se cotejó la redacción activa incluso donde se reutilizó el ID. Reproducción en Python: un solo `random.Random(301230)`; ordenar los nombres de tema por orden de cadena, ordenar las altas de cada tema por `id`, tomar `rng.sample(lista, 2)` por tema. Son 60 IDs únicos. Se abrieron las fuentes oficiales; cuando la cita del pack llevaba a otra ficha, se contrastaron ambas. La letra es la clave guardada; «OK» significa que no se detectó fallo material en ese punto.

| ID | Clave | Fuente oficial y localizador | Resultado |
|---|:---:|---|---|
| `e01-q28` | A | INSST NTP 460, Administración → Organización | Planificar motivo, responsable, contenido, método, lugar, materiales y calendario. Falta el contenido en la opción; el enlace lleva a NTP 316. |
| `e01-q30` | A | INSST NTP 460, Diseño → Maquinaria | Acceso, estado y registro/análisis de defectos. Clave válida; enlace a NTP 316 y epígrafe incorrecto. |
| `e12-q27` | C | RD 355/2024, ITC AEM 1, art. 11.9.a).2.º | Seis meses máximo para defectos leves. Corregir rótulo: inspección periódica, no inicial. |
| `e12-q21` | B | RD 355/2024, ITC AEM 1, art. 2.a | OK: inclinación >15°. |
| `e14-q29` | A | RD 3/2023, anexo II.C.1.d | La excepción al control semanal incluye análisis de control **o completo**. A incompleta. |
| `e14-q22` | A | RD 3/2023, arts. 28.7 y 29 | Distinguir declaración inicial (hasta tres años) de segunda declaración excepcional (hasta otros tres, a solicitud); añadir art. 29. |
| `e16-n35` | B | RITE, IT 1.3.4.1.3.2.2–3 | Cada generador >400 kW lleva conducto propio. La excepción exige también igual configuración de evacuación. |
| `e16-n34` | D | RITE, IT 1.3.4.1.2.6.2 | OK: altura 2,50 m y 0,50 m libres sobre caldera. |
| `e17-q25` | A | RITE, art. 27.2–3 | Mal: la mantenedora confecciona y anota; el titular responde de la existencia del registro y lo tiene a disposición. Cinco años **como mínimo** desde cada operación. |
| `e17-q30` | D | RITE, IT 3.7.a–e | OK: los elementos enumerados se exigen para potencia nominal >70 kW. |
| `e18-q24` | D | IDAE, Pliego de baja temperatura (2009), §3.3.1 p. 18 | Vertical y altura/diámetro >2 solo en aplicaciones combinadas con acumulación centralizada. Falta el supuesto. |
| `e18-q30` | A | IDAE, mismo pliego, IX.1 p. 91 | Tapado o vaciado parcial y visitas es una medida, no lista exhaustiva: también contempla desvío de excedentes o redimensionado. |
| `e19-q24` | A | RD 487/2022, anexo III.I.A.7.c | OK: 70 °C mínimo en doble tanque. |
| `e19-q26` | B | RD 487/2022, anexo IV.B.1.2–3 | OK: muestreo rotatorio mensual, todos al menos anualmente; los de poco uso se abren semanalmente. |
| `e20-q36` | A | RITE, IT 1.1.4.1.2.3 | OK: aire 1–2 °C sobre el agua, máximo 30 °C y humedad relativa <65 %. |
| `e20-q42` | B | RITE, IT 1.1.4.2.3.B, tabla 1.4.2.2 | OK: IDA 2 = 1,2 dp. |
| `e21-q26` | B | RITE, IT 1.2.4.5.5.1 | OK: barrera contra evaporación fuera de servicio. |
| `e21-q23` | D | RITE, IT 1.2.4.5.1.2.b | >75 % en el diseño de las secciones de compuertas conforme a las UNE citadas; no universalizar. |
| `e22-q30` | D | MI-IP 03, §13.2.2 | Pendiente 2 % hacia arqueta, para depósitos de superficie **en el exterior**. |
| `e22-q28` | D | MI-IP 03, §§3.8–3.9 | OK: combustible con punto de inflamación ≥38 °C, inflamable por debajo. |
| `e23-q24` | A | RD 809/2021, art. 7.2 | OK: juntas y accesorios iguales o superiores no son reparación. |
| `e23-q29` | C | RD 809/2021, arts. 8.2.b y 2.m/p | Mal: aumentar **PS** (máxima admisible), no **Pms** (máxima de servicio); el cambio de temperatura debe poder influir en el material. |
| `e24-q21` | A | RD 614/2001, anexo II.A.1, etapa 4 | OK: poner a tierra y en cortocircuito. |
| `e24-q27` | B | RD 614/2001, anexo III.B.2–3 | Se renueva tras cambio **significativo**, no cualquiera, o más de un año sin trabajar así. |
| `e26-q29` | C | RD 513/2017, anexo I, sección 1.ª, 3.3.a | <100 m en zona urbana y <40 m en el resto, salvo otra legislación aplicable. Añadir salvedad. |
| `e26-q27` | B | RD 513/2017, anexo I, sección 1.ª, 5.3 | OK: 20 m en plana, 30 m en semirrígida. |
| `e27-q28` | D | CTE DB-SI 3, tabla 5.1 p. 28 | 10/20 m en Comercial y Pública Concurrencia, solo para **evacuación descendente**. |
| `e27-q22` | C | CTE DB-SI 3, 6.1–3 p. 29 | La barra UNE-EN 1125:2009 satisface el requisito funcional en ese supuesto; la explicación dice que se exige. |
| `e29-q30` | C | INSST NTP 495, Emplazamiento p. 7 | Pauta técnica; el texto dice «difícilmente combustible», no «no combustible»; 1/18 solo para áreas cerradas. |
| `e29-q24` | A | INSST NTP 494, Mantenimiento e inspección p. 10 | Comprobación semanal, incluidos cables y conexiones. Acotar a pauta de la NTP; no presentar como obligación universal. |
| `e03-q22` | B | REBT, ITC-BT-28, 2.3 | Única lista compatible, pero no completa: entre otras omisiones, pabellones deportivos. |
| `e03-q28` | A | REBT, ITC-BT-28, 3.4.2 | OK: máximo 10 A y 12 puntos por línea; dos líneas como mínimo si hay varios puntos. |
| `e30-q22` | A | RITE, IT 1.2.4.4.1 | OK: contador en intercambiador o punto de entrega. |
| `e30-q28` | A | RD 736/2020, art. 6.4 | OK: horquilla orientativa 60–75 %. |
| `e05-q30` | B | RD 346/2011, art. 5.4 | OK: 30 días tras finalizar el contrato. |
| `e05-q22` | D | RD 346/2011, anexo III, 3.b | OK: unión habitualmente en registros secundarios. |
| `e06-q25` | B | REBT, ITC-BT-40, 5 | La norma fija intensidad ≥125 % y caída ≤1,5 %; A (150 % y 1,5 %) también cumple. Pedir mínimo y máximo expresamente. |
| `e06-q26` | B | REBT, ITC-BT-40, 6 | OK: tercer armónico, límite 5 % del valor eficaz de la fundamental. |
| `e07-q22` | B | REBT, ITC-BT-19, 2.7 | OK: corte omnipolar por encima de 1.000 W, salvo prescripción particular. |
| `e07-q30` | B | REBT, ITC-BT-23, 2.2 | OK: contadores, ejemplo de categoría IV. |
| `e08-q29` | D | Guía oficial Industria BT, anexo 4, §2.9 p. 11 | La secuencia directa es la buscada; el tipo de equipo también sirve para otras mediciones. Acotar la pregunta. |
| `e08-q28` | B | Guía oficial Industria BT, anexo 4, §2.8.a pp. 9–10 | OK: impedancia del bucle × intensidad diferencial asignada programada. |
| `e09-q27` | B | RD 1890/2008, ITC EA-04, §2.b | >65 lm/W. Añadir excepción para iluminación navideña y festiva. Además repite `e10-q02`. |
| `e09-q30` | A | RD 1890/2008, ITC EA-07, §2.4 | OK: diferencia máxima del 10 %. |
| `g01-q28` | A | Constitución, art. 86.2 | 30 días desde promulgación. Aclarar que el Congreso se pronuncia dentro del plazo. |
| `g01-q24` | D | Constitución, art. 14 | OK: nacimiento, raza, sexo y religión, lista no cerrada. |
| `g02-q30` | C | Constitución, arts. 148.1 y 149.1.3.ª–4.ª | OK: relaciones internacionales y defensa son exclusivas del Estado. |
| `g02-q29` | D | Constitución, art. 140 | OK: alcalde elegido por concejales o vecinos. |
| `g03-q26` | C | Estatuto de La Rioja, art. 17.Dos | OK: 32–40 diputados. |
| `g03-q28` | B | Estatuto de La Rioja, art. 19.Uno.l | Proporción por número de miembros de los grupos. Precisar ese criterio. |
| `g04-q30` | A | LBRL, arts. 47.2.d, 47.3 y 123.1.e, 123.2 | Clave correcta en ambos regímenes; añadir cita del art. 123 para gran población. |
| `g04-q27` | D | LBRL, arts. 21.1.m y 124.4.h | Clave válida en régimen común; nombrar el régimen para no confundirlo con gran población. |
| `g05-q30` | A | LBRL, art. 124.4.g y 124.5 | Mal: lo indelegable es dictar bandos, no el conjunto «bandos, decretos e instrucciones». |
| `g05-q35` | D | LBRL, art. 130.3 | OK: funcionario de carrera A1, salvo excepción prevista por el Reglamento Orgánico Municipal. |
| `g06-q26` | C | TREBEP, art. 87.1.f | OK: servicios especiales por cargo electivo local retribuido y con dedicación exclusiva. |
| `g06-q28` | A | TREBEP, arts. 90.1 y 98.3 | >6 meses como regla general; la suspensión provisional mantenida por las medidas judiciales del art. 98.3 no causa pérdida del puesto. |
| `g07-q25` | B | Ley 39/2015, art. 39.3 | Faltan presupuestos de hecho ya existentes y delimitar derechos **e intereses legítimos** de terceros en ambos supuestos. |
| `g07-q26` | A | Ley 39/2015, arts. 47.1.b y 48.2–3 | Clave válida. La explicación trata retrasos y defectos de forma como anulabilidad automática; la ley pone condiciones. |
| `g08-q29` | C | Ley 31/1995, art. 29.2.3.º y 29.3 | OK: usar bien y no anular dispositivos de seguridad. |
| `g08-q26` | C | Ley 31/1995, art. 22.1 | Incompleta: se evalúan efectos de las condiciones sobre la salud; falta peligro para el trabajador u otras personas, y precisar la excepción legal. |

### Temas revisados enteros

Por fallos en ambas preguntas de muestra, ampliación a **E01, E14, E18, E27, E29 y G07**: 48 nuevas restantes y 120 anteriores, además de las 12 ya incluidas en la muestra. No se extendió G04: las dos claves se sostienen, con precisiones de régimen/cita anotadas arriba.

- **E01:** ocho de las diez altas se apoyan en la NTP 460 pero enlazan a la 316: `q22`, `q24`–`q30`. `q22` pregunta qué «mide» en vez de en qué consiste. En anteriores, `q07` y `q12` citan XXIV en vez de XXIII de la Orden EFD/206/2026; `q15` atribuye a la orden un nombre de fase que esta no usa; `q05` debe precisar las diferencias por uso y equipo de la tabla RITE IT 3.3.
- **E14:** `q21` debe distinguir RD 3/2023 art. 3.2.a de 3.2.c (balnearios); `q28` omite el estándar análogo permitido por art. 46.2.b; `q30` omite la otra categoría de hospitales de la tabla 20. Anteriores a precisar: `q09` (art. 45: instalación, no retirada general), `q10` (44.1: obra nueva/reparación/reconstrucción), `q16` (22.2.h: partes A y B), `q18` (2.1.b: destino, no tratamiento obligatorio), `q19` (23–24: tipo AB y confirmación de parámetros químicos).
- **E18:** `q21` omite refrigeración por absorción como supuesto del pliego §3.2.3; `q25` pierde «preferentemente» (§3.3.2); `q26`–`q27` deben citar el pliego en el enunciado; `q28` debe decir superficie útil homologada; `q29` debe indicar «normalmente». En la anterior `q14`, el pliego §3.2.2 respalda la regla de latitud; la guía IDAE-ASIT citada no la formula igual.
- **E27:** `q23` exige delimitar itinerario y tipo de puerta (SI 3, 6.5); `q26` debe recoger las dos bases de ocupación del atrio (8.1); `q27` debe acotar la excepción al segundo tipo de plaza (9.1). En anteriores, `q08` omite la nota de alojamientos de hasta 20 plazas; `q20` debe decir «accesibles únicamente a efectos de mantenimiento».
- **E29:** limitar `q21` a la NTP 494; en `q23`, el daño al aislamiento es posible, no necesario; en `q25`–`q26`, quitar explicaciones causales/comparativas que esa ficha no establece. En la anterior `q08`, la presión de la NTP 495 es un ejemplo, no un valor universal.
- **G07:** en `q21`, el art. 21.1 dice «únicamente»; en `q23`, el art. 30.2 admite excepción; en `q27`, diez días es el plazo inicial; en `q28`, precisar acuerdo del órgano competente; `q29` debe limitarse a infracción puntual o explicar cómputo e interrupción; `q30` requiere «dictada y notificada». En anteriores, precisar `q03` (impulso en todos los trámites), `q15` (excepción UE al tope), `q16` (régimen local) y `q20` (excepciones al silencio positivo).

Fuentes oficiales de consulta: BOE consolidado, identificadores **BOE-A-1978-31229** (Constitución), **BOE-A-1982-15030** (Estatuto), **BOE-A-1985-5392** (LBRL), **BOE-A-2015-11719** (TREBEP), **BOE-A-2015-10565** y **BOE-A-2015-10566**, **BOE-A-1995-24292** (LPRL), **BOE-A-2002-18099** (REBT), **BOE-A-2007-15820** (RITE), **BOE-A-2024-7258**, **BOE-A-2023-628**, **BOE-A-2022-10297**, **BOE-A-1997-22316**, **BOE-A-2021-16407**, **BOE-A-2001-11881**, **BOE-A-2017-6606**, **BOE-A-2020-9272**, **BOE-A-2011-5834**, **BOE-A-2008-18634**; CTE DB-SI (portal oficial del CTE); Pliego IDAE de baja temperatura (2009); Guía BT, anexo 4, Ministerio de Industria; fichas oficiales INSST NTP 316, 460, 494 y 495. Los localizadores concretos constan en la tabla.

## Sesgos y repeticiones

- **Longitud: pasa.** 113/299 (**37,79 %**) contando empates en longitud máxima; 57/299 (**19,06 %**) si la correcta es la única más larga. Longitud en caracteres.
- **Posición: no pasa.** Recuento A/B/C/D solo en las altas, no diluido con las anteriores. Con 9 o 10 altas, cuatro claves en una posición ya superan el 35 %. Temas que incumplen: E01 `10/0/0/0`, E03 `5/3/1/1`, E06 `1/4/2/3`, E07 `2/2/1/5`, E08 `0/3/1/5`, E09 `5/1/0/4`, E12 `4/1/4/1`, E14 `4/1/1/4`, E16 `0/3/2/5`, E17 `2/1/4/3`, E18 `3/1/4/2`, E19 `4/1/5/0`, E21 `0/2/3/5`, E22 `5/0/1/4`, E23 `5/2/3/0`, E24 `1/2/5/2`, E26 `4/2/3/1`, E27 `1/2/3/4`, E30 `5/1/4/0`, G01 `2/2/0/6`, G02 `1/1/5/3`, G04 `2/1/4/3`, G05 `5/2/2/1`, G06 `4/2/2/2`, G08 `2/1/3/4`. Pasan E05, E20, E29, G03 y G07.
- **Enunciados:** cero duplicados literales tras normalizar mayúsculas, tildes, espacios y puntuación, comparando las altas con todo el banco. Cribado semántico: 852 pares candidatos, 349 leídos (al menos uno por cada alta), no exhaustivo. **Ocho repeticiones claras:** `e09-q27/e10-q02`, `e07-q29/e02-q15`, `e03-q26/e11-q16`, `g04-q21/g04-q19`, `e16-n32/e21-q11`, `e16-n31/e21-q21`, `e16-n29/e21-q27`, `e16-n30/e30-q21`.
- **Distractores:** leídas 1.196 opciones; cero comodines «todas/ninguna de las anteriores» y ninguna broma inequívoca. Sustituir alternativas de descarte fácil, por ejemplo `g08-q29` D (ajustes caseros), `e21-q28` A/B (color, marca, año) y `e29-q24` B/C (pintura o color).

## Privacidad e informes

- `git ls-files` sin PDFs. Rutas y contenido de árbol de trabajo, índice y `HEAD`: sin coincidencias de nombres completos del inventario privado ni enlaces a motores de búsqueda. Los enlaces directos a documentos oficiales no son buscadores ni PDFs adjuntos. Las referencias genéricas a la carpeta local no identifican archivos.
- Historial alcanzable: 223 commits revisados, sin PDFs versionados. Sí contiene nombres completos privados en 44 versiones de archivo, 31 rutas históricas. Evidencia sin reproducir nombres: `34a2d90:app/packs/borradores/tema-29.json`, líneas 3–19; `216915b:docs/verificacion/muestra-09-16.md`, líneas 7, 18, 30, 41, 53, 65, 75 y 86. No se revisaron remotos/despliegues ni se modificó el historial.
- **15/15 informes** bajo `docs/verificacion-externa/`. Cubren 299 altas reales de 30 borradores, incluido E08 con nueve. Los IDs tabulados existen en el pack local y las claves de fuente existen en los borradores. Los problemas de montaje que algunos informes anotan no se reprodujeron en el montaje final local. Eso no invalida que ocurrieran durante el trabajo paralelo.
- Trazabilidad: `922f6c9` documenta el reemplazo de las diez altas de E01, pero sus enlaces efectivos requieren corrección. El informe E14/E16 atribuye un ajuste a `e14-q21`; no hay cambio rastreable en el enunciado ni la clave entre su alta en `e9f21d5` y la revisión `f229d5c`. No concluyo que no se revisara: el ajuste declarado no se puede atribuir a ese commit. Las confirmaciones de los informes son demasiado amplias para las discrepancias verificadas arriba.

No se corrigieron borradores, pack ni app en esta revisión. Solo se añade este informe en un commit local.

VEREDICTO: NO APROBADO
