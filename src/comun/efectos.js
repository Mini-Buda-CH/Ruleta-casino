// Sonidos y vibración según lo que cambió en la mesa

import { sonar, vibrar } from './sonido.js';

export function efectos(anterior, actual, rol, id) {
  // El monitor comparte bocinas con el proyector: solo suena uno
  if (!anterior || !actual || rol === 'monitor' || anterior.fase === actual.fase) {
    return;
  }

  if (actual.fase === 'giro') {
    if (rol === 'proyector') {
      sonar('bola');
      return;
    }

    sonar('cierre');
    vibrar([80]);
    return;
  }

  if (actual.fase !== 'pago') {
    return;
  }

  if (rol === 'proyector') {
    sonar('ficha');
    return;
  }

  const neto = actual.jugadores.find((jugador) => jugador.id === id)?.netoRonda ?? 0;

  if (neto > 0) {
    sonar('gana');
    vibrar();
  } else if (neto < 0) {
    sonar('pierde');
  }
}
