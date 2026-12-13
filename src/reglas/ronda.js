// Reglas de la partida. Funciones puras: el monitor es el único que las aplica.

import { casillas } from './rueda.js';
import { buscarApuesta } from './apuestas.js';
import { liquidarTodo } from './pagos.js';
import { casillaAlAzar } from './azar.js';
import { CONFIG, OPCIONES, SALDO_INICIAL, FICHAS, MULTIPLO, MIN_JUGADORES, MAX_JUGADORES, MAX_HISTORIAL, MAX_DESHACER, TIEMPOS } from './config.js';

const COLORES = ['verde', 'cielo', 'naranja', 'rojo', 'rosa', 'lila', 'amarillo', 'blanco'];

const ACCIONES_APUESTA = ['ficha', 'deshacer', 'doblar', 'repetir', 'borrar'];

// Textos de error que ve el jugador
export const ERRORES = {
  llena: `La mesa está llena: máximo ${MAX_JUGADORES} jugadores`,
  empezada: 'La partida ya empezó. Espera la siguiente',
  pocos: `Se necesita al menos ${MIN_JUGADORES} jugador`,
  fase: 'No va más: espera la siguiente ronda',
  apuesta: 'Esa apuesta no existe en esta mesa',
  ficha: 'Ficha no válida',
  saldo: 'No te alcanza el saldo',
  vacia: 'No hay apuestas que cambiar',
  anterior: 'No hay apuestas anteriores',
  deshacer: 'No hay nada que deshacer',
  eliminado: 'Te quedaste sin fichas',
  config: 'Opción no válida',
  desconocido: 'Acción desconocida',
};

export function crearPartida(codigo) {
  return {
    codigo,
    fase: 'lobby',
    config: { ...CONFIG },
    jugadores: [],
    ronda: 0,
    giro: null,
    historial: [],
    siguienteEn: null,
    pausado: false,
    restante: null,
  };
}

export function buscarJugador(estado, id) {
  return estado.jugadores.find((jugador) => jugador.id === id);
}

export function totalApostado(apuestas) {
  return Object.values(apuestas).reduce((suma, importe) => suma + importe, 0);
}

function limpiarTexto(texto, maximo) {
  return String(texto ?? '').trim().slice(0, maximo);
}

function colorLibre(estado, pedido, id) {
  const ocupados = estado.jugadores
    .filter((jugador) => jugador.id !== id)
    .map((jugador) => jugador.color);

  if (COLORES.includes(pedido) && !ocupados.includes(pedido)) {
    return pedido;
  }

  return COLORES.find((color) => !ocupados.includes(color)) ?? (COLORES.includes(pedido) ? pedido : 'blanco');
}

function nuevoJugador(id, nombre, color) {
  return {
    id,
    nombre,
    color,
    conectado: true,
    saldo: SALDO_INICIAL,
    eliminado: false,
    apuestas: {},
    ultimas: {},
    pila: [],
    listo: false,
    netoRonda: 0,
    ganadoras: [],
  };
}

// Tiempo

function programar(estado, ahora, segundos) {
  if (estado.pausado) {
    estado.siguienteEn = null;
    estado.restante = segundos * 1000;
    return;
  }

  estado.siguienteEn = ahora + segundos * 1000;
}

function pausar(estado, pausado, ahora) {
  if (pausado === estado.pausado || estado.fase === 'lobby' || estado.fase === 'fin') {
    return;
  }

  estado.pausado = pausado;

  if (pausado) {
    estado.restante = estado.siguienteEn ? Math.max(0, estado.siguienteEn - ahora) : null;
    estado.siguienteEn = null;
    return;
  }

  estado.siguienteEn = estado.restante === null ? null : ahora + estado.restante;
  estado.restante = null;
}

function activos(estado) {
  return estado.jugadores.filter((jugador) => !jugador.eliminado);
}

// Fases

function abrirApuestas(estado, ahora) {
  estado.fase = 'apuestas';

  for (const jugador of estado.jugadores) {
    jugador.apuestas = {};
    jugador.pila = [];
    jugador.listo = false;
    jugador.netoRonda = 0;
    jugador.ganadoras = [];
  }

  programar(estado, ahora, TIEMPOS.apuestas);
}

function todosListos(estado) {
  const presentes = activos(estado).filter((jugador) => jugador.conectado);

  return presentes.length > 0 && presentes.every((jugador) => jugador.listo);
}

// No va más: se cobran las apuestas y sale la bola
function girar(estado, ahora, azar) {
  const jugadores = activos(estado).filter((jugador) => totalApostado(jugador.apuestas) > 0);

  // Nadie apostó: se abre otra vez sin contar ronda
  if (jugadores.length === 0) {
    abrirApuestas(estado, ahora);
    return;
  }

  estado.ronda++;

  for (const jugador of jugadores) {
    jugador.saldo -= totalApostado(jugador.apuestas);
    jugador.ultimas = { ...jugador.apuestas };
  }

  for (const jugador of estado.jugadores) {
    jugador.pila = [];
    jugador.listo = false;
  }

  estado.fase = 'giro';
  estado.giro = { resultado: azar(casillas(estado.config.variante)), inicio: ahora, ronda: estado.ronda };
  programar(estado, ahora, TIEMPOS.giro);
}

// Se liquida una sola vez: la fase cambia a pago en la misma acción
function pagar(estado, ahora) {
  const { variante, partage } = estado.config;
  const { resultado } = estado.giro;

  for (const jugador of estado.jugadores) {
    const cuenta = liquidarTodo(variante, partage, jugador.apuestas, resultado);

    jugador.saldo += cuenta.devolucion;
    jugador.netoRonda = cuenta.neto;
    jugador.ganadoras = cuenta.ganadoras;
  }

  estado.historial = [resultado, ...estado.historial].slice(0, MAX_HISTORIAL);
  estado.fase = 'pago';
  programar(estado, ahora, TIEMPOS.pago);
}

function cerrarRonda(estado, ahora) {
  for (const jugador of estado.jugadores) {
    if (jugador.saldo < MULTIPLO) {
      jugador.eliminado = true;
    }
  }

  const limite = estado.config.rondas > 0 && estado.ronda >= estado.config.rondas;

  if (limite || activos(estado).length === 0) {
    terminar(estado);
    return;
  }

  abrirApuestas(estado, ahora);
}

function terminar(estado) {
  estado.fase = 'fin';
  estado.siguienteEn = null;
  estado.pausado = false;
  estado.restante = null;
}

// Con la bola en juego se termina al cerrar la ronda en curso
function terminarAlCerrar(estado) {
  if (estado.fase === 'lobby' || estado.fase === 'apuestas') {
    terminar(estado);
    return;
  }

  estado.config.rondas = estado.ronda;
}

// Ranking por saldo; el empate respeta el orden de llegada
export function ranking(estado) {
  return [...estado.jugadores].sort((a, b) => b.saldo - a.saldo);
}

// Apuestas del jugador

function cambiar(jugador, nuevas) {
  jugador.pila = [...jugador.pila, jugador.apuestas].slice(-MAX_DESHACER);
  jugador.apuestas = nuevas;
  jugador.listo = false;
}

function apostar(estado, accion) {
  const jugador = buscarJugador(estado, accion.id);

  if (estado.fase !== 'apuestas' || !jugador) {
    return ERRORES.fase;
  }

  if (jugador.eliminado) {
    return ERRORES.eliminado;
  }

  const total = totalApostado(jugador.apuestas);

  if (accion.tipo === 'ficha') {
    const monto = Number(accion.monto);

    if (!buscarApuesta(estado.config.variante, accion.clave)) {
      return ERRORES.apuesta;
    }

    if (!FICHAS.includes(monto)) {
      return ERRORES.ficha;
    }

    if (total + monto > jugador.saldo) {
      return ERRORES.saldo;
    }

    const puesto = jugador.apuestas[accion.clave] ?? 0;

    cambiar(jugador, { ...jugador.apuestas, [accion.clave]: puesto + monto });
    return null;
  }

  if (accion.tipo === 'doblar') {
    if (total === 0) {
      return ERRORES.vacia;
    }

    if (total * 2 > jugador.saldo) {
      return ERRORES.saldo;
    }

    const dobles = Object.entries(jugador.apuestas).map(([clave, importe]) => [clave, importe * 2]);

    cambiar(jugador, Object.fromEntries(dobles));
    return null;
  }

  if (accion.tipo === 'repetir') {
    const anteriores = { ...jugador.ultimas };

    if (totalApostado(anteriores) === 0) {
      return ERRORES.anterior;
    }

    if (totalApostado(anteriores) > jugador.saldo) {
      return ERRORES.saldo;
    }

    cambiar(jugador, anteriores);
    return null;
  }

  if (accion.tipo === 'borrar') {
    if (total === 0) {
      return ERRORES.vacia;
    }

    cambiar(jugador, {});
    return null;
  }

  if (jugador.pila.length === 0) {
    return ERRORES.deshacer;
  }

  jugador.apuestas = jugador.pila.at(-1);
  jugador.pila = jugador.pila.slice(0, -1);
  jugador.listo = false;

  return null;
}

function marcarListo(estado, accion, ahora, azar) {
  const jugador = buscarJugador(estado, accion.id);

  if (estado.fase !== 'apuestas' || !jugador) {
    return ERRORES.fase;
  }

  if (jugador.eliminado) {
    return ERRORES.eliminado;
  }

  jugador.listo = Boolean(accion.listo);

  if (todosListos(estado)) {
    girar(estado, ahora, azar);
  }

  return null;
}

// Acciones de sala

function unir(estado, accion) {
  const existente = buscarJugador(estado, accion.id);
  const nombre = limpiarTexto(accion.nombre, 20) || 'Jugador';

  if (existente) {
    existente.conectado = true;
    existente.nombre = nombre;
    return null;
  }

  if (estado.fase !== 'lobby') {
    return ERRORES.empezada;
  }

  if (estado.jugadores.length >= MAX_JUGADORES) {
    return ERRORES.llena;
  }

  estado.jugadores.push(nuevoJugador(accion.id, nombre, colorLibre(estado, accion.color, accion.id)));

  return null;
}

function salir(estado, accion, ahora, azar) {
  const jugador = buscarJugador(estado, accion.id);

  if (!jugador) {
    return null;
  }

  if (estado.fase === 'lobby') {
    estado.jugadores = estado.jugadores.filter((otro) => otro.id !== accion.id);
    return null;
  }

  jugador.conectado = false;

  // Si los demás ya están listos, la mesa sigue
  if (estado.fase === 'apuestas' && todosListos(estado)) {
    girar(estado, ahora, azar);
  }

  return null;
}

function configurar(estado, accion) {
  if (estado.fase !== 'lobby') {
    return ERRORES.config;
  }

  for (const clave of Object.keys(OPCIONES)) {
    if (accion[clave] === undefined) {
      continue;
    }

    if (!OPCIONES[clave].includes(accion[clave])) {
      return ERRORES.config;
    }

    estado.config[clave] = accion[clave];
  }

  // La Partage solo existe en la rueda de un cero
  if (estado.config.variante !== 'europea') {
    estado.config.partage = false;
  }

  return null;
}

function iniciar(estado, ahora) {
  if (estado.fase !== 'lobby') {
    return ERRORES.fase;
  }

  if (estado.jugadores.length < MIN_JUGADORES) {
    return ERRORES.pocos;
  }

  for (const jugador of estado.jugadores) {
    Object.assign(jugador, nuevoJugador(jugador.id, jugador.nombre, jugador.color), { conectado: jugador.conectado });
  }

  estado.ronda = 0;
  estado.pausado = false;
  estado.giro = null;
  estado.historial = [];
  abrirApuestas(estado, ahora);

  return null;
}

// Se acabó el tiempo de la fase
function tiempo(estado, ahora, azar) {
  if (estado.pausado || !estado.siguienteEn || ahora < estado.siguienteEn) {
    return null;
  }

  if (estado.fase === 'apuestas') {
    girar(estado, ahora, azar);
  } else if (estado.fase === 'giro') {
    pagar(estado, ahora);
  } else if (estado.fase === 'pago') {
    cerrarRonda(estado, ahora);
  }

  return null;
}

function otraPartida(estado) {
  if (estado.fase !== 'fin') {
    return ERRORES.fase;
  }

  const nueva = crearPartida(estado.codigo);

  nueva.config = estado.config;

  nueva.jugadores = estado.jugadores
    .filter((jugador) => jugador.conectado)
    .map((jugador) => nuevoJugador(jugador.id, jugador.nombre, jugador.color));

  Object.assign(estado, nueva);

  return null;
}

function color(estado, accion) {
  const jugador = buscarJugador(estado, accion.id);

  if (jugador) {
    jugador.color = colorLibre(estado, accion.color, accion.id);
  }

  return null;
}

// Aplica una acción sobre una copia y devuelve el nuevo estado o un error
export function aplicar(estado, accion, ahora = Date.now(), azar = casillaAlAzar) {
  const copia = structuredClone(estado);
  let error = null;

  if (accion.tipo === 'unir') {
    error = unir(copia, accion);
  } else if (accion.tipo === 'salir') {
    error = salir(copia, accion, ahora, azar);
  } else if (accion.tipo === 'color') {
    error = color(copia, accion);
  } else if (accion.tipo === 'configurar') {
    error = configurar(copia, accion);
  } else if (accion.tipo === 'iniciar') {
    error = iniciar(copia, ahora);
  } else if (ACCIONES_APUESTA.includes(accion.tipo)) {
    error = apostar(copia, accion);
  } else if (accion.tipo === 'listo') {
    error = marcarListo(copia, accion, ahora, azar);
  } else if (accion.tipo === 'tiempo') {
    error = tiempo(copia, ahora, azar);
  } else if (accion.tipo === 'pausa') {
    pausar(copia, Boolean(accion.pausado), ahora);
  } else if (accion.tipo === 'terminar') {
    terminarAlCerrar(copia);
  } else if (accion.tipo === 'otraPartida') {
    error = otraPartida(copia);
  } else {
    error = ERRORES.desconocido;
  }

  return error ? { estado, error } : { estado: copia, error: null };
}

// Lo que viaja a las pantallas: sin la pila de deshacer
export function publico(estado) {
  return {
    ...estado,
    jugadores: estado.jugadores.map(({ pila, ...jugador }) => ({ ...jugador, deshacer: pila.length > 0 })),
  };
}
