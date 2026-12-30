# Verificación externa — Específico 32 (esp-32)

Fecha de comprobación: 23-12-2026. Fuentes oficiales usadas:

- Real Decreto 311/2022, Esquema Nacional de Seguridad, BOE-A-2022-7191: https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191 (página abierta; artículo 5 y anexo I, apartados 1, 2 y 4, y glosario, leídos en el texto oficial devuelto para esa misma página).
- Reglamento (UE) 2016/679 (RGPD), artículo 33: https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807 (página abierta; artículo 33, apartados 1 a 5, leído en el texto oficial devuelto para esa misma página).
- RITE, Real Decreto 1027/2007, texto consolidado BOE: https://www.boe.es/buscar/act.php?id=BOE-A-2007-15820 (página abierta; artículos 27 y 28, IT 3.2, IT 3.3 y tabla 3.1, leídos en el texto oficial devuelto para esa misma página).

Fuentes descartadas: los apuntes de «Informática aplicada al mantenimiento». No son fuente oficial.

Qué pasó: ninguna de las 20 preguntas antiguas (GMAO, MTBF/MTTR, intranet, CAD, presupuestos, hojas de cálculo, redes corporativas) tiene respaldo en norma oficial. Búsqueda hecha: MTBF y MTTR aparecen definidos en la norma UNE-EN 13306:2018 (AENOR). Es una norma privada, no fuente oficial primaria, así que no vale. Para el resto de conceptos la búsqueda no encontró norma oficial. Por eso se eliminaron todas. El tema quedó con 20 preguntas nuevas, todas sobre normas oficiales que sí tocan los sistemas de información y el mantenimiento: ENS, RGPD y RITE.

Decisión pendiente para David: el tema original («Informática aplicada al mantenimiento») no tiene fuente oficial en este repositorio. Si quiere volver a esos contenidos, hace falta una fuente de referencia (por ejemplo, el temario oficial de la convocatoria) o aceptar el temario de normas de este informe.

| id | estado | fuente oficial (URL abierta + apartado) | qué dice exactamente |
|---|---|---|---|
| e32-q01 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Significado de GMAO: solo en apuntes. |
| e32-q02 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Utilidad de una GMAO: solo en apuntes. |
| e32-q03 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Orden de funcionamiento de una GMAO: solo en apuntes. |
| e32-q04 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Tipos de mantenimiento de una GMAO: solo en apuntes. |
| e32-q05 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | MTBF: sin definición oficial encontrada. |
| e32-q06 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | MTTR: sin definición oficial encontrada. |
| e32-q07 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Aplicaciones a nivel de usuario: solo en apuntes. |
| e32-q08 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Uso de la hoja de cálculo en mantenimiento: solo en apuntes. |
| e32-q09 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Procesador de texto frente a hoja de cálculo: solo en apuntes. |
| e32-q10 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Definición de base de datos: solo en apuntes. |
| e32-q11 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Intranet frente a extranet: solo en apuntes. |
| e32-q12 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Acceso a la intranet: solo en apuntes. |
| e32-q13 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Elementos de una red corporativa: solo en apuntes. |
| e32-q14 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Función de los switches: solo en apuntes. |
| e32-q15 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Definición de CAD: solo en apuntes. |
| e32-q16 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | AutoCAD como programa de dibujo 2D: producto comercial. |
| e32-q17 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Uso del CAD en mantenimiento: solo en apuntes. |
| e32-q18 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Excel para presupuestos sencillos: criterio de apuntes. |
| e32-q19 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Datos de un presupuesto de mantenimiento: solo en apuntes. |
| e32-q20 | ELIMINADA (NO VERIFICABLE) | Ninguna norma oficial | Riesgos de una GMAO mal configurada: solo en apuntes. |
| e32-q21 | NUEVA (verificada) | ENS, anexo I, apartado 2 | Cinco dimensiones de seguridad: confidencialidad [C], integridad [I], trazabilidad [T], autenticidad [A] y disponibilidad [D]. |
| e32-q22 | NUEVA (verificada) | ENS, anexo I, apartado 2 | La usabilidad no es una dimensión del ENS. |
| e32-q23 | NUEVA (verificada) | ENS, anexo I, apartado 4 | Un sistema es de categoría ALTA si alguna dimensión alcanza el nivel ALTO. |
| e32-q24 | NUEVA (verificada) | ENS, anexo I, apartado 4 | Tres categorías: BÁSICA, MEDIA y ALTA. |
| e32-q25 | NUEVA (verificada) | ENS, anexo I, apartado 1 | Re-evaluación anual, o ante modificaciones significativas de los criterios. |
| e32-q26 | NUEVA (verificada) | ENS, artículo 5, letra b) | Principio básico: gestión de la seguridad basada en los riesgos. |
| e32-q27 | NUEVA (verificada) | ENS, anexo I, glosario | Trazabilidad: las actuaciones de una entidad pueden trazarse de forma indiscutible hasta ella. |
| e32-q28 | NUEVA (verificada) | RGPD, artículo 33, apartado 1 | Notificación a la autoridad de control, si es posible, a más tardar 72 horas después de tener constancia. |
| e32-q29 | NUEVA (verificada) | RGPD, artículo 33, apartado 1 | No hace falta notificar si es improbable que haya riesgo para derechos y libertades. |
| e32-q30 | NUEVA (verificada) | RGPD, artículo 33, apartado 2 | El encargado notifica al responsable, sin dilación indebida. |
| e32-q31 | NUEVA (verificada) | RGPD, artículo 33, apartado 5 | El responsable documenta toda violación, aunque no se notifique. |
| e32-q32 | NUEVA (verificada) | RGPD, artículo 33, apartado 3 | Contenido mínimo: naturaleza de la violación, contacto del DPO, consecuencias y medidas. |
| e32-q33 | NUEVA (verificada) | RITE, artículo 27, apartado 1 | Toda instalación térmica tiene un registro de mantenimiento y reparaciones, que forma parte del Libro del Edificio. |
| e32-q34 | NUEVA (verificada) | RITE, artículo 27, apartado 2 | El registro se conserva no menos de cinco años desde cada operación. |
| e32-q35 | NUEVA (verificada) | RITE, artículo 27, apartado 3 | La empresa mantenedora confecciona el registro y responde de las anotaciones. |
| e32-q36 | NUEVA (verificada) | RITE, artículo 28, apartado 1 | El certificado de mantenimiento se suscribe anualmente; validez máxima de un año. |
| e32-q37 | NUEVA (verificada) | RITE, IT 3.3, tabla 3.1 | Instalaciones de potencia superior a 70 kW: mantenimiento preventivo mensual. |
| e32-q38 | NUEVA (verificada) | RITE, IT 3.3, tabla 3.1 | Calderas murales a gas de hasta 70 kW en viviendas: cada 2 años. |
| e32-q39 | NUEVA (verificada) | RITE, IT 3.2, letras a) a e) | Cinco programas o instrucciones: preventivo, gestión energética, seguridad, manejo y funcionamiento. |
| e32-q40 | NUEVA (verificada) | RITE, IT 3.3, apartado 1 | El programa de mantenimiento preventivo se establece en el Manual de uso y mantenimiento, cuando este exista. |

Cuenta final (20 preguntas):

- CONFIRMADA: 0.
- CORREGIDA: 0.
- REFORMULADA: 0.
- NUEVA verificada: 20 (e32-q21 a e32-q40).
- ELIMINADA (NO VERIFICABLE): 20 (e32-q01 a q20; todas las preguntas antiguas).
- PENDIENTE: 0.
