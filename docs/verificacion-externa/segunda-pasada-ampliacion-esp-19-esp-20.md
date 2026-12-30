# Segunda pasada independiente: específicos 19 y 20 (preguntas nuevas)

Alcance: las 20 preguntas añadidas respecto a `bd8de96` (e19-q21 a e19-q30 y e20-q34 a e20-q43). Verificación de cero: se abrió el texto consolidado vigente de cada norma y se leyó el apartado citado antes de decidir la clave. No se reutilizó la verificación anterior de estas preguntas.

Fuentes abiertas (28/12/2026):

- [RD 487/2022, texto consolidado del BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2022-10297). Última versión consolidada: 03/07/2024 (RD 614/2024). Incluye las disposiciones transitorias tercera, cuarta y sexta.
- [RITE (RD 1027/2007), texto consolidado del BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2007-15820). Versión 02/08/2022. IT 1.1.4.1 y 1.1.4.2 leídas en el texto consolidado.
- [Guía del IDAE «Ahorro y recuperación de energía en instalaciones de climatización», fuente técnica (no normativa), § 3.1, p. 45](https://www.idae.es/sites/default/files/documentos/publicaciones_idae/documentos_09_guia_tecnica_ahorro_y_recuperacion_de_energia_en_instalaciones_de_climatizacion_dd65072a.pdf). Para la saturación adiabática no hay norma aplicable.

Ambos reales decretos figuran vigentes en el BOE.

La revisión final (`docs/REVIEW-ampliacion-30.md`) dio por OK e19-q24, e19-q26, e20-q36 y e20-q42. Se comprobaron de nuevo. e20-q36 se sustituye, pero su clave era correcta: el motivo es la repetición con e20-q32.

| ID | Estado | Fuente oficial abierta (apartado) | Qué dice | Cambio hecho |
|---|---|---|---|---|
| e19-q21 | Verificada | RD 487/2022, anexo VI, parte A.2.3 | Si se toman muestras de agua a temperaturas muy diferentes, no se transportan en la misma nevera. | Ninguno. |
| e19-q22 | Verificada | RD 487/2022, anexo VIII, parte B.2, tabla 8 | Torres con 10.000 UFC/L o más: parar, vaciar en su caso, limpiar y desinfectar antes de reiniciar y remuestrear a los 15–30 días. | Ninguno. |
| e19-q23 | Verificada | RD 487/2022, anexo VI, parte A.2, tabla 4 | Legionella: 1.000 ml; menos de 24 h a 6–18 °C, o más de 24 y menos de 48 h a 5 ± 3 °C. | Ninguno. |
| e19-q24 | Verificada | RD 487/2022, anexo III, parte A.7.c | Acumuladores finales: 60 °C mínimo; interacumuladores de doble tanque: 70 °C mínimo. | Ninguno. No repite e19-q13 (acumulador ordinario y retorno). |
| e19-q25 | Verificada | RD 487/2022, anexo IV, parte A.5 | Limpieza y desinfección general al menos una vez al año, salvo indicación específica; también tras parada superior a un mes. | Ninguno. |
| e19-q26 | Verificada | RD 487/2022, anexo IV, parte B.1.2 | Revisión de puntos terminales mensual por muestra rotatoria y, al menos una vez al año, en todos. | Ninguno. |
| e19-q27 | Verificada, distractores cambiados | RD 487/2022, art. 8.2.a.2.º–3.º | El diagnóstico incluye un plano o esquema señalizado con los puntos de toma de muestra y de posible emisión de aerosoles. | Dos distractores demasiado fáciles (certificado energético, presupuesto) sustituidos por errores creíbles sobre el plano y el esquema de consumo. |
| e19-q28 | Verificada | RD 487/2022, art. 8.5 | Documentación y registros conservados al menos cinco años desde su generación. | Ninguno. |
| e19-q29 | Sustituida | RD 487/2022, art. 11.5 y disposición transitoria sexta (añadida por el RD 614/2024) | La acreditación de la entidad para la toma (art. 11.5) tiene régimen transitorio hasta el 01/01/2030; hasta entonces la toma se hace según el anexo VI. Con la pregunta anterior la clave no es única como afirmación de hoy. | Pregunta reemplazada por el art. 11.2: las tomas se hacen según procedimientos documentados que figuran en el programa de muestreo y análisis del agua. Clave de `sources` cambiada a art. 11.2. |
| e19-q30 | Verificada | RD 487/2022, art. 18.5; disposición transitoria tercera | Personal del programa de tratamiento: cualificación SEA492_2 o certificado de profesionalidad que acredite sus unidades de competencia. | Ninguno. |
| e20-q34 | Verificada | RITE, IT 1.1.4.1.3, apartado 2 | Las ecuaciones de velocidad media admisible se aplican con temperatura seca entre 20 y 27 °C. | Ninguno. |
| e20-q35 | Verificada | RITE, IT 1.1.4.1.4 | Otras condiciones de bienestar: corrientes de aire, diferencia vertical de temperatura, suelos calientes o fríos y asimetría radiante. | Ninguno. |
| e20-q36 | Sustituida | RITE, IT 1.1.4.1.2, apartado 3 (misma base que e20-q32) | La clave era correcta (1–2 °C sobre el agua, máximo 30 °C), pero la pregunta repetía la base de e20-q32: mismo apartado y misma explicación con el 65 % de humedad. | Reemplazada por el método D de la IT 1.1.4.2.3, apartado 1: espacios no dedicados a ocupación humana permanente (tabla 1.4.2.4). |
| e20-q37 | Verificada | RITE, IT 1.1.4.2.3, método A, letras b y c | En locales con permiso de fumar, el caudal de la tabla 1.4.2.1 es como mínimo el doble. | Ninguno. |
| e20-q38 | Verificada | RITE, IT 1.1.4.2.3, método C, letra a | El método de CO₂ de la letra a se aplica a locales de elevada actividad metabólica sin permiso de fumar. | Ninguno. La letra b también admite la tabla para locales de alta producción de contaminantes, pero ningún distractor depende de ella. |
| e20-q39 | Verificada | RITE, IT 1.1.4.2.3, apartado 2 | Piscinas: 2,5 dm³/s por m² de lámina de agua y playa (sin espectadores), más el caudal de humedad si procede; presión negativa de 20 a 40 Pa. | Ninguno. |
| e20-q40 | Verificada, distractores cambiados | RITE, IT 1.1.4.2.4, apartado 3 | ODA 3G (concentraciones muy altas de gases) y ODA 3P (partículas). | Tres distractores con códigos inventados sustituidos por errores creíbles: ODA 2G/2P, códigos G y P intercambiados, y «sin subdivisiones». |
| e20-q41 | Verificada | RITE, IT 1.1.4.2.4, apartado 8 | Recuperadores de calor: filtro de la clase que recomiende el fabricante; si no hay recomendación, F6 como mínimo. | Ninguno. |
| e20-q42 | Verificada | RITE, IT 1.1.4.2.3, método B, tabla 1.4.2.2 | Calidad del aire percibido en decipols: IDA 1 = 0,8 dp; IDA 2 = 1,2 dp; IDA 3 = 2,0 dp; IDA 4 = 3,0 dp. | Ninguno. |
| e20-q43 | Verificada, distractor cambiado | IDAE, guía, fuente técnica (no normativa), § 3.1, p. 45 | En la saturación adiabática, el calor sensible se convierte en latente: la temperatura seca baja y la humedad sube. | Un distractor demasiado fácil («mantiene temperatura y humedad») sustituido por un error creíble sobre el sentido del calor. |

## Resumen de cambios

- Preguntas sustituidas: e19-q29 (régimen transitorio del art. 11.5) y e20-q36 (repetición con e20-q32).
- Distractores cambiados sin cambiar la clave: e19-q27, e20-q40 y e20-q43.
- Claves: revisadas en todas las preguntas nuevas. Las posiciones de la clave no cambian; las dos sustituidas mantienen la posición 2 (índice `a`=2).
- Repeticiones: cada pregunta nueva se comparó con las antiguas del mismo tema. No quedan dos preguntas que pregunten lo mismo.

Pendiente de otros: `app/packs/index.json` y `app/packs/oposicion-fp2.json` ya tenían cambios de otros trabajos antes de esta pasada; no se incluyen en los commits de esta tarea.
