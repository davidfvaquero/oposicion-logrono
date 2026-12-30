# Verificación externa: Específico 23 y 24

Fuente primaria leída: BOE, texto consolidado del [Real Decreto 809/2021](https://www.boe.es/buscar/act.php?id=BOE-A-2021-16407), última actualización indicada por el BOE: 03/09/2025; y del [Real Decreto 614/2001](https://www.boe.es/buscar/act.php?id=BOE-A-2001-11881), texto consolidado. Ambos textos se mantienen vigentes a la fecha de esta revisión (28/12/2026). El contenido de cada respuesta y apartado citado se comprobó directamente en esos textos.

| id | estado | fuente oficial leída | qué dice |
|---|---|---|---|
| e23-q21 | Confirmada | RD 809/2021, anexo I, 1.9 | EIP-1 para instalaciones sin proyecto; EIP-2 para instalaciones que requieren proyecto. EIP-2 debe contar con persona técnica titulada universitaria con competencia específica. |
| e23-q22 | Confirmada | RD 809/2021, anexo II, 1.a-b | Proyecto si el total P·V supera 25.000 bar·l; si puede aumentar la presión por llama, calor peligroso o reacciones, el umbral es 10.000. |
| e23-q23 | Confirmada | RD 809/2021, art. 5.1 | Antes de poner en servicio, acreditar ante el órgano autonómico competente las condiciones de seguridad y presentar la documentación requerida; puede sustituirse por declaración responsable. |
| e23-q24 | Confirmada | RD 809/2021, art. 7.2 | No son reparación la sustitución de juntas ni cambiar accesorios por otros de características o función iguales o superiores. |
| e23-q25 | Confirmada | RD 809/2021, art. 7.4-5 | Toda reparación requiere inspección de organismo de control; antes de volver al servicio, inspección periódica de nivel C. |
| e23-q26 | Confirmada | RD 809/2021, art. 9.5 | Mantenimiento según condiciones e instrucciones de fabricante; examen al menos anual y comprobaciones enumeradas. |
| e23-q27 | Confirmada | RD 809/2021, art. 13 | Accidente con daños importantes: notificación lo antes posible y como máximo en 24 horas; informe dentro de un mes. |
| e23-q28 | Confirmada | RD 809/2021, art. 4.4 | La instalación y puesta en servicio por cambio de emplazamiento se tramita conforme a los arts. 3, 4 y 5 y, si procede, la ITC. |
| e23-q29 | Confirmada | RD 809/2021, art. 8.2.b | Son importantes cambios de prestaciones (incluidos PS, temperatura relevante, volumen o fluido de mayor riesgo), función, tipo o componentes con impacto en diseño/contención; requieren reevaluación como equipo nuevo. |
| e23-q30 | Confirmada | RD 809/2021, art. 12 | En casos excepcionales y motivados, la comunidad autónoma puede autorizar condiciones especiales con nivel equivalente de seguridad, a solicitud de titular e informe favorable de organismo de control. |
| e24-q21 | Confirmada | RD 614/2001, anexo II, A.1 | Orden: desconectar; prevenir realimentación; verificar ausencia de tensión; puesta a tierra y cortocircuito; proteger y señalizar. La cuarta es puesta a tierra y cortocircuito. |
| e24-q22 | Confirmada | RD 614/2001, anexo II, A | Maniobras para dejar sin tensión y reponerla: personal autorizado; en alta tensión, además cualificado. |
| e24-q23 | Confirmada | RD 614/2001, anexo II, A.1.3 | En alta tensión se comprueba el funcionamiento del dispositivo de verificación antes y después de verificar ausencia de tensión. |
| e24-q24 | Confirmada | RD 614/2001, anexo II, A.1.4 | Conectar primero a tierra y después a los elementos; equipos visibles desde el área de trabajo, si es posible. |
| e24-q25 | Confirmada | RD 614/2001, anexo III, A.1 | Trabajos en tensión: trabajadores cualificados, con procedimiento estudiado y, si la novedad/complejidad lo requiere, ensayado sin tensión. |
| e24-q26 | Confirmada | RD 614/2001, anexo III, A.6 | Prohibir o suspender al aire libre por tormenta, lluvia o viento fuertes, nevadas u otras condiciones que dificulten visibilidad o manejo de herramientas. |
| e24-q27 | Confirmada | RD 614/2001, anexo III, B.2-3 | Autorización escrita del empresario para trabajo en alta tensión; nueva comprobación/autorización si cambia procedimiento o tras más de un año sin realizarlo. |
| e24-q28 | Confirmada | RD 614/2001, anexo IV, A.1 | Maniobras, mediciones, ensayos y verificaciones corresponden a autorizados; para mediciones/ensayos/verificaciones en alta tensión, cualificados, con apoyo autorizado bajo supervisión cuando proceda. |
| e24-q29 | Confirmada | RD 614/2001, anexo V, A.2.2 | Vigilancia no exigible fuera de la zona de proximidad o en instalaciones de baja tensión. |
| e24-q30 | Confirmada | RD 614/2001, anexo V, B.1 | Acceso a recintos eléctricos restringido a autorizados o a personal bajo vigilancia continuada, informado de riesgos y precauciones. |

**Tarjetas nuevas:** Específico 23: «EIP-2» y «25.000 bar·litro», respaldadas por RD 809/2021, anexo I, 1.9 y anexo II, 1.a. Específico 24: «Cinco etapas» y «Autorización en alta tensión», respaldadas por RD 614/2001, anexos II A.1 y III B.2-3.

Las 20 preguntas nuevas se contrastaron entre sí y con las 20 anteriores de cada tema: no hay pregunta repetida exacta. Claves únicas de acuerdo con los apartados citados; distractores revisados contra el texto oficial. Longitudes comparables en general; la diferencia más visible está en e23-q26 (opción de 23 caracteres frente a 30-32), sin afectar la respuesta. No se halló motivo para sustituir preguntas.

**Validación:** `python3 -m unittest herramientas.test_packs` — 25 pruebas OK. El montaje global no queda verde: al montar la copia temporal del árbol completo, el validador reporta 11 errores en Específico 17 y 18 (fuentes no registradas en esos borradores), ajenos a estos dos temas. La invocación del validador sobre un borrador individual no es válida: espera el pack final completo. No se alteraron esos temas ajenos ni se escribieron los artefactos generados.