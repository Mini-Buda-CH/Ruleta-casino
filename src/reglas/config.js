// Perfil de la mesa y opciones del lobby

export const CONFIG = {
  variante: 'europea',
  partage: false,
  rondas: 10,
};

export const OPCIONES = {
  variante: ['europea', 'americana'],
  partage: [false, true],
  rondas: [5, 10, 20, 0],
};

export const SALDO_INICIAL = 1000;

export const FICHAS = [10, 50, 100, 500];

// Apuestas en múltiplos de 10 para que La Partage dé fichas enteras
export const MULTIPLO = 10;

export const MIN_JUGADORES = 1;

export const MAX_JUGADORES = 12;

export const MAX_HISTORIAL = 20;

export const MAX_DESHACER = 50;

// Segundos de cada fase
export const TIEMPOS = {
  apuestas: 25,
  giro: 8,
  pago: 8,
};

// Segundos que tarda la bola en caer dentro del giro
export const DURACION_BOLA = 7;
