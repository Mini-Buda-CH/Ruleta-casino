// Punto de entrada: une la red, las reglas y las vistas

import QRCode from 'qrcode';

import { aplicar, crearPartida, publico } from './reglas/ronda.js';
import { opcionesEn } from './reglas/apuestas.js';
import { DURACION_BOLA } from './reglas/config.js';
import { abrirSala, unirse, nuevoCodigo, codigoValido } from './red/red.js';
import { COLORES } from './comun/html.js';
import { despertarAudio, alternarSilencio, sonar } from './comun/sonido.js';
import { efectos } from './comun/efectos.js';
import { mantenerEncendida, soltarPantalla } from './comun/pantalla.js';
import { montarInicio } from './inicio/inicio.js';
import { montarMonitor } from './monitor/monitor.js';
import { montarJugador } from './jugador/jugador.js';

const DOCE_HORAS = 12 * 3600 * 1000;

const ACCIONES_JUGADOR = ['ficha', 'deshacer', 'doblar', 'repetir', 'borrar', 'listo', 'color'];

// Textos que ve el usuario
const TEXTOS = {
  claveMala: 'La clave tiene 5 letras, como aparece en la pantalla',
  sinSala: 'No encuentro esa sala. Revisa la clave',
  conectando: 'Conectando con la mesa',
  salirMonitor: 'Si sales se cierra la mesa para todos. ¿Salir?',
  terminar: 'La partida termina al cerrar esta ronda. ¿Terminar?',
  sinOpcion: 'Ese número no tiene esa apuesta. Prueba otro modo',
};

const raiz = document.getElementById('app');

const avisos = document.getElementById('avisos');

// Almacenamiento: si el navegador lo bloquea, el juego sigue sin guardar
function leer(clave, almacen = localStorage) {
  try {
    return JSON.parse(almacen.getItem(clave));
  } catch {
    return null;
  }
}

function guardar(clave, valor, almacen = localStorage) {
  try {
    almacen.setItem(clave, JSON.stringify(valor));
  } catch {
    // Sin almacenamiento disponible
  }
}

function borrar(clave, almacen = localStorage) {
  try {
    almacen.removeItem(clave);
  } catch {
    // Sin almacenamiento disponible
  }
}

const yo = leer('ruleta.yo') ?? {
  id: crypto.randomUUID(),
  nombre: '',
  color: COLORES[Math.floor(Math.random() * COLORES.length)],
};

const app = {
  pantalla: 'portada',
  rol: 'jugador',
  codigo: '',
  estado: null,
  visible: null,
  red: null,
  conexiones: new Map(),
  qr: '',
  desfase: 0,
  temporizador: null,
  proyectando: false,
  ficha: 10,
  modo: 'pleno',
  eleccion: null,
  revelar: null,
};

function ahora() {
  return Date.now() + app.desfase;
}

function avisar(texto) {
  avisos.textContent = texto;
  clearTimeout(avisar.espera);

  avisar.espera = setTimeout(() => {
    avisos.textContent = '';
  }, 3200);
}

function urlUnirse(codigo) {
  return `${location.origin}${location.pathname}?sala=${codigo}`;
}

function token(nombre) {
  return getComputedStyle(document.documentElement).getPropertyValue(nombre).trim();
}

// Cambia lo que se ve y dispara sonidos o vibración
function mostrar(visible) {
  const anterior = app.visible;

  app.visible = visible;

  if (visible?.fase !== 'apuestas') {
    app.eleccion = null;
  }

  efectos(anterior, visible, app.rol, yo.id);
  programarRevelar();
  pintarTodo();
}

// Repinta cuando la bola se detiene para mostrar el número
function programarRevelar() {
  clearTimeout(app.revelar);

  const giro = app.visible?.giro;

  if (app.visible?.fase !== 'giro' || !giro) {
    return;
  }

  const espera = giro.inicio + DURACION_BOLA * 1000 - ahora();

  if (espera > 0) {
    app.revelar = setTimeout(pintarTodo, espera + 30);
  }
}

// Monitor: es el anfitrión y el único que aplica las reglas

function programarTiempo() {
  clearTimeout(app.temporizador);

  if (!app.estado.siguienteEn) {
    return;
  }

  const espera = Math.max(0, app.estado.siguienteEn - Date.now());

  app.temporizador = setTimeout(() => despachar({ tipo: 'tiempo' }), espera + 50);
}

function despachar(accion) {
  const { estado, error } = aplicar(app.estado, accion, Date.now());

  if (error) {
    return error;
  }

  const visible = publico(estado);

  app.estado = estado;

  // Copia completa para reanudar; la pública es la que lee el proyector
  guardar('ruleta.monitor', { codigo: app.codigo, estado, guardadoEn: Date.now() });
  guardar('ruleta.mesa', visible);

  app.red?.difundir({ t: 'estado', estado: visible, ahora: Date.now() });
  programarTiempo();
  mostrar(visible);

  return null;
}

function alMensajeMonitor(clave, mensaje) {
  if (!mensaje || typeof mensaje !== 'object') {
    return;
  }

  if (mensaje.t === 'hola') {
    const id = String(mensaje.id ?? '').slice(0, 64);

    if (!id) {
      return;
    }

    app.conexiones.set(clave, { id });

    const error = despachar({ tipo: 'unir', id, nombre: mensaje.nombre, color: mensaje.color });

    if (error) {
      app.red.enviar(clave, { t: 'error', texto: error, fatal: true });
      return;
    }

    app.red.enviar(clave, { t: 'estado', estado: app.visible, ahora: Date.now() });
    return;
  }

  const conexion = app.conexiones.get(clave);
  const accion = mensaje.accion;

  if (mensaje.t !== 'accion' || !conexion || !accion || !ACCIONES_JUGADOR.includes(accion.tipo)) {
    return;
  }

  // El id siempre sale de la conexión, nunca del mensaje
  const error = despachar({
    tipo: accion.tipo,
    clave: String(accion.clave ?? '').slice(0, 40),
    monto: Number(accion.monto),
    listo: Boolean(accion.listo),
    color: accion.color,
    id: conexion.id,
  });

  if (error) {
    app.red.enviar(clave, { t: 'error', texto: error });
  }
}

function alCerrarMonitor(clave) {
  const conexion = app.conexiones.get(clave);

  app.conexiones.delete(clave);

  const sigue = [...app.conexiones.values()].some((otra) => otra.id === conexion?.id);

  if (conexion && !sigue) {
    despachar({ tipo: 'salir', id: conexion.id });
  }
}

function generarQr(codigo) {
  const colores = {
    dark: token('--color-fondo'),
    light: token('--color-texto'),
  };

  QRCode.toString(urlUnirse(codigo), { type: 'svg', margin: 1, color: colores }).then((svg) => {
    app.qr = svg;
    pintarTodo();
  });
}

// Proyector: otra ventana del mismo navegador que solo lee la mesa pública
function abrirProyector(codigo) {
  app.rol = 'proyector';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.proyectando = true;
  app.visible = leer('ruleta.mesa');

  generarQr(codigo);

  window.addEventListener('storage', (evento) => {
    if (evento.key === 'ruleta.mesa') {
      mostrar(leer('ruleta.mesa'));
    }
  });

  const velo = document.createElement('button');

  velo.className = 'velo';
  velo.textContent = 'Toca para pantalla completa';

  velo.addEventListener('click', () => {
    despertarAudio();
    document.documentElement.requestFullscreen?.().catch(() => {});
    velo.remove();
  });

  document.body.append(velo);
  mantenerEncendida();
  pintarTodo();
}

function crearSala(codigo, estadoGuardado) {
  app.rol = 'monitor';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.estado = estadoGuardado ?? crearPartida(codigo);

  // Tras recargar nadie está conectado hasta que vuelva a saludar
  for (const jugador of app.estado.jugadores) {
    jugador.conectado = false;
  }

  history.replaceState(null, '', `?monitor=${codigo}`);
  generarQr(codigo);

  app.red = abrirSala(codigo, {
    alAbrir: () => pintarTodo(),
    alError: avisar,
    alMensaje: alMensajeMonitor,
    alCerrar: alCerrarMonitor,
  });

  mantenerEncendida();

  // Reanuda el tiempo que corría antes de recargar
  despachar({ tipo: 'tiempo' });
}

// Cliente: jugador

function entrar(codigo) {
  app.rol = 'jugador';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.visible = null;

  guardar('ruleta.sala', { codigo }, sessionStorage);
  history.replaceState(null, '', `?sala=${codigo}`);
  mantenerEncendida();

  app.red = unirse(codigo, {
    alAbrir: () => {
      app.red.enviar({ t: 'hola', ...yo });
    },

    alEstado: (estadoRed) => {
      if (estadoRed === 'sin-sala') {
        avisar(TEXTOS.sinSala);
      }
    },

    alMensaje: (mensaje) => {
      if (mensaje?.t === 'estado') {
        app.desfase = mensaje.ahora - Date.now();
        mostrar(mensaje.estado);
        return;
      }

      if (mensaje?.t === 'error' && mensaje.fatal) {
        salir();
        app.codigo = codigo;
        app.pantalla = 'perfil';
        pintarTodo();
        avisar(mensaje.texto);
        return;
      }

      if (mensaje?.t === 'error') {
        avisar(mensaje.texto);
      }
    },
  });

  pintarTodo();
}

// El monitor aplica la acción; el jugador la envía
function actuar(accion) {
  if (app.rol !== 'monitor') {
    app.red?.enviar({ t: 'accion', accion });
    return;
  }

  const error = despachar(accion);

  if (error) {
    avisar(error);
  }
}

function salir() {
  app.red?.cerrar();
  clearTimeout(app.temporizador);
  clearTimeout(app.revelar);
  soltarPantalla();

  if (app.rol === 'monitor') {
    borrar('ruleta.monitor');
    borrar('ruleta.mesa');
  }

  borrar('ruleta.sala', sessionStorage);
  history.replaceState(null, '', location.pathname);

  app.red = null;
  app.estado = null;
  app.visible = null;
  app.conexiones.clear();
  app.qr = '';
  app.proyectando = false;
  app.eleccion = null;
  app.pantalla = 'portada';
  app.rol = 'jugador';
  pintarTodo();
}

function pintarTodo() {
  if (app.pantalla !== 'sala') {
    montarInicio(raiz, {
      pantalla: app.pantalla,
      codigo: app.codigo,
      yo,
    });
    return;
  }

  if (!app.visible) {
    raiz.dataset.vista = 'espera';
    raiz.innerHTML = `<main class="inicio"><p class="cuerpo">${TEXTOS.conectando}.</p></main>`;
    return;
  }

  const ctx = {
    estado: app.visible,
    yo,
    qr: app.qr,
    urlUnirse: urlUnirse(app.codigo),
    ahora: ahora(),
    proyectando: app.proyectando,
    desfase: app.desfase,
    ficha: app.ficha,
    modo: app.modo,
    eleccion: app.eleccion,
  };

  if (app.rol === 'jugador') {
    montarJugador(raiz, ctx);
  } else {
    montarMonitor(raiz, ctx);
  }
}

// Eventos

// Modo y toque: si el número admite varias apuestas del modo, se elige una
function tocarCasilla(casilla) {
  const opciones = opcionesEn(app.visible.config.variante, app.modo, casilla);

  if (opciones.length === 0) {
    avisar(TEXTOS.sinOpcion);
    return;
  }

  if (opciones.length === 1) {
    sonar('ficha');
    actuar({ tipo: 'ficha', clave: opciones[0].clave, monto: app.ficha });
    return;
  }

  app.eleccion = { casilla, opciones: opciones.map((apuesta) => apuesta.clave) };
  pintarTodo();
  raiz.querySelector('.eleccion [data-accion=apostar]')?.focus();
}

function alClic(evento) {
  const boton = evento.target.closest('[data-accion]');

  despertarAudio();

  if (!boton || boton.disabled) {
    return;
  }

  const { accion, valor } = boton.dataset;

  if (accion === 'crear') {
    crearSala(nuevoCodigo());
  } else if (accion === 'volver') {
    app.pantalla = 'portada';
    history.replaceState(null, '', location.pathname);
    pintarTodo();
  } else if (accion === 'color') {
    yo.color = valor;
    guardar('ruleta.yo', yo);

    if (app.pantalla === 'sala') {
      actuar({ tipo: 'color', color: valor });
    }

    pintarTodo();
  } else if (accion === 'salir') {
    if (app.rol !== 'monitor' || confirm(TEXTOS.salirMonitor)) {
      salir();
    }
  } else if (accion === 'abrirProyector') {
    window.open(`?proyector=${app.codigo}`, 'proyector');
  } else if (accion === 'sonido') {
    alternarSilencio();
    pintarTodo();
  } else if (accion === 'configurar') {
    actuar({ tipo: 'configurar', [boton.dataset.clave]: JSON.parse(valor) });
  } else if (accion === 'pausa') {
    actuar({ tipo: 'pausa', pausado: !app.visible.pausado });
  } else if (accion === 'terminar') {
    if (confirm(TEXTOS.terminar)) {
      actuar({ tipo: 'terminar' });
    }
  } else if (accion === 'elegirFicha') {
    app.ficha = Number(valor);
    pintarTodo();
  } else if (accion === 'modo') {
    app.modo = valor;
    app.eleccion = null;
    pintarTodo();
  } else if (accion === 'casilla') {
    tocarCasilla(valor);
  } else if (accion === 'apostar') {
    app.eleccion = null;
    sonar('ficha');
    actuar({ tipo: 'ficha', clave: valor, monto: app.ficha });
  } else if (accion === 'cancelarEleccion') {
    app.eleccion = null;
    pintarTodo();
  } else if (accion === 'listo') {
    actuar({ tipo: 'listo', listo: valor === 'true' });
  } else {
    actuar({ tipo: accion });
  }
}

function alEnviar(evento) {
  const formulario = evento.target.closest('[data-formulario]');

  if (!formulario) {
    return;
  }

  evento.preventDefault();

  if (formulario.dataset.formulario === 'unirse') {
    const codigo = formulario.codigo.value.trim().toUpperCase();

    if (!codigoValido(codigo)) {
      avisar(TEXTOS.claveMala);
      return;
    }

    app.codigo = codigo;
    app.pantalla = 'perfil';
    history.replaceState(null, '', `?sala=${codigo}`);
    pintarTodo();
    return;
  }

  yo.nombre = formulario.nombre.value.trim();
  guardar('ruleta.yo', yo);
  entrar(app.codigo);
}

// Escape cierra la elección de apuesta
function alTeclear(evento) {
  if (evento.key === 'Escape' && app.eleccion) {
    app.eleccion = null;
    pintarTodo();
  }
}

raiz.addEventListener('click', alClic);
document.addEventListener('keydown', alTeclear);
raiz.addEventListener('submit', alEnviar);

// Arranque: reanuda el monitor o la sala si se recargó la página

function arrancar() {
  const parametros = new URLSearchParams(location.search);
  const monitor = parametros.get('monitor');
  const proyector = parametros.get('proyector');
  const sala = (parametros.get('sala') ?? '').toUpperCase();
  const guardado = leer('ruleta.monitor');
  const sesion = leer('ruleta.sala', sessionStorage);

  if (codigoValido(proyector ?? '')) {
    abrirProyector(proyector);
    return;
  }

  if (monitor && guardado?.codigo === monitor && Date.now() - guardado.guardadoEn < DOCE_HORAS) {
    crearSala(monitor, guardado.estado);
    return;
  }

  if (codigoValido(sala) && sesion?.codigo === sala) {
    entrar(sala);
    return;
  }

  if (codigoValido(sala)) {
    app.codigo = sala;
    app.pantalla = 'perfil';
  }

  pintarTodo();
}

arrancar();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
