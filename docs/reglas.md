# Manual de reglas de la ruleta y sus principales variantes

Versión: 1.0  
Fecha de consulta documental: 5 de diciembre de 2026  
Idioma: español  
Ámbito: ruleta de casino, apuestas tradicionales, variantes, liquidación y fundamentos probabilísticos.

## Resumen ejecutivo

La ruleta es un juego de azar en el que cada apuesta se enfrenta a la banca. El resultado de un giro válido es una casilla de la rueda, y cada apuesta se liquida según si incluye ese resultado y conforme a su tabla de pagos. No existe un bote compartido que los jugadores deban repartirse.

El manual desarrolla las ruletas de un cero, doble cero y triple cero, las reglas francesas La Partage y En Prison, las apuestas interiores y exteriores, los sectores y vecinos de la rueda, las probabilidades y los procedimientos básicos de mesa.

Las reglas no quedan determinadas únicamente por el nombre «europea», «americana» o «francesa». Es necesario comprobar las casillas, la tabla de pagos, las concesiones del cero, los límites y los procedimientos de apuestas. La ruleta electrónica y los productos con multiplicadores requieren además sus propias condiciones.

Fuentes principales: guía GameSense de MGM Resorts y reglamento de ruleta publicado por Massachusetts Gaming Commission. Se contrasta el cálculo de probabilidades y las reglas francesas con Wizard of Odds, y el triple cero con documentos específicos de TCSJOHNHUXLEY y Metropolitan Casinos. Para secuencias de rueda y sectores se utiliza también una fuente secundaria, separando las inconsistencias detectadas.

Es una síntesis original, no un reglamento contractual ni una transcripción de todas las normas de un casino. Las etiquetas [S01]–[S09] remiten a la trazabilidad documental al final.

## Índice

1. [Objetivo y alcance](#1-objetivo-y-alcance)
2. [Elementos de la mesa](#2-elementos-de-la-mesa)
3. [Ruedas y casillas](#3-ruedas-y-casillas)
4. [Colores y tratamiento del cero](#4-colores-y-tratamiento-del-cero)
5. [Tapete, filas, columnas y docenas](#5-tapete-filas-columnas-y-docenas)
6. [Secuencia de un giro](#6-secuencia-de-un-giro)
7. [Pagos y contabilidad](#7-pagos-y-contabilidad)
8. [Apuestas interiores](#8-apuestas-interiores)
9. [Apuestas exteriores](#9-apuestas-exteriores)
10. [Ruleta europea](#10-ruleta-europea)
11. [Ruleta americana](#11-ruleta-americana)
12. [Ruleta francesa y La Partage](#12-ruleta-francesa-y-la-partage)
13. [En Prison](#13-en-prison)
14. [Triple cero](#14-triple-cero)
15. [Vecinos y sectores](#15-vecinos-y-sectores)
16. [Apuestas simultáneas](#16-apuestas-simultáneas)
17. [Probabilidades y ventaja de la casa](#17-probabilidades-y-ventaja-de-la-casa)
18. [Sistemas de apuestas y límites](#18-sistemas-de-apuestas-y-límites)
19. [Formatos electrónicos y variantes comerciales](#19-formatos-electrónicos-y-variantes-comerciales)
20. [Fichas, límites y etiqueta](#20-fichas-límites-y-etiqueta)
21. [Incidencias](#21-incidencias)
22. [Ejemplos resueltos](#22-ejemplos-resueltos)
23. [Perfil de partida y configuración](#23-perfil-de-partida-y-configuración)
24. [Modelo de liquidación para software](#24-modelo-de-liquidación-para-software)
25. [Casos de prueba](#25-casos-de-prueba)
26. [Glosario](#26-glosario)
27. [Límites y discrepancias documentales](#27-límites-y-discrepancias-documentales)
28. [Trazabilidad documental](#28-trazabilidad-documental)

## 1. Objetivo y alcance

El objetivo de cada apuesta es que el resultado válido pertenezca al número o grupo de números seleccionado. Pueden hacerse varias apuestas distintas en el mismo giro, cada una con su importe y pago. Algunas pueden ganar y otras perder simultáneamente. [S01][S02]

Ganar una apuesta no equivale necesariamente a terminar el giro con beneficio: hay que descontar todas las demás cantidades apostadas.

### 1.1 Precedencia documental propuesta

Para organizar una partida o implementar un juego, definir:

1. Normativa aplicable al establecimiento o producto.
2. Reglamento aprobado de la mesa.
3. Variante, rueda y tabla de pagos anunciadas.
4. Reglas operativas locales expresas.

Esta es una propuesta para ordenar la documentación, no una jerarquía jurídica universal. Los reglamentos de Massachusetts o Nevada citados no se presentan como legislación de México ni como reglas obligatorias de todos los casinos.

### 1.2 Fuera de alcance

No se reproducen todos los productos comerciales con multiplicadores, apuestas progresivas, ruedas especiales, juegos de cartas que imitan ruleta ni todas las promociones de cada operador. Las menciones a ellos identifican qué debe verificarse, sin inventar sus tablas de pago.

## 2. Elementos de la mesa

| Elemento | Función |
|---|---|
| Rueda o cilindro | Contiene las casillas del resultado |
| Bola | Se introduce en la pista y termina en una casilla |
| Casilla o pocket | Compartimento numerado que determina el resultado |
| Tapete o layout | Superficie donde se colocan las apuestas |
| Crupier | Dirige el giro, cierra apuestas y liquida resultados |
| Dolly o marcador | Señala el número ganador en el tapete |
| Fichas | Representan importes o unidades asignadas a un jugador |
| Racetrack | Representación oval de la secuencia de rueda para apuestas de vecinos |
| Panel de resultados | Muestra resultados previos; no cambia el siguiente giro |

La disposición numérica de la rueda y la cuadrícula del tapete son diferentes. Dos números vecinos en el cilindro no tienen por qué tocarse en el tapete. [S01][S02][S06]

## 3. Ruedas y casillas

### 3.1 Un cero

- Números del 1 al 36.
- Casilla adicional 0.
- Total: 37 resultados.
- Dieciocho rojos, dieciocho negros y un verde. [S03][S06]

### 3.2 Doble cero

- Números del 1 al 36.
- Casillas 0 y 00.
- Total: 38 resultados.
- Dieciocho rojos, dieciocho negros y dos verdes. [S01][S03]

### 3.3 Triple cero

- Números del 1 al 36.
- Casillas 0, 00 y 000.
- Total: 39 resultados.
- El tercer cero puede representarse con un logotipo en un producto concreto. [S04][S05]

0, 00 y 000 son identificadores diferentes. No se convierten todos al número entero cero al registrar o liquidar resultados.

### 3.4 Orden de una rueda europea estándar

Secuencia de referencia en sentido horario, volviendo al cero al terminar:

```text
0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13,
36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14,
31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
```

### 3.5 Orden de una rueda americana estándar

```text
0, 28, 9, 26, 30, 11, 7, 20, 32, 17, 5, 22, 34,
15, 3, 24, 36, 13, 1, 00, 27, 10, 25, 29, 12, 8,
19, 31, 18, 6, 21, 33, 16, 4, 23, 35, 14, 2
```

Estas secuencias sirven para el perfil estándar descrito. Si un producto utiliza otra rueda, registrar el orden real: no deducirlo de una animación genérica ni insertar ceros arbitrariamente para construir otra variante. [S06]

## 4. Colores y tratamiento del cero

### 4.1 Rojos

```text
1, 3, 5, 7, 9, 12, 14, 16, 18,
19, 21, 23, 25, 27, 30, 32, 34, 36
```

### 4.2 Negros

```text
2, 4, 6, 8, 10, 11, 13, 15, 17,
20, 22, 24, 26, 28, 29, 31, 33, 35
```

Los colores no se obtienen mediante una única regla global «impar rojo, par negro». Hay números pares rojos e impares negros. [S06]

### 4.3 Ceros

Para liquidar apuestas tradicionales, 0, 00 y 000:

- No son rojo ni negro.
- No pertenecen a par ni impar del tapete.
- No pertenecen a 1–18 ni 19–36.
- No pertenecen a ninguna docena ni columna.
- Solo ganan apuestas que los cubran expresamente.

El cero sí es par en matemáticas. La exclusión en ruleta es una condición del contrato de apuesta, no una modificación de la aritmética. [S01][S02][S04]

Las concesiones La Partage, En Prison y half-back cambian la liquidación de determinadas apuestas cuando sale cero, pero no convierten al cero en rojo, par o miembro de una docena.

## 5. Tapete, filas, columnas y docenas

### 5.1 Cuadrícula base

Una representación conceptual, independientemente de cómo se oriente físicamente la mesa:

```text
 1   2   3
 4   5   6
 7   8   9
10  11  12
13  14  15
16  17  18
19  20  21
22  23  24
25  26  27
28  29  30
31  32  33
34  35  36
```

Los ceros ocupan zonas específicas fuera de esta cuadrícula. La geometría concreta determina qué apuestas de frontera pueden colocarse. [S02][S06]

### 5.2 Columnas

- Primera: 1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34.
- Segunda: 2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35.
- Tercera: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36.

### 5.3 Docenas

- Primera: 1–12.
- Segunda: 13–24.
- Tercera: 25–36.

Cada columna y cada docena contiene doce números, pero agrupan resultados distintos. [S02][S06]

## 6. Secuencia de un giro

1. Abrir apuestas.
2. Los jugadores colocan sus fichas o confirman apuestas electrónicas.
3. El crupier inicia el giro según el procedimiento de la mesa.
4. Se anuncia «no va más», «no more bets» o equivalente.
5. Desde el cierre no se añaden, retiran ni modifican apuestas.
6. La bola queda detenida en una casilla y el resultado se valida.
7. El crupier anuncia el resultado y coloca el marcador.
8. Se recogen las apuestas perdedoras y se pagan las ganadoras.
9. Se resuelven las retenciones o concesiones especiales.
10. Se retira el marcador y se abre la siguiente ronda. [S01][S02][S04]

### 6.1 ¿Se apuesta mientras gira la bola?

Depende del reglamento. Algunas mesas lo permiten hasta «no va más»; otras cierran antes del lanzamiento. El PDF de Massachusetts consultado conserva una disposición temporal que exige apostar antes de que la bola esté en movimiento. No se generaliza esa disposición a toda ruleta. [S02][S04][S05]

### 6.2 Una apuesta no es perpetua

Una apuesta ordinaria se resuelve por un giro válido. Si las fichas permanecen y se aceptan para la siguiente ronda, representan una nueva exposición al riesgo. En Prison es distinto: la apuesta retenida conserva un estado especial entre giros y no se transforma en una apuesta nueva con pago ordinario. [S03][S05]

## 7. Pagos y contabilidad

### 7.1 Convención usada

«Paga 35:1» significa ganancia neta de 35 unidades por cada unidad apostada, más devolución de la unidad ganadora. En total se reciben 36 unidades por esa apuesta.

No confundir «35 a 1» con «35 por 1» cuando una interfaz usa multiplicadores que incluyen el principal. Revisar la definición del proveedor. [S03]

### 7.2 Tabla base

| Apuesta | Números cubiertos | Pago neto | Devolución total si gana una unidad |
|---|---:|---:|---:|
| Pleno | 1 | 35:1 | 36 |
| Caballo o split | 2 | 17:1 | 18 |
| Calle o transversal | 3 | 11:1 | 12 |
| Cuadro o esquina | 4 | 8:1 | 9 |
| Primeros cuatro de un cero, si existe | 4 | 8:1 | 9 |
| Primeros cinco de doble cero | 5 | 6:1 | 7 |
| Seisena o doble calle | 6 | 5:1 | 6 |
| Docena | 12 | 2:1 | 3 |
| Columna | 12 | 2:1 | 3 |
| Rojo/negro | 18 | 1:1 | 2 |
| Par/impar | 18 | 1:1 | 2 |
| 1–18 / 19–36 | 18 | 1:1 | 2 |

Tabla para las apuestas tradicionales indicadas. Las variantes comerciales pueden modificar los pagos; Massachusetts publica mínimos para su jurisdicción, no una obligación mundial. [S01][S02][S06]

### 7.3 Fórmulas por apuesta

Con importe b y pago neto r:1:

- Ganadora: neto = r × b; devolución total = (r + 1) × b.
- Perdedora: neto = −b; devolución = 0.
- Anulada con devolución: neto = 0; devolución = b.
- La Partage válida: neto = −b/2; devolución = b/2.

### 7.4 Resultado del conjunto

```text
Beneficio neto del giro = suma de devoluciones del giro − suma de apuestas del giro
```

Si hay apuestas antiguas En Prison, separar su principal retenido y su liquidación de los nuevos importes. No descontar de nuevo como apuesta nueva un depósito ya retenido.

## 8. Apuestas interiores

### 8.1 Pleno — straight up

Una casilla concreta, incluido cero si está disponible. Se coloca dentro de su recuadro. Pago 35:1.

Ejemplo: pleno al 17 solo gana si sale 17. Apostar al 0 no incluye 00. [S02]

### 8.2 Caballo — split

Dos casillas adyacentes válidas en el tapete, con la ficha sobre su frontera. Pago 17:1.

Ejemplos: 1–2 y 1–4. No basta con escoger dos números cualesquiera para que una sola ficha tenga cobertura de caballo. Tampoco se utiliza la vecindad del cilindro para decidir si el split es legal. [S02][S06]

### 8.3 Calle o transversal — street

Una fila de tres números, como 1–2–3 o 16–17–18. Pago 11:1. Un conjunto cualquiera de tres consecutivos, como 2–3–4, no es una calle ordinaria. [S02]

### 8.4 Tríos del cero

Cubren tres números que se encuentran en una unión especial de la zona de ceros.

- Un cero: habitualmente 0–1–2 y 0–2–3.
- Doble cero: grupos habilitados por el layout, como 0–1–2, 0–00–2 y 00–2–3.

Pago habitual de tres números: 11:1. Confirmar la geometría y los grupos del tapete; no trasladarlos automáticamente a triple cero. [S02][S06]

### 8.5 Cuadro — corner

Cuatro casillas que comparten una esquina, como 1–2–4–5. Pago 8:1. Cuatro números elegidos libremente no forman un cuadro por el mero hecho de ser cuatro. [S02]

### 8.6 Primeros cuatro

En un layout de un cero que lo admite, cubre 0–1–2–3 y paga 8:1. Es diferente de los primeros cinco americanos. [S06]

### 8.7 Primeros cinco — top line / basket

Cubre 0–00–1–2–3 en el juego de doble cero. Paga 6:1. Su ventaja de casa es mayor que la de las apuestas tradicionales regulares de esa misma rueda. [S01][S02][S03]

Algunos productos de triple cero conservan un «first five» de esos mismos cinco resultados, pero no por ello incluye 000. Debe consultarse la lista exacta de cobertura y su pago. [S05]

### 8.8 Seisena — six line

Dos filas contiguas completas, como 1–2–3–4–5–6 o 16–17–18–19–20–21. Pago 5:1. No equivale a cualquier selección de seis números. [S02]

## 9. Apuestas exteriores

### 9.1 Suertes sencillas

| Apuesta | Cobertura | Pago neto |
|---|---|---:|
| Rojo | Dieciocho rojos | 1:1 |
| Negro | Dieciocho negros | 1:1 |
| Par | 2, 4, …, 36 | 1:1 |
| Impar | 1, 3, …, 35 | 1:1 |
| Falta / bajos / manque | 1–18 | 1:1 |
| Pasa / altos / passe | 19–36 | 1:1 |

«Sencilla» describe el pago y grupo, no una probabilidad exacta de 50 %. Los ceros reducen la probabilidad de ganar. [S01][S02][S03]

### 9.2 Docenas y columnas

Cubren doce números y pagan 2:1. Ninguna incluye cero. La Partage y En Prison de la versión francesa tradicional no se extienden a ellas por ser apuestas exteriores: se aplican a las suertes sencillas elegibles de pago 1:1. [S02][S03]

## 10. Ruleta europea

Perfil base de este manual:

- 37 casillas: 0 y 1–36.
- Pagos tradicionales.
- Sin La Partage ni En Prison por defecto.
- El cero hace perder íntegramente las suertes sencillas.
- Los números o grupos interiores que incluyen cero ganan si corresponde. [S03]

Con resultados equiprobables, las apuestas tradicionales regulares tienen ventaja de casa de 1/37, aproximadamente 2.7027 %. Esta afirmación no se extiende a cualquier apuesta lateral que un operador añada. [S03]

El nombre «europea» describe un formato, no garantiza la ubicación geográfica del casino ni que tenga reglas francesas.

## 11. Ruleta americana

Perfil base:

- 38 casillas: 0, 00 y 1–36.
- Pagos tradicionales iguales a los del perfil de un cero.
- Pérdida completa de las suertes sencillas con cualquiera de los ceros, salvo concesión anunciada.
- Primeros cinco opcional según la mesa. [S01][S03]

Con los pagos base y sin concesiones:

- Apuestas regulares: ventaja de casa 2/38 = 5.2632 %.
- Primeros cinco a 6:1: ventaja 3/38 = 7.8947 %. [S03]

### 11.1 Half-back de doble cero

Algunas mesas devuelven la mitad de una suerte sencilla cuando sale 0 o 00. El reglamento de Massachusetts permite al operador elegir y anunciar pérdida completa o media pérdida en doble cero.

Con media pérdida para ambos ceros y resultados equiprobables, la ventaja de esas apuestas es 1/38 = 2.6316 %. No cambia la de docenas, columnas ni plenos. [S02][S03]

No asumir que toda mesa americana aplica half-back ni generalizar una práctica regional a todos los operadores.

## 12. Ruleta francesa y La Partage

La ruleta francesa suele asociarse a rueda de un cero y reglas especiales para suertes sencillas. El diseño o las palabras francesas del tapete no bastan para garantizar una concesión: hay que verificarla. [S03]

### 12.1 La Partage

Si una suerte sencilla elegible se enfrenta a un cero:

1. Se pierde la mitad de la apuesta.
2. Se devuelve la otra mitad.
3. La apuesta queda liquidada; no sigue retenida automáticamente.

Ejemplo: 100 a rojo y sale cero. Se devuelven 50; pérdida neta 50. No se devuelve todo ni se paga rojo. [S03]

### 12.2 Alcance

Abarca rojo/negro, par/impar y 1–18/19–36 bajo el perfil anunciado. No cubre automáticamente docenas, columnas, sectores o apuestas interiores.

La ventaja matemática de una suerte sencilla con La Partage en un cero es 1/74 = 1.3514 %, suponiendo casillas equiprobables y el pago ordinario 1:1. No es la ventaja de toda apuesta disponible en la mesa. [S03]

## 13. En Prison

### 13.1 Funcionamiento básico

Cuando sale cero frente a una suerte sencilla elegible, el principal queda retenido o «en prisión» en vez de perderse íntegramente.

En el siguiente resultado que la resuelva:

- Si corresponde a la suerte elegida, se devuelve el principal sin ganancia.
- Si corresponde a la suerte contraria, se pierde el principal.

Recuperar una apuesta presa no equivale a ganar una apuesta normal de pago 1:1. [S03]

### 13.2 Qué pasa con otro cero

No hay una regla universal. La fuente describe tratamientos distintos, incluidos pérdida o niveles adicionales de encarcelamiento. Otras mesas pueden mantener la misma prisión o aplicar una liquidación parcial.

Este manual define, solo como perfil educativo explícito, «cero repetido mantiene la apuesta en el mismo estado». No atribuye esa selección a todos los casinos franceses. [S03]

### 13.3 Perfil educativo completo

Con rueda de un cero:

1. Apuesta nueva a rojo: rojo paga 1:1; negro pierde; cero la retiene.
2. Apuesta retenida: rojo devuelve solo el principal; negro lo pierde; cero la mantiene retenida.
3. No se cambia el grupo apostado mientras está retenida.
4. Si se permite una nueva apuesta a rojo, se lleva en registro separado.
5. No se cobra La Partage y se conserva a la vez el mismo principal íntegro en prisión.

Para ese perfil concreto, al ignorar ceros repetidos hasta resolver, la apuesta presa tiene probabilidad 1/2 de recuperar principal. La ventaja por apuesta inicial es también 1/74. Se trata de un cálculo derivado de ese tratamiento elegido; no debe aplicarse a las variantes con pérdida por segundo cero o escalones de prisión.

### 13.4 Salida de la mesa

El reglamento debe establecer si una apuesta retenida se juega hasta resolver, puede liquidarse parcialmente o admite otra solución. No convertirla automáticamente en dinero disponible al cerrar una sesión.

## 14. Triple cero

### 14.1 Perfil documentado de 39 casillas

La referencia TCSJOHNHUXLEY incluye 0, 00, 000 y 1–36. Mantiene pagos de pleno 35:1, split 17:1, tres números 11:1, cuadro 8:1, seis números 5:1, docenas/columnas 2:1 y suertes sencillas 1:1. También contempla «verde», que cubre los tres ceros y paga 11:1. [S04]

Con esos pagos y sin concesiones especiales, la ventaja de las apuestas regulares indicadas es 3/39 = 7.6923 %.

### 14.2 No universalizar la ventaja de todas las apuestas

Un producto puede añadir primeros cinco a 6:1 o devolver media apuesta en las suertes sencillas cuando sale verde. Metropolitan publica precisamente una combinación de reglas de ese tipo.

Por cálculo a partir de ese documento y suponiendo equiprobabilidad:

- Primeros cinco con cinco resultados y pago 6:1 en 39 casillas: ventaja 4/39 = 10.2564 %.
- Suerte sencilla con media pérdida en los tres ceros: ventaja 3/78 = 3.8462 %.

Por tanto, el 7.69 % no puede utilizarse como cifra única para toda apuesta y toda mesa triple cero. [S05]

### 14.3 Logotipos

Si 000 se representa mediante una marca gráfica, el programa y la tabla deben identificarlo como una casilla distinta. No es un comodín ni representa cualquier número. [S05]

## 15. Vecinos y sectores

Estas apuestas se refieren a la secuencia del cilindro, no a las filas del tapete. Se describen para la rueda europea estándar de 37 casillas. No todos los casinos las ofrecen con los mismos nombres o procedimientos. [S06]

### 15.1 Vecinos de un número

«Número y dos vecinos a cada lado» equivale a cinco plenos iguales.

Ejemplo: cero y sus dos vecinos por lado cubre 3, 26, 0, 32 y 15. Cuesta cinco unidades si se pone una por número. Cada pleno se liquida por separado; no hay un pago único de 35:1 sobre todo el paquete. [S02][S06]

Si se seleccionan varios centros con vecinos, pueden solaparse números y acumularse fichas sobre ellos. No eliminar esos importes duplicados como si fueran errores.

### 15.2 Voisins du zéro

Paquete tradicional de nueve unidades que cubre diecisiete números:

```text
22, 18, 29, 7, 28, 12, 35, 3, 26, 0,
32, 15, 19, 4, 21, 2, 25
```

Distribución:

| Componente | Unidades |
|---|---:|
| Trío 0–2–3 | 2 |
| Split 4–7 | 1 |
| Split 12–15 | 1 |
| Split 18–21 | 1 |
| Split 19–22 | 1 |
| Cuadro 25–26–28–29 | 2 |
| Split 32–35 | 1 |
| Total | 9 |

La distribución de importes no es uniforme por número y el beneficio del paquete puede variar según la casilla ganadora. [S06]

### 15.3 Tiers du cylindre

Seis unidades en seis splits:

```text
5–8, 10–11, 13–16, 23–24, 27–30, 33–36
```

Cubre doce números. «Tercio» es el nombre del sector, no una docena ordinaria ni exactamente un tercio de 37. [S06][S07]

### 15.4 Orphelins

Cinco unidades:

- Una al pleno 1.
- Una al split 6–9.
- Una al split 14–17.
- Una al split 17–20.
- Una al split 31–34.

Cubre ocho números distintos: 1, 6, 9, 14, 17, 20, 31 y 34. El 17 tiene cobertura mediante dos apuestas distintas y ambas ganan si sale ese número. [S06][S07]

### 15.5 Jeu zéro

Paquete tradicional de cuatro unidades:

- Una a 0–3.
- Una a 12–15.
- Una a 32–35.
- Una al pleno 26.

Cubre siete resultados. No es lo mismo que pleno al cero, cero con cuatro vecinos ni el Voisins completo. [S06]

### 15.6 Finales

Apuestas a terminaciones, normalmente descompuestas en plenos:

- Final 4: 4, 14, 24 y 34; cuatro unidades si se coloca una en cada uno.
- Final 7: 7, 17 y 27; tres unidades.

La inclusión del cero en una final 0 y cualquier versión sobre dobles ceros debe comprobarse en el producto. No interpretar final 7 como siete números cubiertos. [S06]

### 15.7 Declaración y aceptación

Anunciar un sector no garantiza que la apuesta esté aceptada. Hay que aportar el importe, recibir confirmación cuando proceda y respetar el cierre. Los nombres, importes unitarios y límites deben ser claros. [S02]

## 16. Apuestas simultáneas

### 16.1 Liquidación independiente

Es legal cubrir resultados solapados si el reglamento y los límites lo permiten. Si se apuesta al 17, negro, impar y segunda docena, el 17 puede hacer ganar esas cuatro apuestas. Cada pago se calcula con su propio importe.

### 16.2 Dos docenas

Diez unidades a primera y diez a segunda:

- Sale 1–24: una apuesta devuelve 30 y la otra pierde; neto conjunto +10.
- Sale 25–36 o cualquier cero: ambas pierden; neto −20.

Acertar con mayor frecuencia no crea una ventaja matemática si los pagos mantienen el margen de la casa. [S03]

### 16.3 Rojo y negro a la vez

Con diez a cada color:

- Sale rojo o negro: una gana diez netas y otra pierde diez; balance 0.
- Sale cero bajo pérdida completa: balance −20.

No es una cobertura que garantice beneficios. Bajo La Partage, la liquidación del cero cambia, pero no aparece una ganancia segura.

### 16.4 Todos los números

Con una unidad a cada pleno en una europea:

- Total apostado: 37.
- Un único pleno devuelve 36.
- Neto de cualquier giro válido: −1.

Se garantiza acertar una apuesta, no ganar dinero. Este resultado es una deducción aritmética de la tabla de pagos.

## 17. Probabilidades y ventaja de la casa

### 17.1 Supuestos

Los cálculos siguientes suponen:

- Casillas equiprobables.
- Giros independientes.
- Pagos tradicionales indicados.
- Sin promociones, comisiones, errores, sesgos ni concesiones salvo que se mencionen.

Una simulación no sustituye la definición del reglamento. Los resultados observados de una sesión pueden diferir mucho de las frecuencias teóricas. [S01][S03]

### 17.2 Probabilidad de acertar

Si hay N resultados posibles y una apuesta cubre k resultados distintos:

\[
P(\text{acierto}) = \frac{k}{N}
\]

| Apuesta | k | Pago neto | Un cero: 37 | Doble cero: 38 | Triple cero: 39 |
|---|---:|---:|---:|---:|---:|
| Pleno | 1 | 35:1 | 2.7027 % | 2.6316 % | 2.5641 % |
| Caballo | 2 | 17:1 | 5.4054 % | 5.2632 % | 5.1282 % |
| Calle | 3 | 11:1 | 8.1081 % | 7.8947 % | 7.6923 % |
| Cuadro | 4 | 8:1 | 10.8108 % | 10.5263 % | 10.2564 % |
| Seisena | 6 | 5:1 | 16.2162 % | 15.7895 % | 15.3846 % |
| Docena o columna | 12 | 2:1 | 32.4324 % | 31.5789 % | 30.7692 % |
| Suerte sencilla | 18 | 1:1 | 48.6486 % | 47.3684 % | 46.1538 % |

Probabilidades calculadas por enumeración de cobertura y número de casillas a partir de las reglas citadas; no son porcentajes de beneficio garantizado. [S02][S03][S04]

### 17.3 Valor esperado

Con importe b, probabilidad p y pago neto r:

\[
E[\text{neto}] = b\bigl(pr-(1-p)\bigr)
\]

La ventaja de casa es el negativo del valor esperado por unidad apostada, bajo esos supuestos.

Ejemplo: pleno europeo de una unidad:

\[
E = \frac{1}{37}(35) + \frac{36}{37}(-1) = -\frac{1}{37}
\]

En apuestas regulares cuyo pago neto satisface r + 1 = 36/k:

\[
E/b = \frac{36}{N}-1
\]

No usar esta fórmula simplificada para primeros cinco a 6:1 ni para contratos especiales de cero, ya que tienen otra estructura. [S03]

### 17.4 Comparación de perfiles

| Perfil y apuesta | Ventaja teórica de casa |
|---|---:|
| Un cero, apuestas regulares sin concesiones | 2.7027 % |
| Doble cero, apuestas regulares sin concesiones | 5.2632 % |
| Doble cero, primeros cinco a 6:1 | 7.8947 % |
| Triple cero, apuestas regulares sin concesiones | 7.6923 % |
| Un cero, suerte sencilla con La Partage | 1.3514 % |
| Doble cero, suerte sencilla con media pérdida en ambos ceros | 2.6316 % |

Los porcentajes se calcularon de forma exacta con las fracciones indicadas y se redondearon a cuatro decimales. En Prison requiere su regla de repetición de ceros: no se le asigna aquí un porcentaje universal. [S02][S03][S04]

### 17.5 Volumen apostado frente a saldo inicial

Una ventaja de 2.7027 % se refiere al importe total apostado, no a una deducción fija sobre el dinero con que se entra.

Si se juegan cien giros de diez unidades cada uno a apuestas regulares europeas, el volumen es mil y la pérdida esperada es aproximadamente 27.03 unidades, no una pérdida segura de esa cantidad. El capital necesario y el riesgo de quedarse sin saldo son cuestiones distintas.

### 17.6 Independencia

Tras diez rojos seguidos, un nuevo rojo sigue teniendo probabilidad 18/37 en el perfil europeo ideal. Ni negro está «obligado a salir» ni rojo se vuelve más probable por la racha. El panel de resultados no cambia la rueda. [S01]

### 17.7 Repeticiones

Que un número haya salido no lo excluye del siguiente giro. La apuesta a repetir el resultado anterior, si un operador la ofrece, es un contrato adicional con tabla propia; no confundirla con un pleno ordinario ni deducir su ventaja sin conocer sus multiplicadores. [S02]

## 18. Sistemas de apuestas y límites

### 18.1 No son variantes del reglamento

Martingala, Fibonacci, D’Alembert y progresiones similares cambian la cantidad apostada, no las casillas ni los pagos. No eliminan por sí mismas la ventaja de casa de una ruleta ideal con expectativa negativa. [S03]

### 18.2 Martingala como ejemplo de riesgo

Al duplicar después de cada derrota, los importes crecen exponencialmente. Con apuesta inicial b:

\[
\text{Apuesta tras m pérdidas} = b\,2^m
\]

\[
\text{Pérdida acumulada tras m apuestas perdidas} = b(2^m-1)
\]

El límite de mesa y el capital disponible impiden continuar indefinidamente. Una secuencia de pequeñas ganancias no constituye prueba de una expectativa favorable. Este apartado explica el riesgo, no recomienda el sistema. [S03]

### 18.3 Límites personales

Definir presupuesto y tiempo antes de jugar, sin aumentar la exposición para perseguir pérdidas. Practicar con fichas sin valor monetario permite aprender las reglas sin comprometer dinero. La ruleta no debe presentarse como una fuente de ingresos garantizada. [S01]

## 19. Formatos electrónicos y variantes comerciales

### 19.1 Mesa física

Rueda y bola físicas con colocación presencial y liquidación del crupier.

### 19.2 Terminal con rueda física

La apuesta se registra electrónicamente, pero el resultado puede proceder de una rueda física compartida. Debe conocerse qué rueda alimenta la ronda y cuándo se cierra la aceptación.

### 19.3 Ruleta digital con generador de resultados

El resultado se genera mediante el sistema del producto. La animación de una bola no demuestra por sí misma qué mecanismo genera el resultado. Deben consultarse las reglas y condiciones técnicas publicadas.

### 19.4 Multiplicadores y bonos

Un producto puede añadir una apuesta separada con multiplicadores o modificar el pago base de determinados plenos. El reglamento de Massachusetts consultado incluye, por ejemplo, una apuesta B2B a repetir el número anterior con multiplicador mostrado durante el giro.

No se concluye que todos los productos con multiplicadores funcionen así. Para cada uno se necesita: costo adicional, resultados elegibles, distribución del multiplicador, pago base, inclusión o no del principal, límites y tratamiento de giros anulados. [S02]

### 19.5 No inferir el margen por la apariencia

Una pantalla de 37 números no garantiza los pagos base 35:1 o La Partage. Si hay pagos reducidos, tasas o bonos, recalcular la expectativa del contrato completo. [S03]

Los tres primeros apartados son una clasificación operativa para documentar el producto, no una afirmación de que todas las plataformas compartan la misma arquitectura o controles.

## 20. Fichas, límites y etiqueta

### 20.1 Fichas de color

En muchas mesas se asigna a cada jugador un color de fichas sin denominación impresa. Su valor queda registrado por la mesa; el color identifica al jugador, no un valor monetario universal. Se cambian por fichas ordinarias al retirarse conforme al procedimiento del casino. [S01][S02]

### 20.2 Límites

Confirmar si el mínimo y máximo se aplican:

- A cada apuesta concreta.
- Al total interior del jugador.
- A cada suerte exterior.
- Al máximo de pago o exposición por número.
- A paquetes de sectores o vecinos.

No asumir que un cartel con una sola cifra resuelve todos los casos. Los límites contractuales deben estar publicados y confirmarse con el crupier si son ambiguos. [S02][S05]

### 20.3 Conducta

- Comprar fichas en una pausa.
- Apostar con tiempo y sin invadir la rueda.
- No modificar fichas después del cierre.
- No tocar apuestas durante la liquidación sin autorización.
- Verificar la posición de las apuestas encargadas al crupier.
- Pedir supervisión ante una discrepancia antes de retirar todo el material relevante. [S01][S02][S06]

No se gana el derecho a decidir el resultado por haber colocado primero una ficha: las apuestas ganadoras de varios jugadores se pagan cada una según su propio contrato.

## 21. Incidencias

### 21.1 Giro inválido — no spin

Bola fuera de la rueda, objeto extraño, dirección incorrecta o bola suspendida pueden tener procedimientos de anulación. Massachusetts especifica condiciones propias, incluido un mínimo de vueltas; no se atribuye ese mismo mínimo a todos los fabricantes. [S02][S04]

Un «no spin» no es un resultado numérico ni una pérdida del jugador por defecto. Debe seguirse el reglamento para conservar apuestas, repetir o devolverlas. Metropolitan conserva su validez para el siguiente giro en el perfil consultado. [S05]

### 21.2 Rueda de doble cero usada como un cero

Massachusetts contempla una adaptación anunciada en la que, si sale 00, se declara no spin y se repite. No es lo mismo que jugar a doble cero y decidir después ignorarlo ni que devolver la apuesta cada vez que no interesa el resultado. [S02]

### 21.3 Error del panel

Un panel histórico puede mostrar un dato erróneo. El resultado oficial depende del procedimiento de validación de la rueda o del registro electrónico autorizado, no de una inferencia a partir de la pantalla. Metropolitan advierte que no garantiza la precisión de su panel. [S05]

### 21.4 Fichas ambiguas

Una ficha entre zonas puede generar una disputa sobre el contrato. La referencia de Massachusetts hace responsable al jugador de la colocación correcta incluso si pidió asistencia. Verificarla antes del cierre; no elegir después la interpretación que habría ganado. [S02]

### 21.5 Fallo de conexión

Un producto online debe definir apuestas aceptadas, confirmaciones, giros completados, anulaciones y reconexión. Una desconexión de la interfaz no debe tratarse sin más como apuesta nunca aceptada. Este manual no fija una política universal: exige documentar la del proveedor.

## 22. Ejemplos resueltos

Ejemplos construidos para aplicar las reglas, no sesiones históricas ni simulaciones estadísticas.

### 22.1 Pleno

Diez al 17 y sale 17. Ganancia 350 y devolución de principal diez: total recibido 360.

### 22.2 Caballo

Cinco a 17–20 y sale 20. Ganancia 85 y principal cinco: devolución total 90.

### 22.3 Combinación ganadora con otra apuesta perdedora

Diez al 17 y veinte a rojo. Sale 17, que es negro. El pleno devuelve 360 y rojo pierde. Se apostaron treinta; beneficio neto 330, no 350.

### 22.4 Ganar una apuesta y perder en conjunto

Una unidad a cada uno de los 37 plenos europeos. Sale cualquier número. Una apuesta gana y devuelve 36; las demás pierden. Neto −1.

### 22.5 Cero contra par

Cien a par y sale cero. En perfil sin concesión se pierden cien. No se invoca que cero sea matemáticamente par para cobrar.

### 22.6 La Partage

Cien a negro, sale cero. Devuelve cincuenta; pérdida neta cincuenta. Diez a segunda docena en la misma ronda pierde sus diez completos: no recibe La Partage.

### 22.7 En Prison

Cien a rojo y sale cero: queda retenida. Siguiente giro rojo: se devuelven cien, sin cien adicionales de ganancia. Si al mismo tiempo había una apuesta nueva a rojo de veinte, esa nueva sí devuelve cuarenta al ganar.

### 22.8 Dos ceros diferentes

Diez al 0 en americana y sale 00. La apuesta pierde: el doble cero no está incluido en el pleno al cero simple.

### 22.9 Primeros cinco

Diez a 0–00–1–2–3 y sale 2. Ganancia sesenta y principal diez: total setenta. No cobra 35:1 por haberse detenido en uno de sus números.

### 22.10 Tiers

Una unidad en cada uno de sus seis splits. Si sale un número cubierto, un split devuelve dieciocho y los otros cinco pierden. Costo total seis; neto +12.

### 22.11 Orphelins y el 17

Paquete de cinco unidades. Sale 17: ganan 14–17 y 17–20, que devuelven dieciocho cada uno. Total treinta y seis, menos cinco apostadas: neto +31.

Si sale 6, solo gana un split: devuelve dieciocho; neto +13. Si sale 1, gana el pleno y devuelve treinta y seis: neto +31. El paquete no tiene un premio neto idéntico para todos los aciertos.

### 22.12 Voisins

Costo de nueve unidades:

- Si sale 0, ganan las dos unidades del trío: devuelven veinticuatro; neto +15.
- Si sale 25, ganan las dos unidades del cuadro: devuelven dieciocho; neto +9.
- Si sale 4, gana el split con una unidad: devuelve dieciocho; neto +9.

### 22.13 Vecinos del cero

Una unidad a cada uno de 3, 26, 0, 32 y 15. Si acierta uno, devolución treinta y seis; costo cinco; neto +31. No aplicar el 35:1 al costo íntegro de cinco.

### 22.14 Ronda anulada

Hay apuestas colocadas y la bola sale de la rueda. No se elige un número ganador por proximidad visual. Se aplica el procedimiento de no spin de la mesa.

## 23. Perfil de partida y configuración

### 23.1 Perfil educativo base

Propuesta coherente, no norma obligatoria de un operador:

- Ruleta europea de 37 casillas.
- Orden de rueda estándar registrado.
- Pagos tradicionales.
- Sin La Partage ni En Prison.
- Primeros cuatro y tríos del cero solo si están definidos en el tapete.
- Apuestas aceptadas únicamente durante la fase abierta.
- Giro inválido se repite conservando la misma apuesta, sin doble cobro.
- Una unidad mínima que permita todos los pagos anunciados.
- Fichas sin valor monetario para práctica.

### 23.2 Configuración YAML de ejemplo

```yaml
nombre: "Ruleta europea educativa"
version_reglas: "1.0"
rueda:
  identificadores: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
                    "10", "11", "12", "13", "14", "15", "16", "17", "18", "19",
                    "20", "21", "22", "23", "24", "25", "26", "27", "28", "29",
                    "30", "31", "32", "33", "34", "35", "36"]
  orden_vecinos: "europeo_estandar_ver_seccion_3"
  modelo_probabilistico: "equiprobable_independiente"
pagos_netos:
  pleno: [35, 1]
  caballo: [17, 1]
  calle: [11, 1]
  trio_cero: [11, 1]
  cuadro: [8, 1]
  primeros_cuatro: [8, 1]
  seisena: [5, 1]
  docena: [2, 1]
  columna: [2, 1]
  suerte_sencilla: [1, 1]
cero:
  la_partage: false
  en_prison: false
  pertenece_a_par: false
  pertenece_a_impar: false
operacion:
  cierre: "antes_del_giro_en_este_perfil"
  apuestas_tras_cierre: "rechazar"
  giro_invalido: "repetir_con_apuestas_conservadas"
  doble_debito_al_repetir: false
  redondeo: "definir_segun_unidad_minima"
sectores:
  habilitados: true
  liquidacion: "descomponer_en_apuestas_elementales"
limites:
  minimo_apuesta: "definir"
  maximo_por_tipo: "definir"
  maximo_por_resultado: "definir_si_procede"
```

Es una propuesta documental y requiere completar geometría de apuestas, límites, redondeos y procedimientos de producción.

### 23.3 Lista de comprobación

- [ ] Casillas y ceros identificados sin ambigüedad.
- [ ] Orden de rueda correcto para vecinos.
- [ ] Lista de rojos y negros validada.
- [ ] Apuestas habilitadas y coberturas exactas registradas.
- [ ] Pagos netos distinguidos de devolución total.
- [ ] Reglas del cero aplicadas solo a apuestas elegibles.
- [ ] Ceros repetidos en En Prison definidos.
- [ ] Sectores descompuestos y costo mostrado.
- [ ] Límites, saldo y redondeos definidos.
- [ ] Momento exacto del cierre publicado.
- [ ] No spin y desconexiones resueltos.
- [ ] Operación idempotente: no cobrar ni pagar dos veces.

## 24. Modelo de liquidación para software

Propuesta técnica derivada de las reglas anteriores, no estándar oficial.

### 24.1 Identificadores

Usar cadenas para «0», «00» y «000». Si se utiliza un enum o código interno, mantener una correspondencia inequívoca. No convertir a entero los tres identificadores y perder su identidad.

### 24.2 Contrato de apuesta

```json
{
  "id": "apuesta-0001",
  "giro_id": "giro-0042",
  "jugador_id": "jugador-01",
  "tipo": "split",
  "cobertura": ["17", "20"],
  "importe": "5.00",
  "pago_neto": {"numerador": 17, "denominador": 1},
  "elegible_concesion_cero": false,
  "estado": "aceptada"
}
```

Guardar por separado importe, cobertura, razón de pago y estado. El ejemplo utiliza decimal en cadena para no depender de coma flotante binaria en dinero.

### 24.3 Estados

Ronda:

```text
abierta → cerrada → resultado_validado → liquidada
                   ↘ giro_invalido → repeticion_segun_reglamento
```

Apuesta:

```text
propuesta → aceptada → ganadora / perdedora / anulada / retenida
retenida → devuelta_sin_ganancia / perdedora / retenida
```

La anulación del movimiento físico no siempre significa devolver definitivamente una apuesta: puede conservarse para la repetición. Modelar ambas cosas por separado.

### 24.4 Apuestas compuestas

Un paquete guarda sus componentes y total. Orphelins no es únicamente un conjunto de ocho números con un multiplicador uniforme; contiene cinco contratos y tiene solapamiento en el 17.

De forma análoga, una apuesta de vecinos son varios plenos, no un pleno de gran importe sobre el centro.

### 24.5 Invariantes

- El resultado pertenece al conjunto de casillas habilitadas.
- Solo se aceptan apuestas con saldo y durante la fase válida.
- Un split/calle/cuadro/seisena corresponde a geometría permitida.
- El importe debitado de un paquete es la suma de componentes.
- Cada apuesta aceptada se liquida una sola vez.
- La devolución incluye principal solo según el estado pertinente.
- Apuestas presas y nuevas permanecen diferenciadas.
- El historial visual no altera probabilidades del perfil ideal.

### 24.6 Verificaciones probabilísticas

Para una rueda ideal, no es necesario simular millones de giros para obtener el valor esperado de una apuesta fija: puede enumerarse cada resultado, calcular su devolución y promediar. La simulación puede complementar pruebas, pero no reemplaza la comprobación exacta del contrato.

No se afirma aquí que la uniformidad de un generador real quede demostrada por una tabla de frecuencias pequeña. La certificación y auditoría de productos con dinero real son asuntos adicionales.

## 25. Casos de prueba

Casos propuestos, no una simulación ejecutada.

| ID | Entrada | Resultado esperado |
|---|---|---|
| RU-01 | Rueda europea | 37 casillas únicas |
| RU-02 | Americana | 38 casillas; distingue 0 y 00 |
| RU-03 | Triple cero | 39 casillas; distingue 000 |
| RU-04 | Resultado 12 | Rojo, par, bajo y primera docena |
| RU-05 | Resultado 11 | Negro, impar y primera docena |
| RU-06 | Resultado 0 | No gana par ni impar |
| RU-07 | Pleno 0, resultado 00 | Pierde |
| RU-08 | Split 1–4 | Válido en cuadrícula estándar |
| RU-09 | Un solo split 1–5 | Inválido en cuadrícula estándar |
| RU-10 | Calle 1–2–3 | Válida |
| RU-11 | Una sola calle 2–3–4 | Inválida |
| RU-12 | Cuadro 1–2–4–5 | Válido |
| RU-13 | Pleno ganador de 10 a 35:1 | Devuelve 360; neto +350 |
| RU-14 | 100 a rojo, cero sin concesión | Devuelve 0; neto −100 |
| RU-15 | Mismo caso con La Partage | Devuelve 50; neto −50 |
| RU-16 | 100 a docena, cero y La Partage habilitada | Pierde 100; no elegible |
| RU-17 | En Prison rojo y sale rojo | Devuelve solo principal |
| RU-18 | Nuevo rojo simultáneo al preso | Registro y pago separados |
| RU-19 | Cero repetido en prisión educativa | Sigue retenida |
| RU-20 | Orphelins por una unidad, sale 17 | Devuelve 36; neto +31 |
| RU-21 | Orphelins por una unidad, sale 6 | Devuelve 18; neto +13 |
| RU-22 | Voisins por unidad, sale 0 | Devuelve 24; neto +15 |
| RU-23 | Tiers por unidad, acierto | Devuelve 18; neto +12 |
| RU-24 | Una unidad a cada pleno europeo | Neto −1 en cualquier resultado |
| RU-25 | Apuesta después del cierre | Rechazada |
| RU-26 | Reintento de liquidación de mismo ID | No vuelve a pagar |
| RU-27 | Giro inválido con conservación | No cobra la apuesta dos veces |
| RU-28 | Primera docena y segunda cubiertas | No cubren tercera ni ceros |
| RU-29 | Final 7 | Tres plenos: 7, 17, 27 |
| RU-30 | Dos vecinos por lado de 0 europeo | 3, 26, 0, 32, 15 |

## 26. Glosario

| Término | Significado |
|---|---|
| Apuesta interior | Contrato colocado sobre números y uniones del tapete |
| Apuesta exterior | Contrato a grupos como color, paridad, docenas o columnas |
| Caballo | Dos números adyacentes habilitados; split |
| Calle | Fila de tres; street |
| Casilla | Compartimento del resultado |
| Columna | Grupo de doce con paso de tres |
| Crupier | Persona que opera la mesa |
| Cuadro | Cuatro números que comparten esquina |
| Docena | 1–12, 13–24 o 25–36 |
| Dolly | Marcador de resultado |
| En Prison | Retención de una apuesta sencilla bajo reglas específicas |
| Falta / manque | 1–18 |
| Final | Paquete por terminación de número |
| First five | 0–00–1–2–3 en el perfil habitual |
| Half-back | Devolución de media apuesta elegible por cero según perfil |
| La Partage | Media pérdida en suertes sencillas elegibles al salir cero |
| Layout | Tapete o distribución de apuestas |
| Neto | Ganancia o pérdida después de descontar apuestas |
| No spin | Giro inválido |
| Orphelins | Paquete de ocho resultados con cinco unidades tradicionales |
| Pasa / passe | 19–36 |
| Pleno | Apuesta a una casilla |
| Racetrack | Representación de la rueda para vecinos y sectores |
| Retorno total | Principal devuelto más ganancia, cuando corresponde |
| Seisena | Dos filas contiguas, seis números |
| Split | Caballo |
| Suerte sencilla | Apuesta tradicional elegible de pago 1:1 |
| Tiers | Sector de doce números cubierto con seis splits |
| Top line | Primeros cinco en el contexto de doble cero |
| Trio | Grupo especial de tres números en zona de cero |
| Ventaja de casa | Pérdida esperada por unidad apostada bajo los supuestos |
| Voisins | Sector tradicional alrededor del cero, diecisiete números |
| Volumen | Suma de importes apostados, no saldo inicial |

## 27. Límites y discrepancias documentales

### 27.1 Geografía no equivale a reglamento

«Americana», «europea» y «francesa» son denominaciones de formatos. Verificar ceros y concesiones de la mesa, en vez de inferirlas de su ubicación. [S03]

### 27.2 En Prison no tiene una única repetición de ceros

Se definió explícitamente un perfil educativo de retención sin escalones. Los porcentajes de otras variantes no se han mezclado con él. No se afirma que cualquier En Prison sea exactamente equivalente a La Partage. [S03]

### 27.3 Triple cero no tiene un margen único para todos sus contratos

El documento de Metropolitan anuncia una cifra general de 7.69 %, pero su propio texto incluye media pérdida de suertes sencillas en los tres ceros y primeros cinco a 6:1. Esos contratos producen porcentajes diferentes al calcularlos individualmente. El manual los muestra como deducción matemática y no borra esa diferencia. [S05]

### 27.4 Sectores: errores en guías divulgativas

El resultado consultado de BetMGM enumera para Voisins varios splits incompatibles con la lista de diecisiete números del propio sector. Para construir ese paquete no se utilizó esa enumeración: se contrastaron las listas de cobertura, el orden de rueda y los componentes tradicionales de la fuente secundaria. La composición de sectores debe confirmarse en la mesa real. [S06][S07]

### 27.5 Disposiciones temporales y procedimientos locales

El PDF de Massachusetts conserva una restricción temporal sobre apuestas antes del lanzamiento y especifica cuatro revoluciones para un giro válido. TCSJOHNHUXLEY describe otra secuencia para su producto. No se ha fabricado una regla universal combinando ambos documentos. [S02][S04]

### 27.6 Fuente secundaria y alcance

Wikipedia se utiliza para secuencias y paquetes tradicionales, no como autoridad legal. Algunas de sus secciones están marcadas con advertencias editoriales. Las listas del manual se comprobaron internamente por cobertura y costo, pero eso no sustituye la validación del reglamento de un casino concreto.

### 27.7 Sin predicción ni garantía

Las tablas son probabilidades del modelo ideal, no pronósticos de la próxima bola. El archivo no certifica ruedas, generadores, plataformas ni condiciones regulatorias. Las páginas pueden cambiar después de la fecha de consulta.

## 28. Trazabilidad documental

### Fuentes principales

- [S01] [MGM Resorts — GameSense: Guide to Roulette](https://www.mgmresorts.com/en/gamesense/guide-to-roulette.html). Objetivo, fichas, apuestas, pagos e independencia de giros.
- [S02] [Massachusetts Gaming Commission — Roulette Rules, documento de 24 de septiembre de 2026](https://massgaming.com/wp-content/uploads/RULES-Roulette-9-24-26.pdf). Definiciones, pagos, opciones de cero, procedimientos e incidencias.
- [S03] [Wizard of Odds — Roulette Rules, Payout Chart and House Edge](https://wizardofodds.com/games/roulette/basics/). Cálculos, variantes de cero, La Partage, En Prison y pagos reducidos.

### Variantes y contraste

- [S04] [TCSJOHNHUXLEY — Huxley Triple-Zero Roulette: Rules of Play, alojado por Nevada Gaming Control Board](https://www.gaming.nv.gov/siteassets/content/divisions/enforcement/rules-of-play/Huxley_Triple_Zero_Roulette.pdf). Composición y tabla del producto.
- [S05] [Metropolitan Casinos — Triple Zero American Roulette, versión 1 de septiembre de 2023](https://www.metropolitancasinos.com/assets/images/Metropolitan%20Casinos/2024/10/Files/triple-zero-rog-english.pdf). Perfil con media pérdida en ceros, límites y no spin.
- [S06] [Wikipedia — Roulette](https://en.wikipedia.org/wiki/Roulette). Fuente secundaria sobre colores, secuencias, geometría y paquetes de sectores; utilizada con las limitaciones señaladas.
- [S07] [BetMGM — What Are Call Bets in Roulette?](https://casino.betmgm.com/en/blog/what-is-a-call-bet-in-roulette/). Contraste de nombres de sectores y componentes, con errores señalados en el manual.
- [S08] [Massachusetts Gaming Commission — Table Games Rules](https://massgaming.com/regulations/table-games-rules/). Catálogo de reglas publicadas por el regulador.
- [S09] [GameSense — How to play roulette](https://www.gamesense.com/games/table-games/how-to-play-roulette.html). Guía adicional sobre formato de rueda, apuestas y pagos.

Las explicaciones técnicas, ejemplos, perfiles educativos y casos de prueba son elaboración original basada en esas reglas. Los porcentajes identificados como cálculos se obtuvieron por probabilidad exacta, no por una sesión de juego.

## Conclusión

Una partida de ruleta queda definida por sus resultados posibles, coberturas, pagos, tratamiento del cero y procedimientos de aceptación y liquidación. La diferencia entre un cero y dos no es meramente gráfica; tampoco son equivalentes una apuesta nueva, una devuelta por La Partage y otra retenida En Prison.

Comprender el contrato completo permite leer correctamente el tapete, calcular el saldo de un giro y documentar una implementación sin confundir aciertos con beneficios. Ninguna combinación ordinaria de apuestas ni progresión de importes elimina por sí misma la ventaja matemática de la banca del perfil elegido.
