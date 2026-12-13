// Ayudas para armar HTML de las vistas

import { colorDe } from '../reglas/rueda.js';
import { TIEMPOS, DURACION_BOLA } from '../reglas/config.js';

// Colores de jugador: el valor real vive en tokens.css
export const COLORES = ['verde', 'cielo', 'naranja', 'rojo', 'rosa', 'lila', 'amarillo', 'blanco'];

// Textos de cada fase
export const FASES = {
  apuestas: 'Hagan sus apuestas',
  giro: 'No va más',
  pago: 'Resultados',
};

// Textos de cada variante
const VARIANTES = {
  europea: 'Ruleta europea',
  americana: 'Ruleta americana',
};

export function esc(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function fichas(cantidad) {
  return Number(cantidad ?? 0).toLocaleString('es-MX');
}

export function conSigno(cantidad) {
  return cantidad > 0 ? `+${fichas(cantidad)}` : fichas(cantidad);
}

// Importe corto para fichas pequeñas, como 1.5k
export function corto(cantidad) {
  if (cantidad < 1000) {
    return String(cantidad);
  }

  return `${Number((cantidad / 1000).toFixed(1))}k`;
}

export function colorJugador(color) {
  const nombre = COLORES.includes(color) ? color : 'blanco';

  return `style="--color-ficha: var(--jugador-${nombre})"`;
}

export function logo(clase = '') {
  return `<img class="logo ${clase}" src="assets/logo/logo-blanco.png" alt="Mini Buda" />`;
}

// Iconos en trazo, sin emojis
const TRAZOS = {
  pausa: '<path d="M8 5v14M16 5v14"/>',
  seguir: '<path d="M7 5l12 7-12 7z"/>',
  salir: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  proyector: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  sonido: '<path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  silencio: '<path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>',
  fin: '<path d="M4 4h16v16H4z"/>',
  deshacer: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  repetir: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  doblar: '<path d="M12 5v14M5 12h14"/>',
  borrar: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  listo: '<path d="M20 6L9 17l-5-5"/>',
  cerrar: '<path d="M18 6L6 18M6 6l12 12"/>',
};

export function icono(nombre) {
  return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[nombre]}</svg>`;
}

// Número con su color de la rueda
export function casilla(valor, clase = '') {
  const color = colorDe(valor);

  return `<span class="casilla casilla-${color} ${clase}" aria-label="${valor} ${color}">${esc(valor)}</span>`;
}

export function historial(lista, cuantos = lista.length) {
  if (lista.length === 0) {
    return '';
  }

  return `<ol class="historial" aria-label="Últimos números">${lista.slice(0, cuantos).map((valor) => `<li>${casilla(valor)}</li>`).join('')}</ol>`;
}

export function reglasTexto(config) {
  const partage = config.partage ? ' · La Partage en suertes sencillas' : '';
  const ceros = config.variante === 'europea' ? 'Un cero' : 'Cero y doble cero';

  return `${VARIANTES[config.variante]} · ${ceros} · Pleno paga 35 a 1${partage}`;
}

export function rondaTexto(estado) {
  // Mientras se apuesta ya se cuenta la ronda que viene
  const ronda = estado.fase === 'apuestas' ? estado.ronda + 1 : estado.ronda;

  return estado.config.rondas > 0 ? `Ronda ${ronda} de ${estado.config.rondas}` : `Ronda ${ronda}`;
}

function duracionFase(fase) {
  return (TIEMPOS[fase] ?? 0) * 1000;
}

// Barra que se consume hasta el siguiente cambio de fase
export function barraTiempo(estado, ahora) {
  if (!estado.siguienteEn) {
    return '';
  }

  const total = duracionFase(estado.fase);
  const pasado = Math.max(0, total - (estado.siguienteEn - ahora));

  return `<div class="tiempo" aria-hidden="true"><span style="animation-duration: ${total}ms; animation-delay: -${pasado}ms"></span></div>`;
}

export function podio(lista) {
  const filas = lista.map((jugador, i) => `
    <li ${colorJugador(jugador.color)}>
      <span class="lugar">${i + 1}</span>
      <span class="ficha-color"></span>
      <span class="nombre" title="${esc(jugador.nombre)}">${esc(jugador.nombre)}</span>
      <span class="saldo">${fichas(jugador.saldo)}</span>
    </li>
  `);

  return `<ol class="ranking podio">${filas.join('')}</ol>`;
}

// Solo repinta si el HTML cambió, para no cortar animaciones
const ultimo = new WeakMap();

export function pintar(elemento, html) {
  if (!elemento || ultimo.get(elemento) === html) {
    return;
  }

  ultimo.set(elemento, html);
  elemento.innerHTML = html;
}

export function esqueleto(raiz, nombre, html) {
  if (raiz.dataset.vista === nombre) {
    return;
  }

  raiz.dataset.vista = nombre;
  raiz.innerHTML = html;
}

export function region(raiz, clave) {
  return raiz.querySelector(`[data-region="${clave}"]`);
}

// La bola ya se detuvo: antes de eso nadie ve el número
export function bolaQuieta(estado, ahora) {
  if (!estado.giro) {
    return false;
  }

  return estado.fase !== 'giro' || ahora >= estado.giro.inicio + DURACION_BOLA * 1000;
}
