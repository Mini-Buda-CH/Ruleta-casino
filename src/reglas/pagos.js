// Liquidación de cada apuesta (manual 7.3 y 12)

import { buscarApuesta, esSencilla } from './apuestas.js';
import { esCero } from './rueda.js';

// Devolución total de una apuesta: incluye el principal cuando gana
export function liquidar(variante, partage, clave, importe, resultado) {
  const apuesta = buscarApuesta(variante, clave);

  if (!apuesta) {
    return { devolucion: importe, neto: 0, gana: false };
  }

  if (apuesta.cobertura.includes(resultado)) {
    return { devolucion: (apuesta.pago + 1) * importe, neto: apuesta.pago * importe, gana: true };
  }

  // La Partage: solo rueda de un cero y suertes sencillas
  if (partage && variante === 'europea' && esCero(resultado) && esSencilla(apuesta.tipo)) {
    return { devolucion: importe / 2, neto: -importe / 2, gana: false };
  }

  return { devolucion: 0, neto: -importe, gana: false };
}

// Suma todas las apuestas de un jugador en el giro
export function liquidarTodo(variante, partage, apuestas, resultado) {
  let devolucion = 0;
  let neto = 0;
  const ganadoras = [];

  for (const [clave, importe] of Object.entries(apuestas)) {
    const una = liquidar(variante, partage, clave, importe, resultado);

    devolucion += una.devolucion;
    neto += una.neto;

    if (una.gana) {
      ganadoras.push(clave);
    }
  }

  return { devolucion, neto, ganadoras };
}
