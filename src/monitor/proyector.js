// Pantalla grande para el público: rueda 3D, tapete con fichas y jugadores, sin botones

import { esc, logo, icono, barraTiempo, historial, reglasTexto, rondaTexto, podio, bolaQuieta, pintar, esqueleto, region } from '../comun/html.js';
import { ranking } from '../reglas/ronda.js';
import { tapete } from './tapete.js';
import { aviso, resultadoGrande, fichasDeMesa, leyenda } from './mesa.js';

// La rueda 3D vive mientras exista su lienzo
let rueda = null;

let lienzoActual = null;

let varianteActual = '';

let cargando = null;

// Último giro conocido, para aplicarlo cuando la rueda termine de cargar
let ultimo = { giro: null, reloj: () => Date.now() };

async function montarRueda(lienzo, variante) {
  if (lienzo === lienzoActual && variante === varianteActual) {
    rueda?.actualizar(ultimo.giro, ultimo.reloj);
    return;
  }

  rueda?.destruir();
  rueda = null;
  lienzoActual = lienzo;
  varianteActual = variante;

  // three.js solo se descarga en el proyector
  cargando ??= import('./rueda3d.js');

  const { crearRueda } = await cargando;

  if (lienzo !== lienzoActual) {
    return;
  }

  try {
    rueda = crearRueda(lienzo, variante);
    rueda.actualizar(ultimo.giro, ultimo.reloj);
  } catch {
    // Sin WebGL la mesa sigue con el tapete y el número
    lienzo.closest('.proyector-rueda')?.classList.add('sin-3d');
  }
}

function mesa(raiz, ctx) {
  const { estado } = ctx;
  const pausa = estado.pausado ? `<p class="en-pausa">${icono('pausa')}En pausa</p>` : '';
  const quieta = bolaQuieta(estado, ctx.ahora);

  esqueleto(raiz, 'proyector-mesa', `
    <main class="proyector-mesa">
      <header class="marca">
        ${logo()}
        <p class="marca-nombre">Ruleta</p>
        <p class="marca-sala" data-region="sala"></p>
      </header>
      <section class="proyector-rueda">
        <canvas class="rueda-3d" aria-label="Rueda de la ruleta"></canvas>
        <div class="proyector-numero" data-region="resultado"></div>
      </section>
      <section class="proyector-pano">
        <div class="pano-aviso">
          <h1 class="titulo-carta" data-region="aviso"></h1>
          <div data-region="tiempo"></div>
        </div>
        <div data-region="tapete"></div>
        <div class="pano-pie">
          <div data-region="historial"></div>
          <p class="pano-reglas" data-region="reglas"></p>
        </div>
        <div data-region="leyenda"></div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'sala'), `${rondaTexto(estado)} · Sala ${esc(estado.codigo)}`);
  pintar(region(raiz, 'aviso'), `${aviso(estado, ctx.ahora)}${pausa}`);
  pintar(region(raiz, 'tiempo'), barraTiempo(estado, ctx.ahora));
  pintar(region(raiz, 'resultado'), resultadoGrande(estado, ctx.ahora));
  pintar(region(raiz, 'historial'), historial(estado.historial, 14));
  pintar(region(raiz, 'reglas'), reglasTexto(estado.config));
  pintar(region(raiz, 'leyenda'), leyenda(estado));

  pintar(region(raiz, 'tapete'), tapete({
    variante: estado.config.variante,
    fichas: fichasDeMesa(estado),
    resultado: quieta ? estado.giro.resultado : null,
  }));

  ultimo = { giro: estado.giro, reloj: () => Date.now() + ctx.desfase };
  montarRueda(raiz.querySelector('.rueda-3d'), estado.config.variante);
}

function fin(raiz, ctx) {
  const { estado } = ctx;
  const lista = ranking(estado);

  esqueleto(raiz, 'proyector-fin', `
    <main class="proyector-mesa proyector-fin">
      <header class="marca">
        ${logo()}
        <p class="marca-nombre">Ruleta</p>
        <p class="marca-sala" data-region="sala"></p>
      </header>
      <section class="tarjeta resultado">
        <h1 class="titulo" data-region="ganador"></h1>
        <div data-region="podio"></div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'sala'), `Sala ${esc(estado.codigo)}`);
  pintar(region(raiz, 'ganador'), lista.length > 0 ? `Gana ${esc(lista[0].nombre)}` : 'Fin de la partida');
  pintar(region(raiz, 'podio'), podio(lista));
}

export function montarProyector(raiz, ctx) {
  if (ctx.estado.fase !== 'fin') {
    mesa(raiz, ctx);
    return;
  }

  rueda?.destruir();
  rueda = null;
  lienzoActual = null;
  fin(raiz, ctx);
}
