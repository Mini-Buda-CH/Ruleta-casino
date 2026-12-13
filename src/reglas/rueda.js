// Casillas, orden de la rueda y colores. Las casillas son texto: "0" y "00" nunca son el número 0.

const NUMEROS = Array.from({ length: 36 }, (_, i) => String(i + 1));

// Orden en sentido horario, manual 3.4 y 3.5
const ORDEN = {
  europea: [
    '0', '32', '15', '19', '4', '21', '2', '25', '17', '34', '6', '27', '13',
    '36', '11', '30', '8', '23', '10', '5', '24', '16', '33', '1', '20', '14',
    '31', '9', '22', '18', '29', '7', '28', '12', '35', '3', '26',
  ],
  americana: [
    '0', '28', '9', '26', '30', '11', '7', '20', '32', '17', '5', '22', '34',
    '15', '3', '24', '36', '13', '1', '00', '27', '10', '25', '29', '12', '8',
    '19', '31', '18', '6', '21', '33', '16', '4', '23', '35', '14', '2',
  ],
};

const CEROS = {
  europea: ['0'],
  americana: ['0', '00'],
};

const ROJOS = new Set([
  '1', '3', '5', '7', '9', '12', '14', '16', '18',
  '19', '21', '23', '25', '27', '30', '32', '34', '36',
]);

export function casillas(variante) {
  return [...CEROS[variante], ...NUMEROS];
}

export function ceros(variante) {
  return CEROS[variante];
}

export function ordenRueda(variante) {
  return ORDEN[variante];
}

export function esCero(casilla) {
  return casilla === '0' || casilla === '00';
}

export function colorDe(casilla) {
  if (esCero(casilla)) {
    return 'verde';
  }

  return ROJOS.has(casilla) ? 'rojo' : 'negro';
}

// Posición en el tapete: fila 1 a 12 y columna 1 a 3
export function fila(casilla) {
  return Math.ceil(Number(casilla) / 3);
}

export function columna(casilla) {
  return ((Number(casilla) - 1) % 3) + 1;
}
