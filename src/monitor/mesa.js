// Piezas que comparten el panel del anfitrión y el proyector

import { buscarApuesta, nombreApuesta } from '../reglas/apuestas.js';
import { colorDe, esCero } from '../reglas/rueda.js';
import { totalApostado } from '../reglas/ronda.js';
import { esc, fichas, conSigno, colorJugador, casilla, bolaQuieta, FASES } from '../comun/html.js';

// Nombres de los colores de la rueda
const COLORES_RUEDA = {
  rojo: 'Rojo',
  negro: 'Negro',
  verde: 'Verde',
};

// Lectura del número: color, paridad, mitad y docena
export function lectura(valor) {
  if (esCero(valor)) {
    return 'Cero: pierden las apuestas exteriores';
  }

  const numero = Number(valor);
  const partes = [
    COLORES_RUEDA[colorDe(valor)],
    numero % 2 === 0 ? 'Par' : 'Impar',
    numero <= 18 ? '1 a 18' : '19 a 36',
    `${Math.ceil(numero / 12)}.ª docena`,
  ];

  return partes.join(' · ');
}

export function aviso(estado, ahora) {
  if (estado.fase === 'giro' && !bolaQuieta(estado, ahora)) {
    return FASES.giro;
  }

  if (estado.fase === 'giro' || estado.fase === 'pago') {
    return `Sale el ${estado.giro.resultado}`;
  }

  return FASES[estado.fase] ?? '';
}

export function resultadoGrande(estado, ahora) {
  if (!bolaQuieta(estado, ahora)) {
    return '';
  }

  const valor = estado.giro.resultado;

  return `
    <div class="resultado-grande">
      ${casilla(valor, 'casilla-enorme')}
      <p class="resultado-lectura">${lectura(valor)}</p>
    </div>
  `;
}

// Fichas de todos para el tapete; en el pago marcan si ganaron
export function fichasDeMesa(estado) {
  const lista = [];

  for (const jugador of estado.jugadores) {
    for (const [clave, importe] of Object.entries(jugador.apuestas)) {
      let marca = '';

      if (estado.fase === 'pago') {
        marca = jugador.ganadoras.includes(clave) ? 'gana' : 'pierde';
      }

      lista.push({ clave, importe, color: jugador.color, estado: marca });
    }
  }

  return lista;
}

function estadoJugador(estado, jugador) {
  if (jugador.eliminado) {
    return 'Sin fichas';
  }

  if (!jugador.conectado) {
    return 'Sin señal';
  }

  const total = totalApostado(jugador.apuestas);

  if (estado.fase === 'apuestas') {
    if (jugador.listo) {
      return total > 0 ? 'Listo' : 'Pasa esta ronda';
    }

    return total > 0 ? 'Apostando' : 'Sin apuesta';
  }

  if (estado.fase === 'pago' && total > 0) {
    return conSigno(jugador.netoRonda);
  }

  return total > 0 ? 'En juego' : 'No apostó';
}

function claseEstado(estado, jugador) {
  if (estado.fase !== 'pago' || totalApostado(jugador.apuestas) === 0) {
    return '';
  }

  return jugador.netoRonda > 0 ? 'buena' : jugador.netoRonda < 0 ? 'mala' : '';
}

// Tarjeta de un jugador en el panel del anfitrión
export function tarjetaJugador(estado, jugador) {
  const total = totalApostado(jugador.apuestas);
  const apagado = jugador.eliminado || !jugador.conectado ? 'apagado' : '';

  const filas = Object.entries(jugador.apuestas).map(([clave, importe]) => {
    const apuesta = buscarApuesta(estado.config.variante, clave);
    const gana = estado.fase === 'pago' && jugador.ganadoras.includes(clave) ? 'gana' : '';

    return `<li class="${gana}"><span>${esc(apuesta ? nombreApuesta(apuesta) : clave)}</span><span class="cifra">${fichas(importe)}</span></li>`;
  });

  return `
    <li class="asiento ${apagado}" ${colorJugador(jugador.color)}>
      <header class="asiento-cabeza">
        <span class="ficha-color"></span>
        <span class="nombre" title="${esc(jugador.nombre)}">${esc(jugador.nombre)}</span>
        <span class="saldo">${fichas(jugador.saldo)}</span>
      </header>
      <ul class="lista-apuestas">${filas.join('')}</ul>
      <p class="asiento-estado ${claseEstado(estado, jugador)}"><span>${estadoJugador(estado, jugador)}</span><span class="cifra">${total > 0 ? `En mesa ${fichas(total)}` : ''}</span></p>
    </li>
  `;
}

// Leyenda compacta del proyector: color, nombre, saldo y resultado del giro
export function leyenda(estado) {
  const filas = estado.jugadores.map((jugador) => {
    const apagado = jugador.eliminado || !jugador.conectado ? 'apagado' : '';
    const neto = estado.fase === 'pago' && totalApostado(jugador.apuestas) > 0 ? `<span class="neto ${claseEstado(estado, jugador)}">${conSigno(jugador.netoRonda)}</span>` : '';

    return `
      <li class="${apagado}" ${colorJugador(jugador.color)}>
        <span class="ficha-color"></span>
        <span class="nombre" title="${esc(jugador.nombre)}">${esc(jugador.nombre)}</span>
        <span class="saldo">${fichas(jugador.saldo)}</span>
        ${neto}
      </li>
    `;
  });

  return `<ul class="leyenda">${filas.join('')}</ul>`;
}
