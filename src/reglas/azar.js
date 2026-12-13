// Resultado equiprobable con el generador criptográfico del navegador

const RANGO = 2 ** 32;

function aleatorio32() {
  return crypto.getRandomValues(new Uint32Array(1))[0];
}

// Descarta los valores del final que harían más probable alguna casilla
export function indiceAlAzar(cuantos, fuente = aleatorio32) {
  const limite = RANGO - (RANGO % cuantos);
  let valor = fuente();

  while (valor >= limite) {
    valor = fuente();
  }

  return valor % cuantos;
}

export function casillaAlAzar(lista, fuente = aleatorio32) {
  return lista[indiceAlAzar(lista.length, fuente)];
}
