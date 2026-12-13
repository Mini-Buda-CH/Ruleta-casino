// Pantalla del celular: fichas, modo de apuesta, tapete y resultado

import { FICHAS } from '../reglas/config.js';
import { buscarApuesta, nombreApuesta } from '../reglas/apuestas.js';
import { buscarJugador, totalApostado, ranking } from '../reglas/ronda.js';
import { tapete } from '../monitor/tapete.js';
import { lectura } from '../monitor/mesa.js';
import { esc, fichas, conSigno, corto, colorJugador, logo, icono, casilla, historial, barraTiempo, bolaQuieta, rondaTexto, FASES, pintar, esqueleto, region } from '../comun/html.js';
import { silenciado } from '../comun/sonido.js';

// Modos para apostar en el tapete
const MODOS = [
  ['pleno', 'Pleno', '35 a 1'],
  ['caballo', 'Caballo', '17 a 1'],
  ['calle', 'Calle', '11 a 1'],
  ['cuadro', 'Cuadro', '8 a 1'],
  ['seisena', 'Seisena', '5 a 1'],
];

// Apuestas exteriores en el orden del tapete
const EXTERIORES = [
  ['rojo', 'Rojo', '1 a 1'],
  ['negro', 'Negro', '1 a 1'],
  ['par', 'Par', '1 a 1'],
  ['impar', 'Impar', '1 a 1'],
  ['falta', '1 a 18', '1 a 1'],
  ['pasa', '19 a 36', '1 a 1'],
  ['docena-1', '1.ª docena', '2 a 1'],
  ['docena-2', '2.ª docena', '2 a 1'],
  ['docena-3', '3.ª docena', '2 a 1'],
  ['columna-1', '1.ª columna', '2 a 1'],
  ['columna-2', '2.ª columna', '2 a 1'],
  ['columna-3', '3.ª columna', '2 a 1'],
];

// Textos de la pantalla del jugador
const TEXTOS = {
  eliminado: 'Te quedaste sin fichas. Puedes seguir mirando la partida.',
  espera: 'La rueda está girando. Tus apuestas ya están en la mesa.',
  sinApuesta: 'No apostaste en esta ronda.',
  listo: 'Listo. Esperando a los demás',
};

function botonSonido() {
  const [nombre, texto] = silenciado() ? ['silencio', 'Activar sonido'] : ['sonido', 'Silenciar'];

  return `<button class="fantasma icono-solo" data-accion="sonido" aria-label="${texto}" title="${texto}">${icono(nombre)}</button>`;
}

function cabeza(yo, jugador) {
  return `
    <span class="ficha-color" ${colorJugador(jugador.color)}></span>
    <span class="nombre">${esc(jugador.nombre)}</span>
    <span class="saldo" data-region="saldo">${fichas(jugador.saldo)}</span>
  `;
}

function selectorFichas(ctx, disponible) {
  return FICHAS.map((valor) => {
    const activa = ctx.ficha === valor;
    const sinSaldo = valor > disponible ? 'disabled' : '';

    return `<button class="ficha-boton" data-accion="elegirFicha" data-valor="${valor}" aria-pressed="${activa}" aria-label="Ficha de ${valor}" ${sinSaldo}>${corto(valor)}</button>`;
  }).join('');
}

function selectorModo(ctx) {
  const botones = MODOS.map(([clave, texto, pago]) => `<button class="opcion modo" data-accion="modo" data-valor="${clave}" aria-pressed="${ctx.modo === clave}">${texto}<small>${pago}</small></button>`);

  return `<div class="modos" role="group" aria-label="Tipo de apuesta">${botones.join('')}</div>`;
}

function exteriores(jugador) {
  const botones = EXTERIORES.map(([clave, texto, pago]) => {
    const importe = jugador.apuestas[clave];
    const marca = importe ? `<span class="ficha-mini" ${colorJugador(jugador.color)}>${corto(importe)}</span>` : '';
    const muestra = clave === 'rojo' || clave === 'negro' ? `exterior-${clave}` : '';

    return `<button class="exterior ${muestra}" data-accion="apostar" data-valor="${clave}">${texto}<small>${pago}</small>${marca}</button>`;
  });

  return `<div class="exteriores">${botones.join('')}</div>`;
}

function misFichas(jugador, marcar = false) {
  return Object.entries(jugador.apuestas).map(([clave, importe]) => ({
    clave,
    importe,
    color: jugador.color,
    estado: marcar ? (jugador.ganadoras.includes(clave) ? 'gana' : 'pierde') : '',
  }));
}

function eleccion(ctx, variante) {
  if (!ctx.eleccion) {
    return '';
  }

  const botones = ctx.eleccion.opciones.map((clave) => {
    const apuesta = buscarApuesta(variante, clave);

    return `<button class="secundario" data-accion="apostar" data-valor="${clave}">${esc(nombreApuesta(apuesta))}<small>${apuesta.pago} a 1</small></button>`;
  });

  return `
    <div class="eleccion" role="dialog" aria-label="Elige la apuesta">
      <header class="eleccion-cabeza">
        <p class="subtitulo">¿Con cuáles números?</p>
        <button class="fantasma icono-solo" data-accion="cancelarEleccion" aria-label="Cancelar">${icono('cerrar')}</button>
      </header>
      <div class="eleccion-opciones">${botones.join('')}</div>
    </div>
  `;
}

function atajos(jugador) {
  const total = totalApostado(jugador.apuestas);
  const anterior = totalApostado(jugador.ultimas) > 0;

  return `
    <button class="atajo" data-accion="deshacer" ${jugador.deshacer ? '' : 'disabled'}>${icono('deshacer')}<span>Deshacer</span></button>
    <button class="atajo" data-accion="borrar" ${total > 0 ? '' : 'disabled'}>${icono('borrar')}<span>Borrar</span></button>
    <button class="atajo" data-accion="repetir" ${anterior ? '' : 'disabled'}>${icono('repetir')}<span>Repetir</span></button>
    <button class="atajo" data-accion="doblar" ${total > 0 && total * 2 <= jugador.saldo ? '' : 'disabled'}>${icono('doblar')}<span>Doblar</span></button>
  `;
}

function apostando(raiz, ctx, jugador) {
  const { estado } = ctx;
  const total = totalApostado(jugador.apuestas);
  const disponible = jugador.saldo - total;

  esqueleto(raiz, 'jugador-apuestas', `
    <main class="jugador apostando">
      <header class="barra">
        ${logo()}
        <div class="jugador-cabeza" data-region="cabeza"></div>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="jugador-fase">
        <h1 class="titulo-carta" data-region="aviso" role="status"></h1>
        <div data-region="tiempo"></div>
        <p class="jugador-cuentas" data-region="cuentas"></p>
      </section>
      <section class="jugador-tapete">
        <div data-region="modos"></div>
        <div data-region="tapete"></div>
      </section>
      <section class="jugador-exteriores">
        <h2 class="subtitulo">Exteriores</h2>
        <div data-region="exteriores"></div>
      </section>
      <div data-region="eleccion"></div>
      <footer class="dock">
        <div class="dock-fichas" role="group" aria-label="Valor de la ficha" data-region="fichas"></div>
        <div class="dock-atajos" data-region="atajos"></div>
        <div data-region="listo"></div>
      </footer>
    </main>
  `);

  const listo = jugador.listo
    ? `<button class="secundario grande listo" data-accion="listo" data-valor="false" aria-pressed="true">${icono('listo')}${TEXTOS.listo}</button>`
    : `<button class="primario grande listo" data-accion="listo" data-valor="true" aria-pressed="false">${icono('listo')}${total > 0 ? 'Listo' : 'Paso esta ronda'}</button>`;

  pintar(region(raiz, 'cabeza'), cabeza(ctx.yo, jugador));
  pintar(region(raiz, 'mandos'), `${botonSonido()}<button class="fantasma icono-solo" data-accion="salir" aria-label="Salir" title="Salir">${icono('salir')}</button>`);
  pintar(region(raiz, 'aviso'), FASES.apuestas);
  pintar(region(raiz, 'tiempo'), barraTiempo(estado, ctx.ahora));
  pintar(region(raiz, 'cuentas'), `En mesa <strong>${fichas(total)}</strong> · Disponible <strong>${fichas(disponible)}</strong>`);
  pintar(region(raiz, 'modos'), selectorModo(ctx));
  pintar(region(raiz, 'tapete'), tapete({ variante: estado.config.variante, fichas: misFichas(jugador), seleccion: ctx.eleccion?.casilla ?? null, interactivo: true, vertical: true }));
  pintar(region(raiz, 'exteriores'), exteriores(jugador));
  pintar(region(raiz, 'eleccion'), eleccion(ctx, estado.config.variante));
  pintar(region(raiz, 'fichas'), selectorFichas(ctx, disponible));
  pintar(region(raiz, 'atajos'), atajos(jugador));
  pintar(region(raiz, 'listo'), listo);
}

function listaMisApuestas(estado, jugador, marcar) {
  const filas = Object.entries(jugador.apuestas).map(([clave, importe]) => {
    const apuesta = buscarApuesta(estado.config.variante, clave);
    const gana = marcar && jugador.ganadoras.includes(clave) ? 'gana' : '';
    const premio = gana ? `<span class="cifra buena">+${fichas(importe * apuesta.pago)}</span>` : `<span class="cifra">${fichas(importe)}</span>`;

    return `<li class="${gana}"><span>${esc(nombreApuesta(apuesta))}</span>${premio}</li>`;
  });

  return `<ul class="lista-apuestas">${filas.join('')}</ul>`;
}

function mirando(raiz, ctx, jugador) {
  const { estado } = ctx;
  const quieta = bolaQuieta(estado, ctx.ahora);
  const marcar = estado.fase === 'pago';
  const total = totalApostado(jugador.apuestas);
  let mensaje = total > 0 ? TEXTOS.espera : TEXTOS.sinApuesta;

  if (jugador.eliminado) {
    mensaje = TEXTOS.eliminado;
  } else if (marcar && total > 0) {
    const clase = jugador.netoRonda > 0 ? 'buena' : jugador.netoRonda < 0 ? 'mala' : '';

    mensaje = `<span class="neto-grande ${clase}">${conSigno(jugador.netoRonda)}</span>`;
  }

  esqueleto(raiz, 'jugador-giro', `
    <main class="jugador mirando">
      <header class="barra">
        ${logo()}
        <div class="jugador-cabeza" data-region="cabeza"></div>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="tarjeta jugador-resultado">
        <h1 class="titulo-carta" data-region="aviso" role="status"></h1>
        <div data-region="numero"></div>
        <p class="cuerpo" data-region="mensaje"></p>
        <div data-region="tiempo"></div>
      </section>
      <section class="jugador-lista" data-region="apuestas"></section>
      <section class="jugador-tapete" data-region="tapete"></section>
      <section data-region="historial"></section>
    </main>
  `);

  const resultado = estado.giro.resultado;
  const numero = quieta
    ? `${casilla(resultado, 'casilla-enorme')}<p class="resultado-lectura">${lectura(resultado)}</p>`
    : '<div class="bola-girando" aria-hidden="true"></div>';
  const aviso = quieta ? `Sale el ${resultado}` : FASES.giro;

  pintar(region(raiz, 'cabeza'), cabeza(ctx.yo, jugador));
  pintar(region(raiz, 'mandos'), `${botonSonido()}<button class="fantasma icono-solo" data-accion="salir" aria-label="Salir" title="Salir">${icono('salir')}</button>`);
  pintar(region(raiz, 'aviso'), aviso);
  pintar(region(raiz, 'numero'), numero);
  pintar(region(raiz, 'mensaje'), mensaje);
  pintar(region(raiz, 'tiempo'), barraTiempo(estado, ctx.ahora));
  pintar(region(raiz, 'apuestas'), total > 0 ? listaMisApuestas(estado, jugador, marcar) : '');

  const mesa = tapete({
    variante: estado.config.variante,
    fichas: misFichas(jugador, marcar),
    resultado: quieta ? resultado : null,
    vertical: true,
  });

  pintar(region(raiz, 'tapete'), total > 0 ? mesa : '');
  pintar(region(raiz, 'historial'), historial(estado.historial, 10));
}

function lobby(raiz, ctx, jugador) {
  esqueleto(raiz, 'jugador-lobby', `
    <main class="jugador espera">
      <header class="barra">
        ${logo()}
        <div class="jugador-cabeza" data-region="cabeza"></div>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="tarjeta">
        <h1 class="titulo-carta">Ya estás en la mesa</h1>
        <p class="cuerpo" data-region="texto"></p>
      </section>
    </main>
  `);

  pintar(region(raiz, 'cabeza'), cabeza(ctx.yo, jugador));
  pintar(region(raiz, 'mandos'), `${botonSonido()}<button class="fantasma icono-solo" data-accion="salir" aria-label="Salir" title="Salir">${icono('salir')}</button>`);
  pintar(region(raiz, 'texto'), `Empiezas con ${fichas(jugador.saldo)} fichas. La partida arranca cuando el anfitrión la inicie.`);
}

function fin(raiz, ctx, jugador) {
  const lista = ranking(ctx.estado);
  const lugar = lista.findIndex((otro) => otro.id === jugador.id) + 1;

  esqueleto(raiz, 'jugador-fin', `
    <main class="jugador espera">
      <header class="barra">
        ${logo()}
        <div class="jugador-cabeza" data-region="cabeza"></div>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="tarjeta resultado">
        <h1 class="titulo" data-region="lugar"></h1>
        <p class="cuerpo" data-region="saldo-final"></p>
      </section>
    </main>
  `);

  pintar(region(raiz, 'cabeza'), cabeza(ctx.yo, jugador));
  pintar(region(raiz, 'mandos'), `<button class="fantasma" data-accion="salir">${icono('salir')}Salir</button>`);
  pintar(region(raiz, 'lugar'), `Lugar ${lugar} de ${lista.length}`);
  pintar(region(raiz, 'saldo-final'), `Terminas con ${fichas(jugador.saldo)} fichas · ${rondaTexto(ctx.estado)}`);
}

export function montarJugador(raiz, ctx) {
  const jugador = buscarJugador(ctx.estado, ctx.yo.id);

  if (!jugador) {
    raiz.dataset.vista = 'jugador-fuera';
    raiz.innerHTML = '<main class="inicio"><p class="cuerpo">Conectando con la mesa.</p></main>';
    return;
  }

  if (ctx.estado.fase === 'lobby') {
    lobby(raiz, ctx, jugador);
  } else if (ctx.estado.fase === 'fin') {
    fin(raiz, ctx, jugador);
  } else if (ctx.estado.fase === 'apuestas' && !jugador.eliminado) {
    apostando(raiz, ctx, jugador);
  } else {
    mirando(raiz, ctx, jugador);
  }
}
