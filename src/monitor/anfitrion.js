// Panel del anfitrión: controla la partida y ve las apuestas de cada jugador

import { esc, logo, icono, barraTiempo, historial, reglasTexto, rondaTexto, podio, pintar, esqueleto, region } from '../comun/html.js';
import { ranking } from '../reglas/ronda.js';
import { aviso, resultadoGrande, tarjetaJugador } from './mesa.js';
import { botonSonido } from './monitor.js';

function mandos(estado) {
  const [nombre, texto] = estado.pausado ? ['seguir', 'Reanudar'] : ['pausa', 'Pausar'];
  const fin = estado.fase === 'fin';
  const pausa = fin ? '' : `<button class="secundario" data-accion="pausa">${icono(nombre)}${texto}</button>`;
  const terminar = fin ? '' : `<button class="fantasma" data-accion="terminar">${icono('fin')}Terminar</button>`;

  return `
    ${botonSonido()}
    <button class="fantasma" data-accion="abrirProyector" title="Abrir el proyector en otra ventana">${icono('proyector')}Proyector</button>
    ${terminar}
    ${pausa}
  `;
}

function partida(raiz, ctx) {
  const { estado } = ctx;
  const pausa = estado.pausado ? `<p class="en-pausa">${icono('pausa')}En pausa</p>` : '';

  esqueleto(raiz, 'anfitrion-partida', `
    <main class="monitor anfitrion">
      <header class="barra">
        ${logo()}
        <p class="clave-mini" data-region="clave"></p>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="tarjeta anfitrion-ronda">
        <div class="anfitrion-fase">
          <h1 class="titulo-carta" data-region="aviso" role="status"></h1>
          <p class="tenue" data-region="ronda"></p>
          <div data-region="tiempo"></div>
        </div>
        <div data-region="resultado"></div>
        <div class="anfitrion-historial" data-region="historial"></div>
      </section>
      <ul class="asientos" data-region="asientos"></ul>
    </main>
  `);

  pintar(region(raiz, 'clave'), `Sala <strong>${esc(estado.codigo)}</strong>`);
  pintar(region(raiz, 'mandos'), mandos(estado));
  pintar(region(raiz, 'aviso'), `${aviso(estado, ctx.ahora)}${pausa}`);
  pintar(region(raiz, 'ronda'), `${rondaTexto(estado)} · ${reglasTexto(estado.config)}`);
  pintar(region(raiz, 'tiempo'), barraTiempo(estado, ctx.ahora));
  pintar(region(raiz, 'resultado'), resultadoGrande(estado, ctx.ahora));
  pintar(region(raiz, 'historial'), historial(estado.historial, 12));
  pintar(region(raiz, 'asientos'), estado.jugadores.map((jugador) => tarjetaJugador(estado, jugador)).join(''));
}

function cierre(raiz, ctx) {
  const { estado } = ctx;

  esqueleto(raiz, 'anfitrion-cierre', `
    <main class="monitor anfitrion">
      <header class="barra">
        ${logo()}
        <p class="clave-mini" data-region="clave"></p>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="tarjeta resultado">
        <h1 class="titulo">Fin de la partida</h1>
        <p class="cuerpo" data-region="ronda"></p>
        <div data-region="podio"></div>
        <div class="acciones fila">
          <button class="fantasma grande" data-accion="salir">${icono('salir')}Cerrar mesa</button>
          <button class="primario grande" data-accion="otraPartida">Otra partida</button>
        </div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'clave'), `Sala <strong>${esc(estado.codigo)}</strong>`);
  pintar(region(raiz, 'mandos'), mandos(estado));
  pintar(region(raiz, 'ronda'), `Se jugaron ${estado.ronda} rondas.`);
  pintar(region(raiz, 'podio'), podio(ranking(estado)));
}

export function montarAnfitrion(raiz, ctx) {
  (ctx.estado.fase === 'fin' ? cierre : partida)(raiz, ctx);
}
