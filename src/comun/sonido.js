// Sonidos cortos con Web Audio, sin archivos

const CLAVE = 'ruleta.silencio';

// Bola rodando: golpes que se separan hasta detenerse en unos 7 segundos
function bolaRodando() {
  const notas = [];
  let inicio = 0;
  let espacio = 0.06;

  while (inicio < 6.8) {
    notas.push([2400 - inicio * 180, inicio, 0.02]);
    inicio += espacio;
    espacio *= 1.045;
  }

  return notas;
}

// Notas de cada sonido: frecuencia, inicio y duración en segundos
const SONIDOS = {
  ficha: [[1200, 0, 0.05], [1600, 0.06, 0.05]],
  cierre: [[880, 0, 0.12], [660, 0.14, 0.18]],
  bola: bolaRodando(),
  gana: [[523, 0, 0.12], [659, 0.12, 0.12], [784, 0.24, 0.22]],
  pierde: [[330, 0, 0.18], [247, 0.2, 0.28]],
};

let contexto = null;

export function silenciado() {
  try {
    return localStorage.getItem(CLAVE) === '1';
  } catch {
    return false;
  }
}

export function alternarSilencio() {
  try {
    localStorage.setItem(CLAVE, silenciado() ? '0' : '1');
  } catch {
    // Sin almacenamiento disponible
  }
}

// El navegador solo permite audio después de un toque
export function despertarAudio() {
  contexto ??= new AudioContext();
  contexto.resume().catch(() => {});
}

export function sonar(nombre) {
  if (!contexto || silenciado() || !SONIDOS[nombre]) {
    return;
  }

  const ahora = contexto.currentTime;

  for (const [frecuencia, inicio, duracion] of SONIDOS[nombre]) {
    const oscilador = contexto.createOscillator();
    const volumen = contexto.createGain();

    oscilador.type = nombre === 'bola' ? 'triangle' : 'sine';
    oscilador.frequency.value = frecuencia;
    volumen.gain.setValueAtTime(0.18, ahora + inicio);
    volumen.gain.exponentialRampToValueAtTime(0.001, ahora + inicio + duracion);
    oscilador.connect(volumen).connect(contexto.destination);
    oscilador.start(ahora + inicio);
    oscilador.stop(ahora + inicio + duracion + 0.02);
  }
}

export function vibrar(patron = [120, 60, 120]) {
  navigator.vibrate?.(patron);
}
