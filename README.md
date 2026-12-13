# Ruleta

Ruleta multijugador por salas. La rueda gira en la pantalla grande y cada celular es un lugar en la mesa con sus fichas. Funciona entre navegadores con P2P (WebRTC por PeerJS), sin servidor propio.

## Cómo se juega

1. En la laptop: **Crear sala**. Aparece un QR y una clave de 5 letras. Elige la rueda (europea o americana), La Partage y el número de rondas.
2. **Proyector** abre otra ventana para la TV o proyector. Tócala una vez para pantalla completa y sonido. La ventana del monitor queda como panel del anfitrión.
3. Cada persona escanea el QR (o escribe la clave), pone su nombre y elige color. De 1 a 12 jugadores.
4. Cada ronda: 25 segundos para apostar con fichas de 10, 50, 100 y 500. Elige el tipo de apuesta, toca una casilla o una apuesta exterior y pulsa Listo.
5. La rueda gira en el proyector y la bola cae. Las apuestas ganadoras cobran solas. Quien se queda sin fichas queda eliminado.
6. Al terminar las rondas, podio por saldo.

Detalle completo en [docs/requerimientos.md](docs/requerimientos.md) y reglas en [docs/reglas.md](docs/reglas.md).

## Tecnologías

- HTML, CSS y JavaScript con módulos nativos. Sin compilación.
- [PeerJS](https://peerjs.com/) para la conexión P2P, [qrcode](https://www.npmjs.com/package/qrcode) para el QR y [three.js](https://threejs.org/) para la rueda, cargados desde jsDelivr con el import map de `index.html`. Los celulares no descargan three.js.
- Sonidos con Web Audio, sin archivos.

## Estructura

```
index.html                 página única
manifest.webmanifest       instalación como app
sw.js                      caché sin conexión
assets/logo/               logos e íconos
src/
  main.js                  une red, reglas y vistas
  reglas/config.js         perfil de la mesa, tiempos y opciones
  reglas/rueda.js          casillas, orden de la rueda y colores
  reglas/apuestas.js       catálogo de apuestas y pagos
  reglas/pagos.js          liquidación y La Partage
  reglas/azar.js           número al azar sin sesgo
  reglas/ronda.js          la partida completa (funciones puras)
  red/red.js               conexión P2P
  comun/                   HTML, sonido y efectos compartidos
  monitor/rueda3d.js       rueda 3D del proyector
  monitor/tapete.js        tapete del proyector y del celular
  inicio/ monitor/ jugador/   una vista por carpeta
  estilos/                 tokens, base, componentes y mesa
docs/                      requerimientos y reglas
```

Para cambiar tiempos, saldo inicial o fichas, edita `src/reglas/config.js`.

## Licencia

MIT. Ver [LICENSE](LICENSE).
