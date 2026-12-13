// Tapete con las fichas de la mesa. Horizontal en el proyector y vertical en el celular.

import { buscarApuesta } from '../reglas/apuestas.js';
import { ceros, colorDe, fila, columna } from '../reglas/rueda.js';
import { esc, corto } from '../comun/html.js';

// Medidas del tapete horizontal en casillas: ancho 14 y alto 5
const ANCHO = 14;

const ALTO = 5;

// Fichas de la zona de ceros: no caen en el centro de sus números
const POSICIONES_CERO = {
  europea: {
    'pleno-0': [0.75, 2.6],
    'caballo-0-1': [1, 2.5],
    'caballo-0-2': [1, 1.5],
    'caballo-0-3': [1, 0.5],
    'trio-0-1-2': [1, 2],
    'trio-0-2-3': [1, 1],
    'cuatro-0-1-2-3': [1, 3],
  },
  americana: {
    'pleno-0': [0.72, 2.7],
    'pleno-00': [0.72, 1.2],
    'caballo-0-00': [0.5, 1.5],
    'caballo-0-1': [1, 2.5],
    'caballo-0-2': [1, 1.75],
    'caballo-00-2': [1, 1.25],
    'caballo-00-3': [1, 0.5],
    'trio-0-1-2': [1, 2.1],
    'trio-0-00-2': [1, 1.5],
    'trio-00-2-3': [1, 0.9],
    'cinco-0-00-1-2-3': [1, 3],
  },
};

const SENCILLAS = ['falta', 'par', 'rojo', 'negro', 'impar', 'pasa'];

// Textos de las casillas exteriores
const ETIQUETAS = {
  falta: '1 a 18',
  par: 'Par',
  rojo: 'Rojo',
  negro: 'Negro',
  impar: 'Impar',
  pasa: '19 a 36',
};

function centro(numero) {
  return [fila(numero) + 0.5, 3 - columna(numero) + 0.5];
}

// Posición de una apuesta en casillas del tapete horizontal
function posicion(variante, clave) {
  const fija = POSICIONES_CERO[variante][clave];

  if (fija) {
    return fija;
  }

  if (clave.startsWith('columna-')) {
    return [13.5, 3 - Number(clave.at(-1)) + 0.5];
  }

  if (clave.startsWith('docena-')) {
    return [4 * Number(clave.at(-1)) - 1, 3.5];
  }

  if (SENCILLAS.includes(clave)) {
    return [2 * SENCILLAS.indexOf(clave) + 2, 4.5];
  }

  const apuesta = buscarApuesta(variante, clave);

  // El pleno va en la esquina de la casilla para no tapar el número
  if (apuesta.tipo === 'pleno') {
    const [x, y] = centro(apuesta.cobertura[0]);

    return [x + 0.34, y + 0.3];
  }

  const puntos = apuesta.cobertura.map(centro);
  const x = puntos.reduce((suma, [px]) => suma + px, 0) / puntos.length;
  const y = puntos.reduce((suma, [, py]) => suma + py, 0) / puntos.length;

  // Calles y seisenas van en el borde del tapete
  if (apuesta.tipo === 'calle' || apuesta.tipo === 'seisena') {
    return [x, 3];
  }

  return [x, y];
}

// Agrupa por posición y separa un poco las fichas de distintos jugadores
function fichasHtml(variante, lista, vertical) {
  const porClave = new Map();

  for (const ficha of lista) {
    porClave.set(ficha.clave, [...(porClave.get(ficha.clave) ?? []), ficha]);
  }

  const html = [];

  for (const [clave, grupo] of porClave) {
    if (!buscarApuesta(variante, clave)) {
      continue;
    }

    const [x, y] = posicion(variante, clave);

    grupo.forEach((ficha, i) => {
      const corrimiento = (i - (grupo.length - 1) / 2) * 0.16;
      const izquierda = vertical ? (3 - y) / 3 : (x + corrimiento) / ANCHO;
      const arriba = vertical ? (x + corrimiento) / 13 : y / ALTO;
      const estilo = `left: ${(izquierda * 100).toFixed(2)}%; top: ${(arriba * 100).toFixed(2)}%; --color-ficha: var(--jugador-${ficha.color})`;

      html.push(`<span class="ficha-mesa ${ficha.estado ?? ''}" style="${estilo}">${corto(ficha.importe)}</span>`);
    });
  }

  return html.join('');
}

function celdaNumero(numero, ctx, vertical) {
  const color = colorDe(numero);
  const clases = ['celda', `celda-${color}`];

  if (ctx.resultado === numero) {
    clases.push('celda-ganadora');
  }

  if (ctx.seleccion === numero) {
    clases.push('celda-elegida');
  }

  const columnaGrid = vertical ? `${columna(numero) * 2 - 1} / span 2` : `${fila(numero) + 1}`;
  const filaGrid = vertical ? `${fila(numero) + 1}` : `${(3 - columna(numero)) * 2 + 1} / span 2`;
  const estilo = `grid-column: ${columnaGrid}; grid-row: ${filaGrid}`;

  if (ctx.interactivo) {
    return `<button class="${clases.join(' ')}" style="${estilo}" data-accion="casilla" data-valor="${numero}" aria-label="${numero} ${color}">${numero}</button>`;
  }

  return `<span class="${clases.join(' ')}" style="${estilo}">${numero}</span>`;
}

function celdasCero(variante, ctx, vertical) {
  const lista = ceros(variante);

  return lista
    .map((cero) => {
      const doble = lista.length === 2;
      const clases = ['celda', 'celda-verde'];

      if (ctx.resultado === cero) {
        clases.push('celda-ganadora');
      }

      if (ctx.seleccion === cero) {
        clases.push('celda-elegida');
      }

      // En la americana el 0 va junto al 1 y el 00 junto al 3
      const mitad = doble ? (cero === '0' ? 'abajo' : 'arriba') : 'todo';
      const rangos = vertical
        ? { todo: ['1 / span 6', '1'], abajo: ['1 / span 3', '1'], arriba: ['4 / span 3', '1'] }
        : { todo: ['1', '1 / span 6'], abajo: ['1', '4 / span 3'], arriba: ['1', '1 / span 3'] };
      const [columnaGrid, filaGrid] = rangos[mitad];
      const estilo = `grid-column: ${columnaGrid}; grid-row: ${filaGrid}`;

      if (ctx.interactivo) {
        return `<button class="${clases.join(' ')}" style="${estilo}" data-accion="casilla" data-valor="${cero}" aria-label="${cero} verde">${cero}</button>`;
      }

      return `<span class="${clases.join(' ')}" style="${estilo}">${cero}</span>`;
    })
    .join('');
}

function exteriores() {
  const columnas = [1, 2, 3].map((i) => `<span class="celda celda-exterior" style="grid-column: 14; grid-row: ${(3 - i) * 2 + 1} / span 2">2 a 1</span>`);
  const docenas = [1, 2, 3].map((i) => `<span class="celda celda-exterior" style="grid-column: ${4 * i - 2} / span 4; grid-row: 7 / span 2">${i}.ª docena</span>`);

  const sencillas = SENCILLAS.map((clave, i) => {
    const muestra = clave === 'rojo' || clave === 'negro' ? `<span class="rombo rombo-${clave}" aria-hidden="true"></span>` : '';

    return `<span class="celda celda-exterior" style="grid-column: ${2 * i + 2} / span 2; grid-row: 9 / span 2" aria-label="${ETIQUETAS[clave]}">${muestra || ETIQUETAS[clave]}</span>`;
  });

  return [...columnas, ...docenas, ...sencillas].join('');
}

// ctx: variante, fichas, resultado, seleccion, interactivo, vertical
export function tapete(ctx) {
  const numeros = Array.from({ length: 36 }, (_, i) => celdaNumero(String(i + 1), ctx, ctx.vertical)).join('');
  const clase = ctx.vertical ? 'tapete vertical' : 'tapete horizontal';
  const fuera = ctx.vertical ? '' : exteriores();

  return `
    <div class="${clase}" data-variante="${esc(ctx.variante)}">
      <div class="tapete-celdas">
        ${celdasCero(ctx.variante, ctx, ctx.vertical)}
        ${numeros}
        ${fuera}
      </div>
      <div class="tapete-fichas" aria-hidden="true">${fichasHtml(ctx.variante, ctx.fichas ?? [], ctx.vertical)}</div>
    </div>
  `;
}
