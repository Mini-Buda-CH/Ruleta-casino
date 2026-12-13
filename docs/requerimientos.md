# Requerimientos

## Roles

| Rol | Dispositivo | Qué hace |
|-----|-------------|----------|
| Monitor | Laptop del anfitrión | Crea la sala y configura la mesa. En la partida es un panel privado: ronda, tiempo, resultado, apuestas y saldo de cada jugador, pausa y fin. Es el anfitrión: aplica todas las reglas y saca el número. |
| Proyector | Ventana que abre el monitor, en la TV o proyector | La mesa para el público: QR, clave y jugadores al inicio; después la rueda en 3D y el tapete con las fichas de cada jugador en su color, sin botones. Lee la partida que guarda el monitor en el mismo navegador. |
| Jugador | Celular | Apuesta con fichas y ve su resultado. |

No hay rol de crupier: la rueda gira sola.

## Mesa

1. De 1 a 12 jugadores. Se entra con el QR o con la clave de 5 letras. Ya empezada la partida no entra nadie nuevo.
2. Perfil base: ruleta europea de un cero, 37 casillas.
3. El anfitrión puede cambiar en el lobby: rueda europea o americana (0 y 00), La Partage en suertes sencillas (solo europea) y 5, 10, 20 rondas o libre.

## Apuestas

1. Interiores: pleno, caballo, calle, cuadro y seisena. Con los ceros también tríos, primeros cuatro (europea) y primeros cinco (americana, paga 6 a 1).
2. Exteriores: rojo, negro, par, impar, 1 a 18, 19 a 36, docenas y columnas.
3. En el celular se elige el tipo y se toca una casilla. Si la casilla admite varias apuestas de ese tipo, se elige una en una lista. Cada objetivo táctil mide 48 px o más.
4. Atajos: deshacer la última ficha, borrar todo, repetir las apuestas del giro anterior y doblar las puestas.
5. Con todos los jugadores en Listo, la rueda gira antes de que acabe el tiempo.

## Fichas

1. Cada jugador empieza con 1,000 fichas.
2. Fichas de 10, 50, 100 y 500. Todo va en múltiplos de 10 para que La Partage dé números enteros.
3. Quien queda con menos de 10 fichas queda eliminado y mira la partida.

## Ronda

1. Apuestas: 25 segundos. Quien no apuesta no juega esa ronda.
2. Giro: 8 segundos. La bola cae a los 7. Una apuesta que llega después del cierre se rechaza.
3. Pago: 8 segundos con el número, las apuestas ganadoras y el neto de cada quien. Sigue la siguiente ronda.
4. Si nadie apuesta, la rueda no gira y la ronda no cuenta.
5. Cada apuesta se liquida por separado: gana y cobra su pago más lo apostado, o pierde. Con La Partage, las sencillas recuperan la mitad cuando sale el 0.
6. El anfitrión puede pausar en cualquier momento.

## Fin

1. Al llegar al número de rondas, o si el anfitrión pulsa Terminar, se muestra el podio por saldo.
2. Terminar a media ronda deja acabar la ronda en curso.
3. Otra partida reinicia los saldos con los mismos jugadores.

## Azar

Solo el monitor saca el número, con `crypto.getRandomValues` y muestreo por rechazo para que cada casilla tenga la misma probabilidad. Los celulares no muestran el número hasta que la bola se detiene en el proyector.

## Extras

- Rueda en 3D con three.js, solo en el proyector. Sin WebGL se muestra el número sin rueda. Respeta el movimiento reducido.
- Sonidos cortos generados en el navegador, con botón de silencio.
- Vibración en el celular al cerrar apuestas y al ganar.
- La pantalla se mantiene encendida en el monitor, el proyector y los celulares mientras están en la sala, si el navegador lo permite.
- Si alguien recarga la página, vuelve a su lugar. Si el monitor recarga, la mesa se reanuda con la misma clave.

## Fuera de alcance

- En Prison y triple cero.
- Apuestas de sectores, vecinos y finales.
- Estadísticas de números calientes y fríos.
- Cuentas de usuario o salas persistentes en servidor.

Las reglas completas están en [reglas.md](reglas.md). De ese manual aplican los apartados 1 a 12, 16, 17, 22 a 25; los demás quedan como referencia.
