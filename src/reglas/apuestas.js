// Catálogo de apuestas válidas por rueda: cobertura exacta y pago neto (manual 7, 8 y 9)

import { casillas, colorDe, fila, columna } from './rueda.js';

const PAGOS = {
  pleno: 35,
  caballo: 17,
  calle: 11,
  trio: 11,
  cuadro: 8,
  cuatro: 8,
  cinco: 6,
  seisena: 5,
  docena: 2,
  columna: 2,
  rojo: 1,
  negro: 1,
  par: 1,
  impar: 1,
  falta: 1,
  pasa: 1,
};

// Suertes sencillas: las únicas que reciben La Partage
export const SENCILLAS = ['rojo', 'negro', 'par', 'impar', 'falta', 'pasa'];

// Tipos que ofrece cada modo del celular
export const MODOS = {
  pleno: ['pleno'],
  caballo: ['caballo'],
  calle: ['calle', 'trio'],
  cuadro: ['cuadro', 'cuatro', 'cinco'],
  seisena: ['seisena'],
};

// Uniones de la zona de ceros según el tapete (manual 8.4, 8.6 y 8.7)
const ZONA_CERO = {
  europea: [
    ['caballo', ['0', '1']],
    ['caballo', ['0', '2']],
    ['caballo', ['0', '3']],
    ['trio', ['0', '1', '2']],
    ['trio', ['0', '2', '3']],
    ['cuatro', ['0', '1', '2', '3']],
  ],
  americana: [
    ['caballo', ['0', '00']],
    ['caballo', ['0', '1']],
    ['caballo', ['0', '2']],
    ['caballo', ['00', '2']],
    ['caballo', ['00', '3']],
    ['trio', ['0', '1', '2']],
    ['trio', ['0', '00', '2']],
    ['trio', ['00', '2', '3']],
    ['cinco', ['0', '00', '1', '2', '3']],
  ],
};

const NUMEROS = Array.from({ length: 36 }, (_, i) => String(i + 1));

function deFila(numero) {
  return NUMEROS.filter((otro) => fila(otro) === numero);
}

function crear(tipo, cobertura, clave = `${tipo}-${cobertura.join('-')}`) {
  return {
    clave,
    tipo,
    cobertura,
    pago: PAGOS[tipo],
  };
}

function interiores(variante) {
  const lista = casillas(variante).map((casilla) => crear('pleno', [casilla]));

  for (let numero = 1; numero <= 36; numero++) {
    const lado = columna(String(numero)) < 3;

    if (lado) {
      lista.push(crear('caballo', [numero, numero + 1].map(String)));
    }

    if (numero <= 33) {
      lista.push(crear('caballo', [numero, numero + 3].map(String)));
    }

    if (lado && numero <= 32) {
      lista.push(crear('cuadro', [numero, numero + 1, numero + 3, numero + 4].map(String)));
    }
  }

  for (let numero = 1; numero <= 12; numero++) {
    lista.push(crear('calle', deFila(numero)));

    if (numero < 12) {
      lista.push(crear('seisena', [...deFila(numero), ...deFila(numero + 1)]));
    }
  }

  for (const [tipo, cobertura] of ZONA_CERO[variante]) {
    lista.push(crear(tipo, cobertura));
  }

  return lista;
}

function exteriores() {
  const lista = [
    crear('rojo', NUMEROS.filter((n) => colorDe(n) === 'rojo'), 'rojo'),
    crear('negro', NUMEROS.filter((n) => colorDe(n) === 'negro'), 'negro'),
    crear('par', NUMEROS.filter((n) => Number(n) % 2 === 0), 'par'),
    crear('impar', NUMEROS.filter((n) => Number(n) % 2 === 1), 'impar'),
    crear('falta', NUMEROS.filter((n) => Number(n) <= 18), 'falta'),
    crear('pasa', NUMEROS.filter((n) => Number(n) >= 19), 'pasa'),
  ];

  for (let i = 1; i <= 3; i++) {
    lista.push(crear('docena', NUMEROS.filter((n) => Math.ceil(Number(n) / 12) === i), `docena-${i}`));
    lista.push(crear('columna', NUMEROS.filter((n) => columna(n) === i), `columna-${i}`));
  }

  return lista;
}

const CATALOGOS = {};

export function catalogo(variante) {
  CATALOGOS[variante] ??= new Map([...interiores(variante), ...exteriores()].map((apuesta) => [apuesta.clave, apuesta]));

  return CATALOGOS[variante];
}

// Devuelve la apuesta si existe en esta rueda; si no, null
export function buscarApuesta(variante, clave) {
  return catalogo(variante).get(clave) ?? null;
}

// Apuestas de un modo que incluyen la casilla tocada
export function opcionesEn(variante, modo, casilla) {
  const tipos = MODOS[modo] ?? [];

  return [...catalogo(variante).values()].filter((apuesta) => tipos.includes(apuesta.tipo) && apuesta.cobertura.includes(casilla));
}

export function esSencilla(tipo) {
  return SENCILLAS.includes(tipo);
}

// Nombres que ve el jugador
const NOMBRES = {
  pleno: 'Pleno',
  caballo: 'Caballo',
  calle: 'Calle',
  trio: 'Trío',
  cuadro: 'Cuadro',
  cuatro: 'Primeros cuatro',
  cinco: 'Primeros cinco',
  seisena: 'Seisena',
  docena: 'docena',
  columna: 'columna',
  rojo: 'Rojo',
  negro: 'Negro',
  par: 'Par',
  impar: 'Impar',
  falta: '1 a 18',
  pasa: '19 a 36',
};

const ORDINALES = ['', '1.ª', '2.ª', '3.ª'];

function enLista(cobertura) {
  if (cobertura.length === 1) {
    return cobertura[0];
  }

  return `${cobertura.slice(0, -1).join(', ')} y ${cobertura.at(-1)}`;
}

export function nombreApuesta(apuesta) {
  if (apuesta.tipo === 'docena' || apuesta.tipo === 'columna') {
    return `${ORDINALES[Number(apuesta.clave.at(-1))]} ${NOMBRES[apuesta.tipo]}`;
  }

  if (esSencilla(apuesta.tipo)) {
    return NOMBRES[apuesta.tipo];
  }

  if (apuesta.tipo === 'seisena') {
    return `${NOMBRES.seisena} ${apuesta.cobertura[0]} a ${apuesta.cobertura.at(-1)}`;
  }

  return `${NOMBRES[apuesta.tipo]} ${enLista(apuesta.cobertura)}`;
}
