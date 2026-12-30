# Verificación externa de la cobertura nueva — Específico 4 (esp-04)

Fecha de comprobación: 23-12-2026. Verificador: perfil `haiku` (tarea t_88ace897).
Alcance: las 15 preguntas nuevas (e04-q21 a e04-q35) y las 4 tarjetas nuevas
(de la 7.ª a la 10.ª). Las preguntas e04-q01 a e04-q20, las 6 tarjetas
anteriores y el resto de la guía no se han repasado en esta pasada.

## Fuentes leídas

- IDAE, «Pliego de condiciones técnicas de instalaciones aisladas de red» (PCT-A-REV, febrero 2009). Texto completo descargado de https://idae.es/publicaciones/instalaciones-de-energia-solar-fotovoltaica-pliego-de-condiciones-tecnicas-de-0 (PDF de 4 páginas, leído íntegro en los apartados citados).
- IDAE, «Pliego de condiciones técnicas de instalaciones conectadas a red» (PCT-C-REV, julio 2011). Texto completo descargado de https://idae.es/publicaciones/instalaciones-de-energia-solar-fotovoltaica-pliego-de-condiciones-tecnicas-de (46 páginas).
- INSST, revista Erga Formación Profesional n.º 116 (enero-junio 2024), artículo «Claves para la prevención de riesgos laborales en la ejecución de instalaciones solares fotovoltaicas sobre cubiertas» (sección Opinión). Texto completo de https://www.insst.es/documents/94886/8136651/ERGA+Formaci%C3%B3n+Profesional+-+N%C3%BAmero+116+-+A%C3%B1o+2024.pdf. Es un artículo de opinión de un técnico de prevención, no una norma ni una guía oficial del INSST.
- Colegio Oficial de Ingenieros de Telecomunicación (COIT), «Energía Solar Fotovoltaica» (informe del Grupo de Nuevas Actividades Profesionales). URL pública: https://www.coit.es/ Páginas 24, 28, 44, 55 y 66-67 (numeración impresa del propio documento). Es una fuente técnica, no normativa.

## Tabla por pregunta

| id | estado | fuente leída | qué dice |
|---|---|---|---|
| e04-q21 | CONFIRMADA (explicación reescrita) | PCT aisladas, 3.4.1 | «Dispositivo encargado de proteger a la batería frente a sobrecargas y sobredescargas». Sin baterías, el regulador deja de ser necesario. |
| e04-q22 | SUSTITUIDA | COIT, pág. 44 | La fuente no contiene la fórmula de separación entre filas que citaba la versión anterior (no aparece en el documento). La pregunta pasa a inclinación óptima: «la inclinación óptima a la latitud del lugar menos 10º» y «la orientación óptima hacia el sur». |
| e04-q23 | CONFIRMADA | PCT aisladas, 3.2.6 | CEM: «Irradiancia 1000 W/m²», «Distribución espectral AM 1,5 G», «Incidencia normal», «Temperatura de célula: 25 °C». |
| e04-q24 | CONFIRMADA (enunciado y explicación ajustados) | PCT aisladas, 3.2.8 | TONC: «definida como la temperatura… 800 W/m², AM 1,5 G, temperatura ambiente 20 °C y viento de 1 m/s». Enunciado: «se mide» → «se define». |
| e04-q25 | CORREGIDA (explicación) | COIT, pp. 24 y 28 | Eficiencia industrial: «hasta el 15 % para silicio monocristalino y 13 % para multicristalino». Capa delgada (incluido el silicio amorfo): «su eficiencia récord siempre fue la mitad que la lograda en silicio monocristalino». Se quitó el dato «amorfo por debajo del 10 %», que el documento no da (el 10 % del documento es cuota de ventas). |
| e04-q26 | CONFIRMADA | PCT aisladas, 5.2.3.1 | «Los módulos deberán llevar los diodos de derivación para evitar las posibles averías de las células y sus circuitos por sombreados parciales». |
| e04-q27 | CONFIRMADA | PCT aisladas, 5.2.3.3 | «potencia máxima y corriente de cortocircuito reales… comprendidas en el margen del ± 5 %» de los valores de catálogo. |
| e04-q28 | CORREGIDA (explicación) | PCT conectadas a red, 5.2.1 | «Deberán cumplir la norma UNE-EN 61730… sobre cualificación de la seguridad de módulos». 61215: diseño de silicio cristalino. 61646: lámina delgada. 62108: concentración (CPV). La 62446-1 no aparece en ese apartado (se quitó la descripción que la atribuía). |
| e04-q29 | CONFIRMADA | PCT conectadas a red, 5.4.2 | «Seguimiento automático del punto de máxima potencia del generador». |
| e04-q30 | CONFIRMADA | PCT conectadas a red, 5.4.6.2 | Rendimiento de potencia del inversor «como mínimo del 92 % y del 94 %» al 50 % y al 100 % de la potencia nominal. |
| e04-q31 | CONFIRMADA | PCT conectadas a red, 5.4.7 | «IP 65 para inversores instalados a la intemperie»; «IP 20» en interior inaccesible; «IP 30» en interior accesible. |
| e04-q32 | CONFIRMADA | PCT aisladas, 5.9.1 (y 5.2.4) | «Tensiones nominales superiores a 48 voltios»: toma de tierra a la que va como mínimo «la estructura soporte del generador y los marcos metálicos de los módulos». |
| e04-q33 | CORREGIDA (enunciado y atribución) | INSST Erga 116, sección Opinión | «un riesgo especialmente grave de caída a distinto nivel» en el montaje sobre cubierta. Es un artículo de opinión, no una norma: el enunciado lo dice así. |
| e04-q34 | CONFIRMADA | PCT conectadas a red, 8.2.6 | «al menos, una visita (anual para el caso de instalaciones de potencia de hasta 100 kWp y semestral para el resto)». |
| e04-q35 | CORREGIDA (definición y opción) | PCT conectadas a red, 7.2.3 | «Eficiencia de la instalación en condiciones reales de trabajo», con temperatura, cableado, dispersión, suciedad, seguimiento MPP e inversor. La opción pasa a «la eficiencia de la instalación en uso real». |

## Tarjetas nuevas

| cue | estado | fuente leída | qué dice |
|---|---|---|---|
| Rendimiento mínimo del inversor conectado a red | CORREGIDA (trampa) | PCT conectadas a red, 5.4.6.2; PCT aisladas, ejemplo de cálculo | Red: 92 % al 50 % y 94 % a plena carga. La trampa anterior hablaba de «inversor de aislada» sin base; ahora se cita el 85 % del ejemplo de cálculo de aisladas. |
| Riesgo más grave al montar paneles en cubierta | CORREGIDA (trampa) | INSST Erga 116, sección Opinión | Caída a distinto nivel. La trampa dice ahora «el artículo», no «el INSST». |
| Frecuencia de la revisión preventiva en conectada a red | CONFIRMADA | PCT conectadas a red, 8.2.6 | Anual hasta 100 kWp, semestral para el resto. |
| Diodos de derivación del módulo | CONFIRMADA | PCT aisladas, 5.2.3.1 | Protegen las células frente a sombreados parciales. |

## Cuenta por estado

- Preguntas nuevas (15): CONFIRMADA 10 (q21, q23, q24, q26, q27, q29, q30, q31, q32, q34); CORREGIDA 4 (q25, q28, q33, q35); SUSTITUIDA 1 (q22).
- Tarjetas nuevas (4): CONFIRMADA 2; CORREGIDA 2.
- Q22 es una pregunta nueva: su clave sigue en la posición 1 de las cuatro opciones.

## Revisión de opciones

- Longitud: en las 15 preguntas nuevas la diferencia entre la opción más larga y la más corta es como máximo de 14 caracteres (q29). En q31 las cuatro opciones son siglas IP de 4 caracteres.
- Sin distractores de broma: todas las opciones falsas son valores o normas reales del mismo bloque (p. ej. «±10 %», «UNE-EN 62108», «IP44»).
- Clave más larga: en q25, q28, q30 y q31 la clave empata con otra opción en longitud; en ninguna pregunta nueva la clave es la única más larga.

## Notas

- El pack está montado (`montar_pack.py`): 0 errores, 0 avisos, 24 tests OK.
- Pendiente fuera de esta tarjeta: revisar e04-q01 a q20 y las 6 tarjetas anteriores; la guía no se ha vuelto a leer línea a línea.
