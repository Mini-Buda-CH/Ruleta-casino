// Rueda 3D del proyector. La bola cae en el número que decidió el monitor.

import * as THREE from 'three';

import { ordenRueda, colorDe } from '../reglas/rueda.js';
import { DURACION_BOLA } from '../reglas/config.js';

const VUELTA = Math.PI * 2;

// Radios en unidades de la escena
const RADIO = {
  cara: 2.6,
  numerosDentro: 2.05,
  casillasDentro: 1.45,
  pista: 3.05,
  borde: 3.5,
  casilla: 1.78,
};

// Dirección de la cámara y radio que siempre debe caber en pantalla
const MIRA = new THREE.Vector3(0, 9.2, 6.4).normalize();

const CABE = 4.1;

// Velocidad de reposo en vueltas por segundo
const REPOSO = 0.03;

// Vueltas extra de la rueda y de la bola en cada giro
const VUELTAS_RUEDA = 2;

const VUELTAS_BOLA = 9;

function token(nombre) {
  return getComputedStyle(document.documentElement).getPropertyValue(nombre).trim();
}

function frenar(u) {
  return 1 - (1 - u) ** 3;
}

// Cara de la rueda dibujada en un lienzo: casillas, números y separadores
function dibujarCara(orden, colores) {
  const lado = 2048;
  const lienzo = document.createElement('canvas');
  const ctx = lienzo.getContext('2d');
  const centro = lado / 2;
  const escala = centro / RADIO.cara;
  const paso = VUELTA / orden.length;

  lienzo.width = lado;
  lienzo.height = lado;

  ctx.fillStyle = colores.cono;
  ctx.fillRect(0, 0, lado, lado);

  orden.forEach((numero, i) => {
    const desde = i * paso - paso / 2;
    const hasta = desde + paso;

    ctx.beginPath();
    ctx.arc(centro, centro, RADIO.cara * escala, desde, hasta);
    ctx.arc(centro, centro, RADIO.casillasDentro * escala, hasta, desde, true);
    ctx.closePath();
    ctx.fillStyle = colores[colorDe(numero)];
    ctx.fill();

    // Fondo de la casilla un poco más oscuro que el anillo de números
    ctx.beginPath();
    ctx.arc(centro, centro, RADIO.numerosDentro * escala, desde, hasta);
    ctx.arc(centro, centro, RADIO.casillasDentro * escala, hasta, desde, true);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.fill();

    ctx.save();
    ctx.translate(centro, centro);
    ctx.rotate(i * paso + Math.PI / 2);
    ctx.fillStyle = colores.numero;
    ctx.font = `800 ${Math.round(escala * 0.3)}px Nunito, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(numero, 0, -((RADIO.cara + RADIO.numerosDentro) / 2) * escala);
    ctx.restore();
  });

  ctx.strokeStyle = colores.metal;
  ctx.lineWidth = escala * 0.035;

  for (const radio of [RADIO.cara, RADIO.numerosDentro, RADIO.casillasDentro]) {
    ctx.beginPath();
    ctx.arc(centro, centro, radio * escala - ctx.lineWidth / 2, 0, VUELTA);
    ctx.stroke();
  }

  const textura = new THREE.CanvasTexture(lienzo);

  textura.colorSpace = THREE.SRGBColorSpace;
  textura.anisotropy = 8;

  return textura;
}

function crearEscena(lienzo, variante) {
  const colores = {
    rojo: token('--casilla-roja'),
    negro: token('--casilla-negra'),
    verde: token('--casilla-verde'),
    numero: token('--color-texto'),
    metal: token('--rueda-metal'),
    cono: token('--rueda-cono'),
    borde: token('--rueda-borde'),
    pista: token('--rueda-pista'),
  };

  const orden = ordenRueda(variante);
  const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true });
  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const rotor = new THREE.Group();

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;


  escena.add(new THREE.HemisphereLight(0xdfe3ff, 0x0e0f2d, 1.6));

  const sol = new THREE.DirectionalLight(0xffffff, 2.2);

  sol.position.set(-3, 8, 5);
  escena.add(sol);

  // Borde fijo y pista de la bola
  const borde = new THREE.Mesh(
    new THREE.CylinderGeometry(RADIO.borde, RADIO.borde + 0.15, 0.7, 96, 1, true),
    new THREE.MeshStandardMaterial({ color: colores.borde, roughness: 0.55, metalness: 0.2, side: THREE.DoubleSide }),
  );

  borde.position.y = 0.05;
  escena.add(borde);

  const pista = new THREE.Mesh(
    new THREE.RingGeometry(RADIO.cara, RADIO.borde, 128),
    new THREE.MeshStandardMaterial({ color: colores.pista, roughness: 0.35, metalness: 0.15 }),
  );

  pista.rotation.x = -Math.PI / 2;
  pista.position.y = 0.32;
  escena.add(pista);

  const tapa = new THREE.Mesh(
    new THREE.TorusGeometry(RADIO.borde, 0.09, 12, 128),
    new THREE.MeshStandardMaterial({ color: colores.metal, roughness: 0.25, metalness: 0.9 }),
  );

  tapa.rotation.x = -Math.PI / 2;
  tapa.position.y = 0.4;
  escena.add(tapa);

  // Rotor: cara con casillas, separadores y torreta
  const cara = new THREE.Mesh(
    new THREE.CircleGeometry(RADIO.cara, 128),
    new THREE.MeshStandardMaterial({ map: dibujarCara(orden, colores), roughness: 0.6 }),
  );

  cara.rotation.x = -Math.PI / 2;
  rotor.add(cara);

  const metal = new THREE.MeshStandardMaterial({ color: colores.metal, roughness: 0.25, metalness: 0.9 });
  const separador = new THREE.BoxGeometry(RADIO.numerosDentro - RADIO.casillasDentro, 0.14, 0.035);
  const paso = VUELTA / orden.length;

  orden.forEach((_, i) => {
    const pieza = new THREE.Mesh(separador, metal);
    const angulo = i * paso + paso / 2;
    const medio = (RADIO.numerosDentro + RADIO.casillasDentro) / 2;

    pieza.position.set(Math.cos(angulo) * medio, 0.07, Math.sin(angulo) * medio);
    pieza.rotation.y = -angulo;
    rotor.add(pieza);
  });

  const formaCono = new THREE.ConeGeometry(RADIO.casillasDentro, 0.45, 64);
  const materialCono = new THREE.MeshStandardMaterial({ color: colores.cono, roughness: 0.4, metalness: 0.3 });
  const cono = new THREE.Mesh(formaCono, materialCono);

  cono.position.y = 0.22;
  rotor.add(cono);

  const torreta = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.7, 24), metal);

  torreta.position.y = 0.6;
  rotor.add(torreta);

  for (const giro of [0, Math.PI / 2]) {
    const brazo = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 12), metal);

    brazo.rotation.z = Math.PI / 2;
    brazo.rotation.y = giro;
    brazo.position.y = 0.82;
    rotor.add(brazo);
  }

  escena.add(rotor);

  const bola = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 32, 16),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.1 }),
  );

  bola.visible = false;
  escena.add(bola);

  return { renderer, escena, camara, rotor, bola, orden };
}

// Ángulo de la rueda: reposo continuo más vueltas enteras por giro, sin saltos entre rondas
function anguloRueda(ahora, giro, quieta) {
  if (quieta) {
    return 0;
  }

  const reposo = (ahora / 1000) * REPOSO * VUELTA;

  if (!giro) {
    return reposo;
  }

  const u = Math.min(Math.max((ahora - giro.inicio) / (DURACION_BOLA * 1000), 0), 1);

  return reposo + frenar(u) * VUELTAS_RUEDA * VUELTA;
}

// Radio y altura de la bola: pista, caída con rebotes y casilla
function trayectoria(u) {
  if (u < 0.55) {
    return { radio: RADIO.pista, alto: 0.45 };
  }

  if (u < 0.75) {
    const t = (u - 0.55) / 0.2;

    return { radio: RADIO.pista + (RADIO.casilla - RADIO.pista) * t * t, alto: 0.45 - 0.3 * t };
  }

  const t = Math.min((u - 0.75) / 0.2, 1);
  const rebote = Math.abs(Math.sin(t * Math.PI * 3)) * (1 - t) * 0.18;

  return { radio: RADIO.casilla + rebote, alto: 0.15 + rebote * 0.6 };
}

export function crearRueda(lienzo, variante) {
  const partes = crearEscena(lienzo, variante);
  const { renderer, escena, camara, rotor, bola, orden } = partes;
  const quieta = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paso = VUELTA / orden.length;
  let giro = null;
  let reloj = () => Date.now();
  let cuadro = 0;

  function ajustar() {
    const { clientWidth: ancho, clientHeight: alto } = lienzo;

    if (ancho === 0 || alto === 0) {
      return;
    }

    renderer.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;

    // Se aleja lo necesario para que la rueda quepa a lo ancho y a lo alto
    const tangente = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
    const distancia = Math.max(10, CABE / (tangente * camara.aspect), (CABE * 0.78) / tangente);

    camara.position.copy(MIRA).multiplyScalar(distancia);
    camara.lookAt(0, -0.4, 0.3);
    camara.updateProjectionMatrix();
  }

  const observador = new ResizeObserver(ajustar);

  observador.observe(lienzo);

  function dibujar() {
    const ahora = reloj();
    const angulo = anguloRueda(ahora, giro, quieta);

    rotor.rotation.y = angulo;

    if (giro) {
      const casilla = orden.indexOf(giro.resultado) * paso;
      const u = quieta ? 1 : Math.min(Math.max((ahora - giro.inicio) / (DURACION_BOLA * 1000), 0), 1);
      const atras = (1 - (1 - (1 - u) ** 2.2)) * VUELTAS_BOLA * VUELTA;
      const { radio, alto } = trayectoria(u);
      const sobre = casilla - angulo - atras;

      bola.visible = true;
      bola.position.set(Math.cos(sobre) * radio, alto, Math.sin(sobre) * radio);
    }

    renderer.render(escena, camara);
    cuadro = requestAnimationFrame(dibujar);
  }

  ajustar();
  dibujar();

  return {
    // giro: { resultado, inicio } en hora del monitor
    actualizar(nuevo, nuevoReloj) {
      giro = nuevo;
      reloj = nuevoReloj;
    },

    destruir() {
      cancelAnimationFrame(cuadro);
      observador.disconnect();
      renderer.dispose();
    },
  };
}
