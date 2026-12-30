# Verificación externa: Específico 14 y 16

Fuentes oficiales leídas: [RD 3/2023, texto consolidado BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2023-628), con actualización publicada el 11/01/2023; [RITE, RD 1027/2007, texto consolidado BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2007-15820), con actualización publicada el 02/08/2022. El BOE indica que la consolidación es informativa; se consultó como texto consolidado vigente disponible. Sin cambios posteriores acreditados aquí.

| id | estado | fuente oficial leída | qué dice |
|---|---|---|---|
| e14-q21 | Corregida y confirmada | RD 3/2023, art. 3.2.a | Ajustado el enunciado para preguntar por una categoría excluida: aguas minerales naturales envasadas. Las otras opciones no son excluidas. |
| e14-q22 | Confirmada | RD 3/2023, arts. 28.7 y 29 | El plazo máximo inicial es 3 años; la prórroga puede ser de hasta otros 3 años. |
| e14-q23 | Confirmada | RD 3/2023, anexo I, parte A | Valor de Legionella spp.: 100 UFC/l. |
| e14-q24 | Confirmada | RD 3/2023, anexo I, parte B | Nitrato: 50 mg/l. |
| e14-q25 | Confirmada | RD 3/2023, anexo I, parte B, nota 10 | Régimen transitorio de 10 µg/l hasta 2030 en red, depósitos y salida de ETAP; 2035 en grifo interior. |
| e14-q26 | Confirmada | RD 3/2023, anexo I, parte C | pH entre 6,5 y 9,5. |
| e14-q27 | Confirmada | RD 3/2023, art. 43.2 | Desinfectantes para agua de consumo: tipo de producto 5 (TP5). |
| e14-q28 | Confirmada | RD 3/2023, art. 46.2.b | Aparatos en punto de uso según UNE 149101. |
| e14-q29 | Confirmada | RD 3/2023, anexo II, parte C, 1.d | Control de rutina semanal, salvo análisis de control o completo esa semana. |
| e14-q30 | Confirmada | RD 3/2023, anexo VIII, parte A | Hoteles y edificios turísticos: umbral de 500 plazas. |
| e16-n27 | Confirmada | RITE, IT 1.2.4.1.2.3 | Quemadores de gas regulados siempre de forma modulante. |
| e16-n28 | Confirmada | RITE, IT 1.2.4.2.1.1 | Pérdidas de las conducciones de agua, máximo 4 % de la potencia máxima transportada. |
| e16-n29 | Confirmada | RITE, IT 1.2.4.2.1.1 | Para instalaciones de más de 70 kW aplica el método alternativo de cálculo del aislamiento. |
| e16-n30 | Confirmada | RITE, IT 1.2.4.4 | Contador individual de ACS en la acometida de cada unidad de consumo para reparto de gastos. |
| e16-n31 | Confirmada | RITE, IT 1.2.4.5.1 | Sistemas todo aire de más de 70 kW en refrigeración: enfriamiento gratuito. |
| e16-n32 | Confirmada | RITE, IT 1.2.4.5.2 | Recuperación de energía cuando el aire expulsado mecánicamente supera 0,28 m³/s. |
| e16-n33 | Confirmada | RITE, IT 1.2.4.3.5 | Automatización y control en edificio no residencial por encima de 290 kW, con las condiciones reglamentarias. |
| e16-n34 | Confirmada | RITE, IT 1.3.4.1.2.6 | Sala de máquinas: altura mínima 2,50 m y 0,5 m libres sobre caldera. |
| e16-n35 | Confirmada | RITE, IT 1.3.4.1.3.2 | Por encima de 400 kW, cada generador con conducto propio de evacuación. |
| e16-n36 | Confirmada | RITE, IT 1.3.4.2.7 | En diámetros superiores a DN 32 no se admite retención de simple clapeta. |

Tarjetas nuevas: claves 3 años, plomo, 4 % y 290 kW cotejadas con los apartados citados arriba. No comprobé exhaustivamente similitud de longitud de las cuatro opciones ni duplicidad contra el conjunto previo, así que no doy esos controles por certificados.

**Estado de validación:** `python3 herramientas/montar_pack.py` falla por entradas sin `name` en fuentes de otros borradores (RD 487/2022, RITE e IDAE). El validador corrido directamente sobre cada borrador no sirve para estos archivos de entrada y marca 125 errores de formato; no valida el pack final. `python3 -m unittest herramientas.test_packs`: 25 pruebas OK. Montaje y validación de la web quedan bloqueados hasta reparar esas fuentes ajenas. No modifiqué esos borradores. Además, e14-q21 necesita afinarse: la opción elegida es verdadera, pero el enunciado singular «qué aguas» abarca otras exclusiones.
